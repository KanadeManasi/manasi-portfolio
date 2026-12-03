'use client';
import { useEffect, useState } from 'react';
import { ui, kpis, jobs, projects, skills, edu, certs, languages, volunteer, links, type Lang } from '@/data/content';
import Chat from './Chat';

export default function Portfolio() {
  const [lang, setLang] = useState<Lang>('en');
  const [chat, setChat] = useState(false);
  useEffect(() => {
    const saved = localStorage.getItem('lang') as Lang | null;
    setLang(saved ?? (navigator.language.startsWith('de') ? 'de' : 'en'));
  }, []);
  useEffect(() => { document.documentElement.lang = lang; localStorage.setItem('lang', lang); }, [lang]);
  const t = ui[lang];
  const allSkills = skills.flatMap(s => s.items).slice(0, 40);
  useEffect(() => {
    const els = document.querySelectorAll('.rv');
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <div className="bg" aria-hidden><i className="b1" /><i className="b2" /><i className="b3" /></div>
      <header className="top">
        <a className="brand" href="#top">MK</a>
        <nav aria-label="Main">
          {(['work', 'projects', 'skills', 'contact'] as const).map(k => <a key={k} href={`#${k}`}>{t[k]}</a>)}
        </nav>
        <div className="seg" role="group" aria-label={t.lang}>
          {(['en', 'de'] as const).map(l => (
            <button key={l} aria-pressed={lang === l} onClick={() => setLang(l)}>{l === 'en' ? 'EN' : 'DE'}</button>
          ))}
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="card intro-card">
            <span className="pill"><b className="dot" />{t.location}</span>
            <h1>Manasi Kanade</h1>
            <p className="role">{t.role}</p>
            <p className="headline">{t.headline}</p>
            <p className="intro">{t.intro}</p>
            <div className="actions">
              <button className="btn primary" onClick={() => setChat(true)}>✨ {t.ask}</button>
              <a className="btn ghost" href={lang === 'de' ? '/lebenslauf-de.pdf' : '/cv-en.pdf'} download>{t.cv}</a>
            </div>
          </div>
          <div className="card photo-card">
            <div className="ring"><img src="/manasi.png" alt="Manasi Kanade" width={294} height={350} /></div>
            {['React', 'Tableau', 'Snowflake', 'Power BI', 'Python', 'SQL'].map((c, i) => <span key={c} className={`float f${i}`}>{c}</span>)}
          </div>
          {kpis.map((k, i) => (
            <div className={`card kpi k${i} rv`} key={i}>
              <div className="kpi-num"><Count to={k.v} />{k.s}</div>
              <div className="kpi-label">{k.label[lang]}</div>
            </div>
          ))}
        </section>

        <section id="work" className="block">
          <h2 className="rv">{t.experience}</h2>
          <div className="timeline">
            {jobs.map(j => (
              <article className="card job rv" key={j.co}>
                <span className="when">{j.period[lang]}</span>
                <h3>{j.role[lang]}</h3>
                <p className="co">{j.co}</p>
                <ul>{j.pts[lang].map((p, i) => <li key={i}>{p}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="block">
          <h2 className="rv">{t.projectsT}</h2>
          <div className="panels">
            {projects.map((p, i) => (
              <article className={`card panel p${i} rv`} key={i}>
                <div className="art">{['🤖', '📊', '☁️'][i]}</div>
                <h3>{p.title[lang]}</h3>
                <p>{p.text[lang]}</p>
                <ul className="tags">{p.tech.map(x => <li key={x}>{x}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="block">
          <h2 className="rv">{t.skillsT}</h2>
        </section>
        <div className="marquee" aria-hidden>
          {[0, 1].map(row => (
            <div className={`track r${row}`} key={row}>
              {[...allSkills.slice(row * 20), ...allSkills.slice(0, row * 20), ...allSkills.slice(row * 20), ...allSkills.slice(0, row * 20)].map((s, i) => <span key={i}>{s}</span>)}
            </div>
          ))}
        </div>
        <section className="block tight">
          <div className="skills">
            {skills.map((s, i) => (
              <div className={`card group g${i} rv`} key={i}>
                <h3>{s.group[lang]}</h3>
                <ul className="tags">{s.items.map(x => <li key={x}>{x}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section className="block two">
          <div className="card rv">
            <h2>{t.edu}</h2>
            <p><strong>{edu.degree[lang]}</strong><br />{edu.school}<br />{edu.period[lang]}</p>
            <p>{languages[lang]}</p>
            <p>{volunteer[lang]}</p>
          </div>
          <div className="card rv">
            <h2>{t.certs}</h2>
            <ul className="plain">{certs[lang].map(c => <li key={c}>{c}</li>)}</ul>
          </div>
        </section>

        <section id="contact" className="block">
          <div className="card cta rv">
            <h2>{t.contactT}</h2>
            <p>{t.contactP}</p>
            <div className="actions">
              <a className="btn light" href={`mailto:${links.email}`}>{links.email}</a>
              <a className="btn outline" href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="btn outline" href={links.github} target="_blank" rel="noreferrer">GitHub</a>
            </div>
          </div>
        </section>
      </main>

      <Chat lang={lang} open={chat} setOpen={setChat} />
    </>
  );
}

function Count({ to }: { to: number }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(to); return; }
    let raf = 0; const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - t0) / 1400, 1);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return <>{n}</>;
}
