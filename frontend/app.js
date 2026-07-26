document.getElementById("searchBtn").addEventListener("click", async () => {
  const query = document.getElementById("queryInput").value.trim();
  const domain = document.getElementById("domainSelect").value;

  const errorDiv = document.getElementById("searchError");
  if (errorDiv) errorDiv.style.display = "none";

  if (query.length === 0) {
    if (errorDiv) {
      errorDiv.innerText = "Please enter a search query before calculating.";
      errorDiv.style.display = "block";
    }
    return;
  }

  const resultsSection = document.getElementById("resultsSection");
  resultsSection.style.display = "block";
  resultsSection.innerHTML = `
      <div style="text-align:center; padding: 80px 20px; color: #94a3b8; background: rgba(15,23,42,0.6); backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.05); border-radius: 16px; margin-top: 20px; animation: fadeIn 0.5s ease;">
         <h3 style="font-size: 24px; color: #f8fafc; font-family: 'Outfit', sans-serif;">Synthesizing Datasets...</h3>
         <p style="margin-top: 10px; font-size: 15px;">Computing PageRank iterators & TF-IDF Cosine Similarities.</p>
         <div class="spinner">&#x21BA;</div>
      </div>
    `;
  resultsSection.scrollIntoView({ behavior: "smooth" });

  try {
    const response = await fetch("/api/search", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ query: query, domain: domain })
    });

    if (!response.ok) {
      throw new Error(`Server Error: ${response.statusText}`);
    }

    const data = await response.json();

    resultsSection.innerHTML = "";

    data.results.forEach((item, index) => {

      const card = document.createElement("div");
      card.className = `result-card ${item.grade === 'D' || item.grade === 'F' ? 'dimmed' : ''}`;

      // Stagger the fade in animation dynamically!
      card.style.animationDelay = `${index * 0.1}s`;

      let tagsHtml = '';
      item.tags.forEach(tag => {
        let tagClass = "neutral";
        if (tag.includes("High Authority") || tag.includes("Original") || tag.includes("Safe") || tag.includes("Relevant")) tagClass = "good";
        else if (tag.includes("AI") || tag.includes("Low") || tag.includes("Warning")) tagClass = "warn";
        tagsHtml += `<span class="tag ${tagClass}">${tag}</span>`;
      });

      card.innerHTML = `
         <div class="card-body-wrapper">
          <div class="result-header">
            <div>
              <h3 style="font-size: 20px; margin-bottom: 4px;">
                <a href="${item.link}" target="_blank" style="text-decoration: none;">#${index + 1} &ndash; ${item.title}</a>
              </h3>
              <span class="url">${item.link}</span>
            </div>
            <div class="final-score">
              <span class="score">${item.final_score}</span>
              <span class="grade">Grade: ${item.grade}</span>
            </div>
          </div>
  
          <div class="tags">
            ${tagsHtml}
          </div>
  
          <div class="score-grid">
            <div>Authority <span>${item.score_details.authority}</span></div>
            <div>Integrity <span>${item.score_details.integrity}</span></div>
            <div>Relevance <span>${item.score_details.relevance}</span></div>
            <div>Safety <span>${item.score_details.safety}</span></div>
            <div>Trust <span>${item.score_details.trust}</span></div>
          </div>
  
          <div class="explanation">
            <strong style="color: #60a5fa; display:block; margin-bottom: 4px;">System Readout:</strong> 
            ${item.explanation}<br/><br/>
            <span style="color: #64748b; font-style: italic; font-size: 13px;">"${item.snippet}"</span>
          </div>
         </div>
        `;

      resultsSection.appendChild(card);
    });

  } catch (error) {
    resultsSection.innerHTML = `
        <div style="background: rgba(127, 29, 29, 0.4); border: 1px solid rgba(248, 113, 113, 0.3); color: #fca5a5; padding: 24px; border-radius: 12px; backdrop-filter: blur(10px); animation: fadeIn 0.3s ease;">
           <strong style="font-size: 16px;">Algorithm Exception Fault:</strong> <br> ${error.message}
           <br><br><small style="color: #f87171;">Make sure your server is running and the API key is active.</small>
        </div>
      `;
    console.error(error);
  }
});
