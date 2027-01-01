
"use client";

import { askFromServer } from "@/lib/ask";
import { CSSProperties,  useEffect, useRef, useState } from "react";

type Message = { role: "user" | "assistant"; content: string; };

// Change the theme here
const theme = { "--navy": "#0c2556", "--gold": "#f2b50f", "--mist": "#f3f6fb" } as CSSProperties;

const LOGO = "https://gouni.edu.ng/wp-content/uploads/2025/06/Uni-Logo-x2_2.png";

const starters = [
  "How do I pay my school fees?",
  "How do I book a hostel?",
  "What do I need for admission?",
  "Where is the lecture timetable?",
];

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [doneReceivingAns, setDoneReceivingAns] = useState(true);
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    end.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const add = (m: Message) => setMessages((prev) => [...prev, m]);

  async function ask(question: string) {
    const q = question.trim();
    console.log(q);
    
    if (!q || loading) return;
    add({ role: "user", content: q });
    
    setInput("");
    setLoading(true);

              setDoneReceivingAns(false)

    try {

      const reader = (await askFromServer(q,messages)).getReader()
      add({role:"assistant", content:""})
      setLoading(false)
      while (true) {
        const {value,done} = await reader.read()
        if(done){
          setDoneReceivingAns(true)
          break;
        }
        setMessages((prev) =>
          prev.map((m, i) =>
            (i === prev.length - 1 ) ? { ...m, content: m.content + value } : m
          )
        )
      }

      
      
    } catch (err) {
      console.error(err);
      add({ role: "assistant", content: "Your question didn't go through. Check your connection and send it again." });
    } finally {
      setLoading(false);
      setDoneReceivingAns(true)
    }
  }

  function onSubmit() {
    ask(input);
  }

  return (
    <main style={theme} className="flex h-dvh w-full min-w-0 flex-col overflow-hidden bg-[var(--mist)] text-slate-800">
      <header className="border-b-4 border-[var(--gold)] bg-white">
        <div className="flex flex-wrap items-center justify-start gap-x-3 gap-y-1 px-4 py-3">
          <img src={LOGO} alt="Godfrey Okoye University" className="h-auto max-h-10 w-auto max-w-[60%] object-contain sm:max-h-12" />
          <span className="font-serif text-base text-[var(--navy)] sm:text-lg">Gouni help guide</span>
        </div>
      </header>

      <section className="flex-1 overflow-y-auto" aria-live="polite">
        <div className="mx-auto flex max-w-3xl flex-col gap-4 px-4 py-6">
          {messages.length === 0 && (
            <div className="rounded-2xl bg-[var(--navy)] p-5 sm:rounded-3xl text-white sm:p-8">
              <h1 className="font-serif text-2xl sm:text-4xl">Welcome. What do you need help with?</h1>
              <p className="mt-3 text-blue-100">Ask about admissions, fees, hostels or timetables.</p>
              <div className="mt-6 grid gap-2 sm:grid-cols-2">
                {starters.map((s) => (
                  <button
                    key={s}
                    onClick={() => {
                      console.log("yes");
                      
                      ask(s)
                    }}
                    className="rounded-xl border border-white/25 px-4 py-3 text-left text-sm transition hover:border-[var(--gold)] hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[var(--gold)]"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((m, i) => (
            <div
              key={i}
              className={`max-w-[92%] text-sm sm:max-w-[80%] sm:text-base whitespace-pre-wrap break-words rounded-2xl px-4 py-3 leading-relaxed ${
                m.role === "user"
                  ? "self-end rounded-br-sm bg-[var(--navy)] text-white"
                  : "self-start rounded-bl-sm border border-slate-200 bg-white"
              }`}
            >
              {m.content}
              {/* {!!m.sources?.length && (
                <div className="mt-3 border-t border-slate-200 pt-2 text-sm">
                  {m.sources.map((url) => (
                    <a key={url} href={url} target="_blank" rel="noreferrer" className="block break-all text-[var(--navy)] underline">
                      {url}
                    </a>
                  ))}
                </div>
              )} */}
            </div>
          ))}

          {loading && (
            <div role="status" className="flex items-center gap-3 self-start rounded-2xl rounded-bl-sm border border-slate-200 bg-white px-4 py-3">
              <span className="flex gap-1" aria-hidden>
                {[0, 150, 300].map((delay) => (
                  <span
                    key={delay}
                    style={{ animationDelay: `${delay}ms` }}
                    className="size-2 animate-bounce rounded-full bg-[var(--gold)] motion-reduce:animate-none"
                  />
                ))}
              </span>
              <span className="text-sm text-slate-500">Thinking…</span>
            </div>
          )}
          <div ref={end} />
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3">
        <form onSubmit={(evt)=>{
          evt.preventDefault()
          onSubmit()
        }} className="mx-auto flex max-w-3xl gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your question"
            aria-label="Your question"
            maxLength={500}
            className="min-w-0 flex-1 rounded-full border border-slate-300 bg-white px-4 py-3 text-base outline-none sm:px-5 focus:border-[var(--navy)] focus:ring-2 focus:ring-[var(--gold)]"
          />
          <button
            disabled={loading || !doneReceivingAns || !input.trim()}
            className="rounded-full bg-[var(--navy)] shrink-0 px-4 font-medium sm:px-6 text-white transition hover:brightness-125 disabled:opacity-40"
          >
            Send
          </button>
        </form>
        <p className="mx-auto mt-2 max-w-3xl text-center text-xs text-slate-500">
          Answers can be wrong. Confirm fees and dates with the school: 09134273215.
        </p>
        <p className="mx-auto mt-2 max-w-3xl text-center text-xs text-slate-500">
          Built and maintained by <a href="https://buzigrowth.com" className="underline">buzigrowth</a>
        </p>
      </footer>
    </main>
  );
}

