"use client";
import Link from "next/link";
import { useState } from "react";
import { api } from "@/lib/auth-client";
import { taka } from "@/lib/constants";

export default function Assistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [busy, setBusy] = useState(false);
  async function send(e) {
    e.preventDefault();
    const form = e.target;
    const text = new FormData(form).get("text").trim();
    if (!text || busy) return;
    const next = [...messages, { role: "user", text }];
    setMessages(next); setBusy(true); form.reset();
    try {
      const r = await api("/ai/chat", { method: "POST", auth: false, body: { messages: next.filter((m) => !m.failed) } });
      setMessages([...next, { role: "assistant", text: r.reply, listings: r.listings }]);
    } catch (err) { setMessages([...next, { role: "assistant", text: err.message, failed: true }]); }
    setBusy(false);
  }
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2">
      {open && (
        <div className="flex h-96 w-80 max-w-[90vw] flex-col rounded-lg border border-stone-200 bg-white shadow-xl">
          <p className="rounded-t-lg bg-brand p-3 font-bold text-white">Bechedaw Assistant</p>
          <div className="flex-1 space-y-2 overflow-y-auto p-3 text-sm">
            {!messages.length && <p>Try: “I need a used iPhone under 30,000 BDT in Dhaka”</p>}
            {messages.map((m, i) => (
              <div key={i} className={`rounded-lg p-2 ${m.role === "user" ? "ml-8 bg-amber-100" : "mr-8 bg-stone-100"}`}>
                <p className="whitespace-pre-wrap">{m.text}</p>
                {m.listings?.map((l) => <Link key={l.id} href={`/listings/${l.id}`} className="mt-1 block font-semibold text-brand underline">{l.title} · {taka(l.price)}</Link>)}
              </div>
            ))}
            {busy && <p className="animate-pulse text-stone-500">Thinking...</p>}
          </div>
          <form onSubmit={send} className="flex gap-2 p-2"><input name="text" maxLength={600} placeholder="Ask anything" className="input" /><button disabled={busy} className="btn-primary">Send</button></form>
        </div>
      )}
      <button onClick={() => setOpen(!open)} className="btn-primary">{open ? "Close" : "Ask Assistant"}</button>
    </div>
  );
}
