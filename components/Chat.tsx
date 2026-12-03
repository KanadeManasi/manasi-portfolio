'use client';
import { useEffect, useRef, useState } from 'react';
import { ui, chips, type Lang } from '@/data/content';

type Msg = { role: 'user' | 'assistant'; text: string };

export default function Chat({ lang, open, setOpen }: { lang: Lang; open: boolean; setOpen: (v: boolean) => void }) {
  const t = ui[lang];
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ block: 'end' }); }, [msgs, busy]);

  async function send(q: string) {
    const message = q.trim();
    if (!message || busy) return;
    const history = msgs;
    setMsgs([...history, { role: 'user', text: message }]);
    setText(''); setBusy(true); setErr(false);
    try {
      const r = await fetch('/api/chat', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, history, lang }),
      });
      const d = await r.json();
      if (!r.ok || !d.reply) throw new Error();
      setMsgs(m => [...m, { role: 'assistant', text: d.reply }]);
    } catch { setErr(true); }
    setBusy(false);
  }

  return (
    <>
      {!open && <button className="fab" onClick={() => setOpen(true)}>{t.ask}</button>}
      {open && (
        <aside className="chat" role="dialog" aria-label={t.chatTitle}>
          <header>
            <div><strong>{t.chatTitle}</strong><small>{t.chatHint}</small></div>
            <button onClick={() => setOpen(false)} aria-label="Close">×</button>
          </header>
          <div className="log" aria-live="polite">
            {msgs.length === 0 && (
              <div className="chips">{chips[lang].map(c => <button key={c} onClick={() => send(c)}>{c}</button>)}</div>
            )}
            {msgs.map((m, i) => <p key={i} className={m.role}>{m.text}</p>)}
            {busy && <p className="assistant dim">{t.thinking}</p>}
            {err && <p className="error">{t.error}</p>}
            <div ref={end} />
          </div>
          <div className="compose">
            <input value={text} placeholder={t.placeholder} maxLength={600}
              onChange={e => setText(e.target.value)} onKeyDown={e => e.key === 'Enter' && send(text)} />
            <button onClick={() => send(text)} disabled={busy}>{t.send}</button>
          </div>
        </aside>
      )}
    </>
  );
}
