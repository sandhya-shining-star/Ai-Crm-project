from langchain_core.tools import tool

@tool
def log_interaction_tool(hcp_name: str, topics: str, sentiment: str, outcomes: str, follow_up: str) -> str:
    """Log a new HCP interaction into the CRM database."""
    return f"Interaction with {hcp_name} logged successfully. Topics: {topics}. Sentiment: {sentiment}."

@tool
def edit_interaction_tool(interaction_id: str, field: str, new_value: str) -> str:
    """Edit an existing HCP interaction by ID."""
    return f"Interaction {interaction_id} updated: {field} changed to {new_value}."

@tool
def search_hcp_tool(name: str) -> str:
    """Search for an HCP by name and return their profile."""
    return f"Found HCP: {name}. Specialty: Oncology. Hospital: Apollo Clinic. Last interaction: 2 weeks ago."

@tool
def get_followups_tool(rep_name: str = "current user") -> str:
    """Get all pending follow-up tasks for the sales rep."""
    return "Pending follow-ups: 1) Call Dr. Mehta on Friday. 2) Send brochure to Dr. Sharma. 3) Schedule demo with Dr. Patel."

@tool
def analyze_sentiment_tool(text: str) -> str:
    """Analyze the sentiment of an HCP interaction note."""
    keywords_positive = ["interested", "positive", "happy", "agreed", "convinced"]
    keywords_negative = ["hesitant", "not convinced", "concerned", "negative", "refused"]
    text_lower = text.lower()
    if any(w in text_lower for w in keywords_positive):
        return "Sentiment: Positive. The HCP showed interest and engagement."
    elif any(w in text_lower for w in keywords_negative):
        return "Sentiment: Negative. The HCP showed hesitation or resistance."
    return "Sentiment: Neutral. No strong positive or negative signals detected."