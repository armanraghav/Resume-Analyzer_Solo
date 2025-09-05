import re
from typing import Dict, List

class ResumeParser:
    def __init__(self, resume_text: str):
        self.text = resume_text.lower()

    def extract_name(self) -> str:
        # Simple heuristic: assume name is the first line (can be improved)
        lines = self.text.split('\n')
        for line in lines:
            if line.strip():
                return line.strip().title()
        return "Name Not Found"

    def extract_email(self) -> str:
        email_pattern = r'[\w\.-]+@[\w\.-]+'
        matches = re.findall(email_pattern, self.text)
        return matches[0] if matches else "Email Not Found"

    def extract_phone(self) -> str:
        phone_pattern = r'(\+?\d{1,3}[-.\s]?)?(\$?\d{3}\$?[-.\s]?){1,2}\d{4}'
        matches = re.findall(phone_pattern, self.text)
        if matches:
            # Flatten tuple matches and join
            phone = ''.join(matches[0])
            return phone.strip()
        return "Phone Not Found"

    def extract_skills(self, skills_list: List[str]) -> List[str]:
        found_skills = []
        # Common technical skills that might not be in the provided list
        common_tech_skills = [
            'python', 'java', 'javascript', 'typescript', 'react', 'angular', 'vue', 'node.js',
            'express', 'django', 'flask', 'spring', 'sql', 'mongodb', 'postgresql', 'mysql',
            'aws', 'azure', 'gcp', 'docker', 'kubernetes', 'git', 'github', 'jenkins',
            'html', 'css', 'bootstrap', 'tailwind', 'redux', 'graphql', 'rest', 'api',
            'machine learning', 'ai', 'data science', 'pandas', 'numpy', 'tensorflow',
            'pytorch', 'scikit-learn', 'agile', 'scrum', 'jira', 'confluence'
        ]
        
        # Check provided skills list
        for skill in skills_list:
            pattern = r'\b' + re.escape(skill.lower()) + r'\b'
            if re.search(pattern, self.text):
                found_skills.append(skill)
        
        # Check common tech skills
        for skill in common_tech_skills:
            if skill not in [s.lower() for s in found_skills]:
                pattern = r'\b' + re.escape(skill) + r'\b'
                if re.search(pattern, self.text):
                    found_skills.append(skill.title())
        
        return found_skills

    def extract_education(self) -> List[str]:
        education_keywords = ['bachelor', 'master', 'phd', 'associate', 'degree', 'university', 'college']
        edu_lines = []
        for line in self.text.split('\n'):
            if any(keyword in line for keyword in education_keywords):
                edu_lines.append(line.strip())
        return edu_lines

    def extract_experience(self) -> List[str]:
        experience_keywords = [
            'experience', 'worked', 'developed', 'managed', 'engineer', 'intern',
            'senior', 'junior', 'lead', 'architect', 'developer', 'programmer',
            'analyst', 'consultant', 'specialist', 'coordinator', 'supervisor'
        ]
        
        exp_lines = []
        lines = self.text.split('\n')
        
        for i, line in enumerate(lines):
            line_lower = line.lower()
            if any(keyword in line_lower for keyword in experience_keywords):
                # Get more context by including surrounding lines
                context_lines = []
                for j in range(max(0, i-1), min(len(lines), i+2)):
                    if lines[j].strip():
                        context_lines.append(lines[j].strip())
                exp_lines.extend(context_lines)
        
        # Remove duplicates and clean up
        unique_experience = list(dict.fromkeys(exp_lines))
        return [exp for exp in unique_experience if len(exp) > 10]  # Filter out very short lines

    def parse(self, skills_list: List[str]) -> Dict:
        return {
            "name": self.extract_name(),
            "email": self.extract_email(),
            "phone": self.extract_phone(),
            "skills": self.extract_skills(skills_list),
            "education": self.extract_education(),
            "experience": self.extract_experience()
        }

if __name__ == "__main__":
    sample_resume = """
    John Doe
    Email: john.doe@example.com
    Phone: +1 (555) 123-4567

    Education
    Bachelor of Science in Computer Science, University of Example, 2020

    Experience
    Software Engineer at TechCorp (2020-2023)
    Developed web applications using Python and React.

    Skills
    Python, Java, React, SQL, Machine Learning
    """

    skills = ['Python', 'Java', 'React', 'SQL', 'Machine Learning', 'AWS', 'Docker']

    parser = ResumeParser(sample_resume)
    parsed_data = parser.parse(skills)
    print(parsed_data)