import { useEffect, useEffectEvent, useRef, useState } from "react";
import { MessageCircle, Send, Trash2, X, Sprout } from "lucide-react";
import api from "../services/api";
import "./Assistant.css";

const errors = {
    401: "Please sign in again.",
    403: "Please sign in again.",
    429: "Too many questions. Try again in a minute.",
    503: "Chat is waiting for the site owner to connect Gemini.",
};

export default function Assistant() {
    const dialog = useRef(null);
    const field = useRef(null);
    const log = useRef(null);
    const [messages, setMessages] = useState([]);
    const [draft, setDraft] = useState("");
    const [language, setLanguage] = useState("English");
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");

    function open() {
        dialog.current.showModal();
        log.current.scrollTop = log.current.scrollHeight;
        field.current.focus();
    }

    const explain = useEffectEvent((event) => {
        dialog.current.showModal();
        log.current.scrollTop = log.current.scrollHeight;
        if (typeof event.detail === "string") send(event.detail, true);
    });

    useEffect(() => {
        window.addEventListener("banana:explain", explain);
        return () => window.removeEventListener("banana:explain", explain);
    }, []);

    useEffect(() => {
        log.current.scrollTop = log.current.scrollHeight;
    }, [messages, busy, error]);

    async function send(question, fromScan = false) {
        if (!question.trim() || busy) return;
        const next = [...messages, question.trim()];
        setBusy(true);
        setError("");
        try {
            const { data } = await api.post("/chat", {
                language, messages: next.slice(-9),
            }, { timeout: 33000 });
            if (!data?.reply) throw new Error();
            setMessages([...next, data.reply].slice(-40));
            if (!fromScan) setDraft("");
        } catch (err) {
            setError(errors[err.response?.status] || "Couldn’t get a reply. Please try again.");
        } finally {
            setBusy(false);
        }
    }

    return <>
        <button className="bc-ask" aria-label="Ask BananaCare" onClick={open}>
            <MessageCircle size={21}/><span>Ask BananaCare</span>
        </button>
        <dialog className="bc-chat" ref={dialog} aria-label="BananaCare assistant">
            <header>
                <Sprout/><strong>BananaCare Assistant</strong>
                <button aria-label="Clear chat" disabled={busy} onClick={() => {
                    setMessages([]); setDraft(""); setError("");
                }}><Trash2 size={17}/></button>
                <button aria-label="Close chat" onClick={() => dialog.current.close()}><X/></button>
            </header>
            <div className="bc-log" ref={log} role="log">
                {!messages.length && <>
                    <h2>How can I help your plants?</h2>
                    <p>Ask about a leaf scan, watering or crop care. Choose a question to edit it.</p>
                    {["What can cause yellow leaves?", "How do I check soil moisture?", "What does scan confidence mean?"].map(q =>
                        <button key={q} disabled={busy} onClick={() => {setDraft(q); field.current.focus();}}>{q}</button>)}
                </>}
                {messages.map((text, i) => <p className={i % 2 ? "bc-answer" : "bc-question"} key={i}>
                    <b>{i % 2 ? "BananaCare" : "You"}</b>{text}</p>)}
                {busy && <p>Checking your question…</p>}
                {error && <p role="alert">{error}</p>}
            </div>
            <form onSubmit={event => { event.preventDefault(); send(draft); }}>
                <label>Reply in <select disabled={busy} value={language} onChange={e => setLanguage(e.target.value)}>
                    <option>English</option><option value="Hindi">हिन्दी</option><option value="Marathi">मराठी</option>
                </select></label>
                <div><input aria-label="Your question" ref={field} readOnly={busy} value={draft}
                    maxLength={1000} placeholder="Ask about banana care…" onChange={e => setDraft(e.target.value)}/>
                    <button aria-label="Send question" disabled={busy || !draft.trim()}><Send size={18}/></button>
                </div>
                <small>Gemini receives your question and recent chat. Avoid personal details. Verify advice with a local expert. Refresh to end this chat.</small>
            </form>
        </dialog>
    </>;
}
