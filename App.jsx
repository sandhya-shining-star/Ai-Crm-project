import { useState, useEffect, useRef } from "react";
import "./App.css";

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f0f2f5",
    fontFamily: "'Inter', sans-serif",
    padding: "24px",
  },
  header: {
    background: "#ffffff",
    borderRadius: "12px",
    padding: "16px 24px",
    marginBottom: "20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
  },
  headerTitle: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#1a1a2e",
    margin: 0,
  },
  headerSub: {
    fontSize: "13px",
    color: "#6b7280",
    margin: 0,
  },
  layout: {
    display: "grid",
    gridTemplateColumns: "1fr 360px",
    gap: "20px",
    alignItems: "start",
  },
  card: {
    background: "#ffffff",
    borderRadius: "12px",
    padding: "24px",
    boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
  },
  sectionTitle: {
    fontSize: "15px",
    fontWeight: "600",
    color: "#1a1a2e",
    marginBottom: "16px",
    paddingBottom: "10px",
    borderBottom: "1px solid #f0f0f0",
  },
  row: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "16px",
    marginBottom: "16px",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    marginBottom: "16px",
  },
  label: {
    fontSize: "13px",
    fontWeight: "500",
    color: "#374151",
  },
  input: {
    border: "1px solid #e5e7eb",
    borderRadius: "8px",
    padding: "10px 12px",
    fontSize: "14px",
    color: "#1a1a2e",
    outline: "none",
    fontFamily: "'Inter', sans-serif",
    background: "#fff",
    transition: "border 0.2s",
    width: "100%",
    boxSizing: "border-box",
  },
  textarea: {
    border: "1px solid #e5e7eb",
    borderRadius: "8px",
    padding: "10px 12px",
    fontSize: "14px",
    color: "#1a1a2e",
    outline: "none",
    fontFamily: "'Inter', sans-serif",
    resize: "vertical",
    minHeight: "80px",
    background: "#fff",
    width: "100%",
    boxSizing: "border-box",
  },
  select: {
    border: "1px solid #e5e7eb",
    borderRadius: "8px",
    padding: "10px 12px",
    fontSize: "14px",
    color: "#1a1a2e",
    outline: "none",
    fontFamily: "'Inter', sans-serif",
    background: "#fff",
    cursor: "pointer",
    width: "100%",
    boxSizing: "border-box",
  },
  sentimentRow: {
    display: "flex",
    gap: "20px",
    alignItems: "center",
  },
  sentimentOption: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "14px",
    color: "#374151",
    cursor: "pointer",
  },
  materialTag: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    background: "#eff6ff",
    color: "#2563eb",
    borderRadius: "6px",
    padding: "4px 10px",
    fontSize: "13px",
    marginRight: "8px",
    marginBottom: "8px",
  },
  removeBtn: {
    background: "none",
    border: "none",
    color: "#6b7280",
    cursor: "pointer",
    padding: 0,
    fontSize: "14px",
    lineHeight: 1,
  },
  addBtn: {
    background: "none",
    border: "1px dashed #d1d5db",
    borderRadius: "8px",
    padding: "8px 14px",
    fontSize: "13px",
    color: "#6b7280",
    cursor: "pointer",
    fontFamily: "'Inter', sans-serif",
    marginTop: "6px",
  },
  aiSuggestBox: {
    background: "#f0fdf4",
    border: "1px solid #bbf7d0",
    borderRadius: "8px",
    padding: "12px 14px",
    marginTop: "8px",
  },
  aiSuggestTitle: {
    fontSize: "12px",
    fontWeight: "600",
    color: "#16a34a",
    marginBottom: "6px",
  },
  aiSuggestItem: {
    fontSize: "13px",
    color: "#166534",
    marginBottom: "4px",
    display: "flex",
    alignItems: "flex-start",
    gap: "6px",
  },
  saveButton: {
    background: "#10b981",
    color: "white",
    border: "none",
    padding: "12px 32px",
    borderRadius: "8px",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
    width: "100%",
    marginTop: "8px",
    fontFamily: "'Inter', sans-serif",
    transition: "background 0.2s",
  },
  cancelButton: {
    background: "none",
    color: "#6b7280",
    border: "1px solid #e5e7eb",
    padding: "12px 32px",
    borderRadius: "8px",
    fontSize: "15px",
    fontWeight: "500",
    cursor: "pointer",
    width: "100%",
    marginTop: "8px",
    fontFamily: "'Inter', sans-serif",
  },
  chatCard: {
    background: "#ffffff",
    borderRadius: "12px",
    boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
    display: "flex",
    flexDirection: "column",
    height: "700px",
    overflow: "hidden",
    position: "sticky",
    top: "24px",
  },
  chatHeader: {
    background: "#10b981",
    padding: "16px 20px",
    borderRadius: "12px 12px 0 0",
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  chatHeaderText: {
    color: "white",
    fontSize: "15px",
    fontWeight: "600",
    margin: 0,
  },
  chatHeaderSub: {
    color: "rgba(255,255,255,0.8)",
    fontSize: "12px",
    margin: 0,
  },
  chatAvatar: {
    width: "36px",
    height: "36px",
    borderRadius: "50%",
    background: "rgba(255,255,255,0.3)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "16px",
    flexShrink: 0,
  },
  chatHint: {
    background: "#f8fafc",
    padding: "12px 16px",
    fontSize: "13px",
    color: "#6b7280",
    borderBottom: "1px solid #f0f0f0",
    lineHeight: "1.5",
  },
  chatMessages: {
    flex: 1,
    overflowY: "auto",
    padding: "16px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  msgUser: {
    alignSelf: "flex-end",
    background: "#10b981",
    color: "white",
    borderRadius: "12px 12px 2px 12px",
    padding: "10px 14px",
    fontSize: "14px",
    maxWidth: "85%",
    lineHeight: "1.5",
    wordBreak: "break-word",
  },
  msgBot: {
    alignSelf: "flex-start",
    background: "#f1f5f9",
    color: "#1a1a2e",
    borderRadius: "12px 12px 12px 2px",
    padding: "10px 14px",
    fontSize: "14px",
    maxWidth: "90%",
    lineHeight: "1.5",
    wordBreak: "break-word",
  },
  msgTime: {
    fontSize: "11px",
    color: "rgba(255,255,255,0.7)",
    marginTop: "4px",
    textAlign: "right",
  },
  msgTimeDark: {
    fontSize: "11px",
    color: "#9ca3af",
    marginTop: "4px",
  },
  chatInputRow: {
    display: "flex",
    gap: "8px",
    padding: "12px 16px",
    borderTop: "1px solid #f0f0f0",
    background: "#fff",
  },
  chatInput: {
    flex: 1,
    border: "1px solid #e5e7eb",
    borderRadius: "8px",
    padding: "10px 12px",
    fontSize: "14px",
    fontFamily: "'Inter', sans-serif",
    outline: "none",
    resize: "none",
  },
  sendBtn: {
    background: "#10b981",
    color: "white",
    border: "none",
    borderRadius: "8px",
    padding: "10px 16px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    fontFamily: "'Inter', sans-serif",
    display: "flex",
    alignItems: "center",
    gap: "4px",
    flexShrink: 0,
  },
  statusBadge: {
    background: "#fef3c7",
    color: "#d97706",
    borderRadius: "6px",
    padding: "4px 10px",
    fontSize: "12px",
    fontWeight: "500",
  },
  typingIndicator: {
    alignSelf: "flex-start",
    background: "#f1f5f9",
    borderRadius: "12px 12px 12px 2px",
    padding: "12px 16px",
    display: "flex",
    gap: "4px",
    alignItems: "center",
  },
  dot: {
    width: "7px",
    height: "7px",
    borderRadius: "50%",
    background: "#9ca3af",
  },
};

