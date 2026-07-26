import os
import requests
from backend.models import SearchResultItem
from backend.scoring_service import calculate_airst_batch

def execute_search(query: str) -> list[SearchResultItem]:
    api_key = os.getenv("SERPER_API_KEY")
    if not api_key:
        raise Exception("SERPER_API_KEY is missing or not configured in .env file.")
        
    url = "https://google.serper.dev/search"
    
    payload = {
        "q": query,
        "num": 30 # get Top 30 result
    }
    headers = {
        'X-API-KEY': api_key,
        'Content-Type': 'application/json'
    }

    response = requests.post(url, headers=headers, json=payload)
    response.raise_for_status()
    
    data = response.json()
    organic_results = data.get("organic", [])
    
    # Process the entire batch at once using DAA algorithms
    batch_scores = calculate_airst_batch(organic_results, query)
    
    processed_results = []
    
    for item in batch_scores:
        result_item = SearchResultItem(**item)
        processed_results.append(result_item)
        
    # Re-rank based on final_score instead of original_position
    processed_results.sort(key=lambda x: x.final_score, reverse=True)
    
    return processed_results
