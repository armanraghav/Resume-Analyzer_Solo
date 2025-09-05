import re
from typing import List, Dict

class JobDescriptionParser:
    def __init__(self, jd_text: str):
        self.text = jd_text.lower()

    def extract_title(self) -> str:
        # Assume job title is in the first line or contains 'job title'
        lines = self.text.split('\n')
        for line in lines:
            if line.strip():
                return line.strip().title()
        return "Title Not Found"

    def extract_skills(self, skills_list: List[str]) -> List[str]:
        found_skills = []
        for skill in skills_list:
            pattern = r'\b' + re.escape(skill.lower()) + r'\b'
            if re.search(pattern, self.text):
                found_skills.append(skill)
        return found_skills

    def extract_requirements(self) -> List[str]:
        # Extract lines containing keywords like 'require', 'must', 'experience', 'skill'
        requirement_keywords = ['require', 'must', 'experience', 'skill', 'knowledge', 'ability']
        req_lines = []
        for line in self.text.split('\n'):
            if any(keyword in line for keyword in requirement_keywords):
                req_lines.append(line.strip())
        return req_lines

    def parse(self, skills_list: List[str]) -> Dict:
        return {
            "title": self.extract_title(),
            "skills": self.extract_skills(skills_list),
            "requirements": self.extract_requirements()
        }

if __name__ == "__main__":
    sample_jd = """
    Software Engineer

    We are looking for a Software Engineer with experience in Python, React, and AWS.

    Requirements:
    - Must have 3+ years of experience in software development.
    - Knowledge of Docker and Kubernetes is a plus.
    - Ability to work in a fast-paced environment.
    """

    skills = ['Python', 'Java', 'React', 'SQL', 'Machine Learning', 'AWS', 'Docker', 'Kubernetes']

    parser = JobDescriptionParser(sample_jd)
    parsed_jd = parser.parse(skills)
    print(parsed_jd)