from langchain_groq import ChatGroq
from langgraph.graph import StateGraph, END
from langchain_core.messages import HumanMessage
from typing import TypedDict
import os, json
from dotenv import load_dotenv
from tools import (
    log_interaction_tool,
    edit_interaction_tool,
    search_hcp_tool,
    get_followups_tool,
    analyze_sentiment_tool,
)

load_dotenv()
llm = ChatGroq(
    model="llama-3.3-70b-versatile",
    api_key=os.getenv("GROQ_API_KEY"),
    temperature=0.2,
)

tools = [
    log_interaction_tool,
    edit_interaction_tool,
    search_hcp_tool,
    get_followups_tool,
    analyze_sentiment_tool,
]

llm_with_tools = llm.bind_tools(tools)

class AgentState(TypedDict):
    messages: list
    extracted: dict
    response: str

SYSTEM_PROMPT = """You are an AI assistant for a Healthcare CRM system.
When a user describes an HCP interaction, extract:
- hcp_name: the doctor's name
- interaction_type: Meeting/Call/Email/Conference
- topics: key discussion points
- sentiment: Positive/Neutral/Negative
- outcomes: what was agreed
- follow_up: next steps
- materials: any brochures or documents shared
- samples: any drug samples distributed

Always respond with a JSON block like:
{
  "response": "friendly confirmation message",
  "extracted": {
    "hcp_name": "...",
    "interaction_type": "...",
    "topics": "...",
    "sentiment": "...",
    "outcomes": "...",
    "follow_up": "...",
    "materials": [],
    "samples": []
  }
}
"""

def agent_node(state: AgentState):
    messages = [
        {"role": "system", "content": SYSTEM_PROMPT},
        {"role": "user", "content": state["messages"][-1]}
    ]
    response = llm.invoke(messages)
    text = response.content

    try:
        start = text.find("{")
        end = text.rfind("}") + 1
        json_str = text[start:end]
        data = json.loads(json_str)
        return {
            "response": data.get("response", "Interaction logged!"),
            "extracted": data.get("extracted", {}),
            "messages": state["messages"],
        }
    except Exception:
        return {
            "response": text,
            "extracted": {},
            "messages": state["messages"],
        }

graph = StateGraph(AgentState)
graph.add_node("agent", agent_node)
graph.set_entry_point("agent")
graph.add_edge("agent", END)
compiled = graph.compile()

def run_agent(message: str):
    result = compiled.invoke({
        "messages": [message],
        "extracted": {},
        "response": "",
    })
    return {
        "response": result["response"],
        "extracted": result["extracted"],
    }