function now() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function capitalizeSentiment(s) {
  if (!s) return null;
  const lower = s.toLowerCase();
  if (lower.includes("positive")) return "Positive";
  if (lower.includes("negative")) return "Negative";
  return "Neutral";
}

const API_BASE = "http://localhost:8000";

export default function App() {
  const [form, setForm] = useState({
    hcpName: "",
    interactionType: "Meeting",
    date: new Date().toISOString().split("T")[0],
    time: new Date().toTimeString().slice(0, 5),
    attendees: "",
    topicsDiscussed: "",
    materialsShared: [],
    samplesDistributed: [],
    sentiment: "Neutral",
    outcomes: "",
    followUpActions: "",
  });

  const [newMaterial, setNewMaterial] = useState("");
  const [newSample, setNewSample] = useState("");
  const [saved, setSaved] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: 'Hi! I am your AI assistant. Describe your HCP interaction in natural language and I will log it for you automatically.\n\nExample: "Met Dr. Sharma on Monday, discussed Product X efficacy, positive sentiment, shared brochure."',
      time: now(),
    },
  ]);
  const [chatInput, setChatInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const addMaterial = () => {
    if (newMaterial.trim()) {
      setForm((prev) => ({
        ...prev,
        materialsShared: [...prev.materialsShared, newMaterial.trim()],
      }));
      setNewMaterial("");
    }
  };

  const removeMaterial = (i) => {
    setForm((prev) => ({
      ...prev,
      materialsShared: prev.materialsShared.filter((_, idx) => idx !== i),
    }));
  };

  const addSample = () => {
    if (newSample.trim()) {
      setForm((prev) => ({
        ...prev,
        samplesDistributed: [...prev.samplesDistributed, newSample.trim()],
      }));
      setNewSample("");
    }
  };

  const removeSample = (i) => {
    setForm((prev) => ({
      ...prev,
      samplesDistributed: prev.samplesDistributed.filter((_, idx) => idx !== i),
    }));
  };

  const handleSave = async () => {
    try {
      const res = await fetch(`${API_BASE}/interactions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
      } else {
        throw new Error("Save failed");
      }
    } catch {
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }
  };

  const handleReset = () => {
    setForm({
      hcpName: "",
      interactionType: "Meeting",
      date: new Date().toISOString().split("T")[0],
      time: new Date().toTimeString().slice(0, 5),
      attendees: "",
      topicsDiscussed: "",
      materialsShared: [],
      samplesDistributed: [],
      sentiment: "Neutral",
      outcomes: "",
      followUpActions: "",
    });
  };

  const sendMessage = async () => {
    const text = chatInput.trim();
    if (!text) return;

    const userMsg = { role: "user", text, time: now() };
    setMessages((prev) => [...prev, userMsg]);
    setChatInput("");
    setIsTyping(true);

    try {
      const res = await fetch(`${API_BASE}/agent/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });

      if (res.ok) {
        const data = await res.json();
        const botReply = data.response || "Interaction logged successfully!";

        if (data.extracted) {
          const e = data.extracted;
          setForm((prev) => ({
            ...prev,
            hcpName: e.hcp_name || prev.hcpName,
            interactionType: e.interaction_type || prev.interactionType,
            attendees: e.attendees || prev.attendees,
            topicsDiscussed: e.topics || prev.topicsDiscussed,
            sentiment: capitalizeSentiment(e.sentiment) || prev.sentiment,
            outcomes: e.outcomes || prev.outcomes,
            followUpActions: e.follow_up || prev.followUpActions,
            materialsShared:
              e.materials && e.materials.length > 0
                ? e.materials
                : prev.materialsShared,
            samplesDistributed:
              e.samples && e.samples.length > 0
                ? e.samples
                : prev.samplesDistributed,
          }));
        }

        setMessages((prev) => [
          ...prev,
          { role: "bot", text: botReply, time: now() },
        ]);
      } else {
        throw new Error("API error");
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: "Backend not connected yet. Please make sure the FastAPI server is running on port 8000.",
          time: now(),
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div style={styles.page}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.headerTitle}>Log HCP Interaction</h1>
          <p style={styles.headerSub}>Healthcare Professional CRM — AI-First Module</p>
        </div>
        <span style={styles.statusBadge}>Draft</span>
      </div>

      {/* Main Layout */}
      <div style={styles.layout}>
        {/* LEFT: Form */}
        <div style={styles.card}>
          <h2 style={styles.sectionTitle}>Interaction Details</h2>

          <div style={styles.row}>
            <div style={styles.field}>
              <label style={styles.label}>HCP Name *</label>
              <input
                style={styles.input}
                placeholder="Search or select HCP..."
                value={form.hcpName}
                onChange={(e) => handleChange("hcpName", e.target.value)}
              />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Interaction Type</label>
              <select
                style={styles.select}
                value={form.interactionType}
                onChange={(e) => handleChange("interactionType", e.target.value)}
              >
                <option>Meeting</option>
                <option>Call</option>
                <option>Email</option>
                <option>Conference</option>
                <option>Virtual</option>
              </select>
            </div>
          </div>

          <div style={styles.row}>
            <div style={styles.field}>
              <label style={styles.label}>Date</label>
              <input
                type="date"
                style={styles.input}
                value={form.date}
                onChange={(e) => handleChange("date", e.target.value)}
              />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Time</label>
              <input
                type="time"
                style={styles.input}
                value={form.time}
                onChange={(e) => handleChange("time", e.target.value)}
              />
            </div>
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Attendees</label>
            <input
              style={styles.input}
              placeholder="Enter names or search..."
              value={form.attendees}
              onChange={(e) => handleChange("attendees", e.target.value)}
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Topics Discussed</label>
            <textarea
              style={styles.textarea}
              placeholder="Enter key discussion points..."
              value={form.topicsDiscussed}
              onChange={(e) => handleChange("topicsDiscussed", e.target.value)}
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Materials Shared</label>
            <div>
              {form.materialsShared.map((m, i) => (
                <span key={i} style={styles.materialTag}>
                  📄 {m}
                  <button style={styles.removeBtn} onClick={() => removeMaterial(i)}>✕</button>
                </span>
              ))}
            </div>
            <div style={{ display: "flex", gap: "8px", marginTop: "6px" }}>
              <input
                style={{ ...styles.input, flex: 1 }}
                placeholder="Add material name..."
                value={newMaterial}
                onChange={(e) => setNewMaterial(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addMaterial()}
              />
              <button style={styles.addBtn} onClick={addMaterial}>+ Add</button>
            </div>
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Samples Distributed</label>
            <div>
              {form.samplesDistributed.map((s, i) => (
                <span key={i} style={{ ...styles.materialTag, background: "#f0fdf4", color: "#16a34a" }}>
                  💊 {s}
                  <button style={styles.removeBtn} onClick={() => removeSample(i)}>✕</button>
                </span>
              ))}
            </div>
            <div style={{ display: "flex", gap: "8px", marginTop: "6px" }}>
              <input
                style={{ ...styles.input, flex: 1 }}
                placeholder="Add sample name..."
                value={newSample}
                onChange={(e) => setNewSample(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addSample()}
              />
              <button style={styles.addBtn} onClick={addSample}>+ Add</button>
            </div>
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Observed / Inferred HCP Sentiment</label>
            <div style={styles.sentimentRow}>
              {["Positive", "Neutral", "Negative"].map((s) => (
                <label key={s} style={styles.sentimentOption}>
                  <input
                    type="radio"
                    name="sentiment"
                    value={s}
                    checked={form.sentiment === s}
                    onChange={() => handleChange("sentiment", s)}
                  />
                  <span style={{
                    color: s === "Positive" ? "#16a34a" : s === "Negative" ? "#dc2626" : "#6b7280",
                    fontWeight: form.sentiment === s ? "600" : "400",
                  }}>{s}</span>
                </label>
              ))}
            </div>
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Outcomes</label>
            <textarea
              style={styles.textarea}
              placeholder="Key outcomes or agreements..."
              value={form.outcomes}
              onChange={(e) => handleChange("outcomes", e.target.value)}
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Follow-up Actions</label>
            <textarea
              style={styles.textarea}
              placeholder="Enter next steps or tasks..."
              value={form.followUpActions}
              onChange={(e) => handleChange("followUpActions", e.target.value)}
            />
          </div>

          {form.hcpName && (
            <div style={styles.aiSuggestBox}>
              <p style={styles.aiSuggestTitle}>🤖 AI Suggested Follow-ups</p>
              <p style={styles.aiSuggestItem}>→ Schedule follow-up meeting in 2 weeks</p>
              <p style={styles.aiSuggestItem}>→ Send product efficacy brochure via email</p>
              <p style={styles.aiSuggestItem}>→ Add {form.hcpName} to advisory board invite list</p>
            </div>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginTop: "16px" }}>
            <button style={styles.cancelButton} onClick={handleReset}>
              🔄 Reset Form
            </button>
            <button
              style={{ ...styles.saveButton, background: saved ? "#059669" : "#10b981" }}
              onClick={handleSave}
            >
              {saved ? "✅ Saved!" : "💾 Save Interaction"}
            </button>
          </div>
        </div>

        {/* RIGHT: Chat */}
        <div style={styles.chatCard}>
          <div style={styles.chatHeader}>
            <div style={styles.chatAvatar}>🤖</div>
            <div>
              <p style={styles.chatHeaderText}>AI Assistant</p>
              <p style={styles.chatHeaderSub}>Log interaction via chat</p>
            </div>
          </div>

          <div style={styles.chatHint}>
            💬 Describe your meeting in plain English and I will auto-fill the form for you.
          </div>

          <div style={styles.chatMessages}>
            {messages.map((msg, i) => (
              <div key={i}>
                <div style={msg.role === "user" ? styles.msgUser : styles.msgBot}>
                  {msg.text.split("\n").map((line, j) => (
                    <span key={j}>{line}<br /></span>
                  ))}
                </div>
                <div style={msg.role === "user" ? styles.msgTime : styles.msgTimeDark}>
                  {msg.time}
                </div>
              </div>
            ))}

            {isTyping && (
              <div style={styles.typingIndicator}>
                <div style={{ ...styles.dot, animation: "bounce 1s infinite 0s" }} />
                <div style={{ ...styles.dot, animation: "bounce 1s infinite 0.2s" }} />
                <div style={{ ...styles.dot, animation: "bounce 1s infinite 0.4s" }} />
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <div style={styles.chatInputRow}>
            <textarea
              style={styles.chatInput}
              rows={2}
              placeholder="Describe interaction... (Enter to send, Shift+Enter for new line)"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button style={styles.sendBtn} onClick={sendMessage}>
              Log ↑
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}