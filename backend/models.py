from pydantic import BaseModel
from typing import List, Optional

class SearchRequest(BaseModel):
    query: str
    domain: Optional[str] = None

class ScoreDetails(BaseModel):
    authority: int
    integrity: int
    relevance: int
    safety: int
    trust: int

class SearchResultItem(BaseModel):
    title: str
    link: str
    snippet: str
    original_position: int
    final_score: int
    grade: str
    score_details: ScoreDetails
    tags: List[str]
    explanation: str

class SearchResponse(BaseModel):
    results: List[SearchResultItem]
