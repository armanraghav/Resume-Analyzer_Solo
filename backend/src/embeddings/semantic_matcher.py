from sentence_transformers import SentenceTransformer, util
from typing import List

class SemanticMatcher:
    def __init__(self, model_name: str = 'all-MiniLM-L6-v2'):
        self.model = SentenceTransformer(model_name)

    def embed_texts(self, texts: List[str]):
        return self.model.encode(texts, convert_to_tensor=True)

    def compute_similarity(self, resume_texts: List[str], jd_texts: List[str]) -> float:
        """
        Compute average cosine similarity between two lists of texts.
        """
        resume_embeddings = self.embed_texts(resume_texts)
        jd_embeddings = self.embed_texts(jd_texts)

        # Compute cosine similarity matrix
        cosine_scores = util.cos_sim(resume_embeddings, jd_embeddings)

        # Average max similarity for each resume sentence to any JD sentence
        max_similarities = cosine_scores.max(dim=1).values
        average_similarity = max_similarities.mean().item()

        return average_similarity

if __name__ == "__main__":
    # Example usage
    resume_texts = [
        "Python",
        "Developed web applications using React",
        "Experience with AWS and Docker"
    ]

    jd_texts = [
        "Looking for a software engineer skilled in Python and React",
        "Experience with AWS is required",
        "Knowledge of Docker is a plus"
    ]

    matcher = SemanticMatcher()
    similarity_score = matcher.compute_similarity(resume_texts, jd_texts)
    print(f"Semantic similarity score: {similarity_score:.4f}")