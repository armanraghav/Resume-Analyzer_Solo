from typing import Dict, List
from src.embeddings.semantic_matcher import SemanticMatcher

class ResumeScorer:
    def __init__(self, skills_weight=0.5, experience_weight=0.3, education_weight=0.2):
        self.matcher = SemanticMatcher()
        self.skills_weight = skills_weight
        self.experience_weight = experience_weight
        self.education_weight = education_weight

    def score_skills(self, resume_skills: List[str], jd_skills: List[str]) -> float:
        if not jd_skills:
            return 0.0
        matched_skills = set(skill.lower() for skill in resume_skills) & set(skill.lower() for skill in jd_skills)
        return len(matched_skills) / len(jd_skills)

    def score_experience(self, resume_exp: List[str], jd_requirements: List[str]) -> float:
        if not resume_exp or not jd_requirements:
            return 0.0
        # Use semantic similarity between experience lines and job requirements
        return self.matcher.compute_similarity(resume_exp, jd_requirements)

    def score_education(self, resume_edu: List[str], jd_text: str) -> float:
        # Simple heuristic: check if education keywords appear in JD text
        if not resume_edu:
            return 0.0
        jd_lower = jd_text.lower()
        matches = 0
        for edu_line in resume_edu:
            if any(keyword in jd_lower for keyword in edu_line.lower().split()):
                matches += 1
        return matches / len(resume_edu)

    def total_score(self, resume_data: Dict, jd_data: Dict, jd_raw_text: str) -> Dict:
        skills_score = self.score_skills(resume_data.get('skills', []), jd_data.get('skills', []))
        experience_score = self.score_experience(resume_data.get('experience', []), jd_data.get('requirements', []))
        education_score = self.score_education(resume_data.get('education', []), jd_raw_text)

        total_score = (self.skills_weight * skills_score +
                      self.experience_weight * experience_score +
                      self.education_weight * education_score)
        
        # Calculate detailed breakdown
        skill_match_percentage = skills_score * 100
        experience_alignment = "Excellent" if experience_score >= 0.8 else "Good" if experience_score >= 0.6 else "Fair" if experience_score >= 0.4 else "Poor"
        education_fit = "Excellent" if education_score >= 0.8 else "Good" if education_score >= 0.6 else "Fair" if education_score >= 0.4 else "Poor"
        
        # Determine overall assessment
        if total_score >= 0.8:
            overall_assessment = "Strong candidate with excellent alignment to job requirements"
        elif total_score >= 0.6:
            overall_assessment = "Good candidate with solid qualifications for the position"
        elif total_score >= 0.4:
            overall_assessment = "Fair candidate with some relevant experience but room for improvement"
        else:
            overall_assessment = "Candidate may need additional experience or skills for this position"
        
        return {
            "total_score": total_score,
            "skills_score": skills_score,
            "experience_score": experience_score,
            "education_score": education_score,
            "skill_match_percentage": skill_match_percentage,
            "experience_alignment": experience_alignment,
            "education_fit": education_fit,
            "overall_assessment": overall_assessment
        }

if __name__ == "__main__":
    # Example usage
    resume_data = {
        "skills": ["Python", "React", "AWS", "Docker"],
        "experience": [
            "Developed web applications using React",
            "Experience with AWS and Docker"
        ],
        "education": [
            "Bachelor of Science in Computer Science"
        ]
    }

    jd_data = {
        "skills": ["Python", "React", "AWS", "Kubernetes"],
        "requirements": [
            "Must have 3+ years of experience in software development",
            "Knowledge of Docker and Kubernetes is a plus"
        ]
    }

    jd_raw_text = """
    Software Engineer position requiring experience in Python, React, AWS, and Docker.
    Kubernetes knowledge is a plus.
    """

    scorer = ResumeScorer()
    score = scorer.total_score(resume_data, jd_data, jd_raw_text)
    print(f"Total resume score: {score:.4f}")