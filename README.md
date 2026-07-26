# WEB-INTEGRITY-SYSTEM

### Web Page Ranking Algorithm Simulation

Web Integrity System is a project built to study how web pages can be ranked using multiple factors instead of depending only on their original search-engine position.

The idea started while studying the **PageRank algorithm** and thinking about what happens when websites try to improve their authority using a large number of low-quality or fake links.

From there, the project developed into a system where websites are evaluated using factors such as **authority, relevance, trust, safety, and content quality**.

The project is divided into multiple modes. Currently, **Mode A — Search & Re-Rank has been implemented**.

---

## Mode A — Search & Re-Rank

Mode A allows the user to enter a search query and select a category.

The system retrieves web search results and evaluates them using different ranking signals. Instead of simply displaying the results in their original order, the system calculates its own scores and re-ranks the websites.

The main factors considered are:

* **Authority** — importance of a page based on link relationships
* **Relevance** — how closely the page content matches the search query
* **Trust** — indicators related to the reliability of the website
* **Safety** — indicators related to potentially unsafe website behaviour
* **Content Quality** — quality-related signals obtained from the page

Each factor receives an individual score. These scores are combined to calculate a final score, which determines the new ranking.

---

## Algorithms Used

### PageRank

PageRank is used for calculating the **Authority Score**.

It evaluates the importance of web pages using their link relationships. A link coming from a page with higher authority contributes more than a link coming from a page with very low authority.

This prevents authority from depending only on the number of links pointing towards a website.

### TF-IDF

TF-IDF is used for calculating the **Relevance Score**.

The user's query and document content are tokenized, after which **Term Frequency (TF)** and **Inverse Document Frequency (IDF)** are calculated.

This helps determine how important the query terms are within each document and how relevant that document is to the user's search.

The calculated TF-IDF values are normalized before being combined with the other ranking parameters.

### Weighted Scoring

After individual scores are calculated, they are combined using weighted scoring.

```text
Final Score =
    (Authority × Authority Weight)
  + (Relevance × Relevance Weight)
  + (Trust × Trust Weight)
  + (Safety × Safety Weight)
  + (Content Quality × Content Quality Weight)
```

Different parameters can therefore have different levels of importance in the final ranking.

The websites are then sorted according to their final scores to generate the re-ranked search results.

---

## Current Features

* Search query input
* Category selection
* Retrieval of web search results
* PageRank-based authority scoring
* TF-IDF-based relevance scoring
* Trust evaluation
* Safety evaluation
* Content quality evaluation
* Weighted final score calculation
* Re-ranking of search results
* Individual score breakdown
* Final score and grade
* Explanation of ranking results
* Frontend and backend integration

---

## Project Modules

The complete Web Integrity System is planned around three main modes.

### Mode A — Search & Re-Rank

Retrieves web search results, evaluates them using multiple ranking signals, and generates a new ranked result list.

**Status: Implemented**

### Mode B — Website Audit

Mode B will allow the user to enter a website URL and receive a more detailed analysis of the website based on integrity, trust, safety, content, and other signals.

**Status: Planned**

### Mode C — Adversarial Analysis

Mode C will study how the ranking system behaves when different manipulation conditions are introduced, such as fake backlinks, copied content, suspicious redirects, and other attempts to influence ranking.

These conditions will be tested within the project environment rather than modifying real websites.

**Status: Planned**

---

## Technology Stack

### Frontend

* HTML
* CSS
* JavaScript

### Backend

* Python
* FastAPI

### Algorithms

* PageRank
* TF-IDF
* Weighted Scoring

### Web Search

* Serper API

### Database

* MySQL — planned for later modules and persistent storage

---

# Running the Project

## 1. Clone the Repository

```bash
git clone https://github.com/Piyush-Sunori/WEB-INTEGRITY-SYSTEM.git
cd Web-Integrity-System
```

Replace the values above with the actual repository URL and folder name.

---

## 2. Create a Virtual Environment

It is recommended to run the Python backend inside a virtual environment.

```bash
python -m venv venv
```

### Windows

```bash
venv\Scripts\activate
```

### macOS / Linux

```bash
source venv/bin/activate
```

---

## 3. Install Required Libraries

Install the project dependencies using:

```bash
pip install -r requirements.txt
```

---

## 4. Configure the Serper API Key

Mode A uses the **Serper API** to retrieve web search results.

Create a `.env` file in the required backend/project directory and add:

```text
SERPER_API_KEY=your_api_key_here
```

Replace `your_api_key_here` with your own Serper API key.

The `.env` file should remain local and should not be committed to the repository.

---

## 5. Start the Backend

Activate the virtual environment and start the FastAPI server using the command configured for the project.

For example:

```bash
uvicorn main:app --reload
```

The exact command may depend on the location of `main.py` in the project structure.

---

## 6. Open the Frontend

Open the frontend page in a browser and use **Mode A — Search & Re-Rank**.

Enter a query, select the required category, and run the search to view the re-ranked results and individual score breakdown.

---

## Project Structure

The project follows a separated frontend and backend structure.

```text
Web-Integrity-System/
│
├── backend/
│   └── Python backend files
│
├── frontend/
│   ├── HTML files
│   ├── css/
│   └── js/
│
├── requirements.txt
├── .gitignore
└── README.md
```

The structure will continue to expand as Mode B and Mode C are developed.

---

## Why I Built This Project

The project started while learning about web page ranking algorithms, particularly PageRank.

Instead of stopping after implementing a ranking algorithm, I wanted to understand why one website should rank above another and what happens when ranking signals cannot always be trusted.

This led to combining traditional ranking concepts with additional factors such as relevance, trust, safety, and content quality.

The project originally started as a PBL project, but the goal is to continue developing it beyond the academic requirements and gradually turn it into a more complete web integrity and ranking analysis system.

---

## Project Status

### Completed

**Mode A — Search & Re-Rank**

### Planned

* Mode B — Website Audit
* MySQL database integration
* Result history and caching
* Mode C — Adversarial Analysis
* Further improvement of ranking and integrity signals

The project will continue to evolve as the remaining modules are developed.
