from fastapi import FastAPI, UploadFile, File, HTTPException
from pydantic import BaseModel
from typing import List
import uvicorn

from src.parsers.resume_parser import ResumeParser
from src.parsers.job_description_parser import JobDescriptionParser
from src.scoring.scorer import ResumeScorer
from src.llm.llm_analyzer import LLMAnalyzer
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Resume Analyzer API")

# Define request models
class AnalyzeRequest(BaseModel):
    resume_text: str
    job_description_text: str
    skills_list: List[str]

    # Allow your frontend origin (adjust if your frontend URL is different)
origins = [
    "http://localhost:8080",
    "http://127.0.0.1:8080",
    "http://localhost:8081",
    "http://127.0.0.1:8081",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,  # frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/analyze")
async def analyze_resume(data: AnalyzeRequest):
    # Parse resume
    resume_parser = ResumeParser(data.resume_text)
    resume_data = resume_parser.parse(data.skills_list)

    # Parse job description
    jd_parser = JobDescriptionParser(data.job_description_text)
    jd_data = jd_parser.parse(data.skills_list)

    # Score resume
    scorer = ResumeScorer()
    score_data = scorer.total_score(resume_data, jd_data, data.job_description_text)

    # Generate LLM insights
    llm = LLMAnalyzer()
    insights = llm.generate_insights(data.resume_text, data.job_description_text)

    return {
        "parsed_resume": resume_data,
        "parsed_job_description": jd_data,
        "resume_score": score_data["total_score"],
        "detailed_scoring": score_data,
        "llm_insights": insights
    }

if __name__ == "__main__":
    uvicorn.run("src.api.main:app", host="0.0.0.0", port=8000, reload=True)