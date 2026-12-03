// All site text lives here (EN + DE). Edit this one file to update the site AND the chatbot.
export type Lang = 'en' | 'de';
type L<T> = { en: T; de: T };

export const links = {
  email: 'manasikanade07@gmail.com',
  linkedin: 'https://www.linkedin.com/in/manasi-kanade-592187205',
  github: 'https://github.com/KanadeManasi',
};

export const ui: L<Record<string, string>> = {
  en: {
    about: 'About', work: 'Work', projects: 'Projects', skills: 'Skills', contact: 'Contact',
    role: 'Front-end developer and data analyst',
    headline: 'I build dashboards people use, and now the interfaces around them.',
    intro: 'Four years across marketing analytics, BI and support engineering, with a C#/ASP.NET start. I am moving into front-end and full-stack work with HTML, CSS, JavaScript and React.',
    cv: 'Download CV', ask: 'Ask my AI twin', location: 'Pune, India. Open to roles in Germany.',
    kpiTitle: 'Results so far', experience: 'Where I have worked', projectsT: 'Things I built',
    skillsT: 'What I work with', more: 'Education and certificates', edu: 'Education', certs: 'Certificates',
    contactT: 'Say hello', contactP: 'Looking for a front-end, full-stack or BI role? Write to me or ask the chatbot first.',
    chatTitle: 'AI twin of Manasi', chatHint: 'Answers come only from her CV. Ask in English or German.',
    placeholder: 'Ask about skills, projects, experience...', send: 'Send', thinking: 'Thinking...',
    error: 'The chatbot could not answer. Check that the API key is set, then try again.', lang: 'Language',
  },
  de: {
    about: 'Über mich', work: 'Erfahrung', projects: 'Projekte', skills: 'Kenntnisse', contact: 'Kontakt',
    role: 'Frontend-Entwicklerin und Datenanalystin',
    headline: 'Ich baue Dashboards, die genutzt werden, und jetzt auch die Oberflächen drumherum.',
    intro: 'Vier Jahre Erfahrung in Marketing-Analytics, BI und Support Engineering, gestartet mit C#/ASP.NET. Ich wechsle in die Frontend- und Full-Stack-Entwicklung mit HTML, CSS, JavaScript und React.',
    cv: 'Lebenslauf herunterladen', ask: 'Frag meinen KI-Zwilling', location: 'Pune, Indien. Offen für Stellen in Deutschland.',
    kpiTitle: 'Bisherige Ergebnisse', experience: 'Wo ich gearbeitet habe', projectsT: 'Was ich gebaut habe',
    skillsT: 'Womit ich arbeite', more: 'Ausbildung und Zertifikate', edu: 'Ausbildung', certs: 'Zertifikate',
    contactT: 'Schreib mir', contactP: 'Du suchst eine Frontend-, Full-Stack- oder BI-Stelle? Schreib mir oder frag zuerst den Chatbot.',
    chatTitle: 'KI-Zwilling von Manasi', chatHint: 'Antworten stammen nur aus ihrem Lebenslauf. Frag auf Deutsch oder Englisch.',
    placeholder: 'Frag nach Kenntnissen, Projekten, Erfahrung...', send: 'Senden', thinking: 'Denke nach...',
    error: 'Der Chatbot konnte nicht antworten. Prüfe den API-Schlüssel und versuche es erneut.', lang: 'Sprache',
  },
};

export const kpis = [
  { v: 87, s: '%', label: { en: 'less manual reporting effort', de: 'weniger manueller Berichtsaufwand' } },
  { v: 40, s: '%', label: { en: 'better campaign analysis', de: 'bessere Kampagnenanalyse' } },
  { v: 100, s: '+', label: { en: 'critical incidents resolved', de: 'kritische Störungen gelöst' } },
  { v: 15, s: '+', label: { en: 'client wrap reports', de: 'Abschlussberichte für Kunden' } },
];

export const chips: L<string[]> = {
  en: ['What is your strongest skill?', 'Tell me about your chatbot project', 'Do you speak German?', 'Why front-end after data analytics?'],
  de: ['Was ist deine größte Stärke?', 'Erzähl mir von deinem Chatbot-Projekt', 'Sprichst du Deutsch?', 'Warum Frontend nach Datenanalyse?'],
};

export const jobs = [
  { co: 'Omnicom Media', period: { en: 'Jan 2025 – present', de: 'Jan. 2025 – heute' },
    role: { en: 'Data Analyst (Executive)', de: 'Data Analyst (Executive)' },
    pts: {
      en: ['Designed an automated pipeline from marketing platforms into Snowflake with Tableau Prep, powering near real-time dashboards and cutting manual effort by 87%.',
        'Wrote 15+ client wrap reports on ROI and KPIs from Meta Ads, Google Ads and TikTok Ads; creative recommendations lifted video view-through rate by 85%.'],
      de: ['Automatisierte Reporting-Pipeline von Marketingplattformen nach Snowflake mit Tableau Prep entworfen; Dashboards fast in Echtzeit, manueller Aufwand um 87 % gesenkt.',
        'Mehr als 15 Abschlussberichte zu ROI und KPIs aus Meta Ads, Google Ads und TikTok Ads erstellt; kreative Empfehlungen steigerten die Video-View-Through-Rate um 85 %.'] } },
  { co: 'IPG Mediabrands', period: { en: 'Jan 2025 – Jul 2026', de: 'Jan. 2025 – Juli 2026' },
    role: { en: 'Associate Data Analyst', de: 'Associate Data Analyst' },
    pts: {
      en: ['Built interactive Tableau dashboards with real-time multi-channel views for conversion, ROI and ad spend efficiency, improving campaign analysis by 40%.',
        'Integrated Google Ads, Meta Ads, Amazon Ads, CM360 and DV360 data with Tableau Prep, cutting data preparation time by 30%.'],
      de: ['Interaktive Tableau-Dashboards mit Echtzeitansichten für Konversion, ROI und Werbeeffizienz entwickelt; Kampagnenanalyse um 40 % verbessert.',
        'Daten aus Google Ads, Meta Ads, Amazon Ads, CM360 und DV360 mit Tableau Prep integriert; Aufbereitungszeit um 30 % gesenkt.'] } },
  { co: 'Pitney Bowes', period: { en: 'Sep 2022 – Sep 2024', de: 'Sept. 2022 – Sept. 2024' },
    role: { en: 'Support Engineer', de: 'Support Engineer' },
    pts: {
      en: ['Built Power BI dashboards with advanced DAX; incident response time fell 35% and operational efficiency rose 40%.',
        'Optimized ETL with SQL and Snowflake, automated tasks with Python and Bash (20+ hours saved weekly), resolved 100+ critical incidents and set up Prometheus, Grafana, CloudWatch, Graylog and Splunk monitoring.'],
      de: ['Power-BI-Dashboards mit fortgeschrittenem DAX erstellt; Reaktionszeit bei Störungen um 35 % gesenkt, betriebliche Effizienz um 40 % gesteigert.',
        'ETL mit SQL und Snowflake optimiert, Aufgaben mit Python und Bash automatisiert (über 20 Stunden pro Woche gespart), mehr als 100 kritische Störungen gelöst und Monitoring mit Prometheus, Grafana, CloudWatch, Graylog und Splunk eingerichtet.'] } },
  { co: 'Centiro', period: { en: 'Jan 2022 – Jun 2022', de: 'Jan. 2022 – Juni 2022' },
    role: { en: 'Software Developer', de: 'Software Developer' },
    pts: {
      en: ['Fixed data aggregation issues in a delivery metrics web app (C#, ASP.NET, Web API) and resolved critical defects, improving performance and reporting accuracy.'],
      de: ['Probleme bei der Datenaggregation in einer Web-Anwendung für Lieferkennzahlen (C#, ASP.NET, Web API) behoben, kritische Fehler beseitigt; Leistung und Genauigkeit verbesserten sich.'] } },
];

export const projects = [
  { title: { en: 'AI chatbot web app', de: 'KI-Chatbot-Webanwendung' },
    text: { en: 'A locally hosted chatbot (Ollama, Python) that answers from a database built from a PDF product overview, so answers come from stored data and not from free-form model output. Responsive web frontend included.',
      de: 'Ein lokal betriebener Chatbot (Ollama, Python), der aus einer Datenbank antwortet, die aus einer PDF-Produktübersicht entstand. Die Antworten stammen aus gespeicherten Daten, nicht frei vom Modell. Mit responsivem Web-Frontend.' },
    tech: ['HTML', 'CSS', 'JavaScript', 'Python', 'Ollama', 'SQLite', 'MariaDB'] },
  { title: { en: 'Marketing dashboard and automated pipeline', de: 'Marketing-Dashboard und automatisierte Pipeline' },
    text: { en: 'End-to-end pipeline from an internal application and several ad platforms into Snowflake, with interactive Tableau dashboards (filters, slicers) for campaign performance and cost efficiency. Manual reporting effort down 87%.',
      de: 'Durchgängige Pipeline aus einer internen Anwendung und mehreren Werbeplattformen nach Snowflake, mit interaktiven Tableau-Dashboards (Filter, Slicer) für Kampagnenleistung und Kosteneffizienz. Manueller Aufwand um 87 % gesunken.' },
    tech: ['Tableau', 'Tableau Prep', 'Snowflake', 'SQL'] },
  { title: { en: 'Cloud data warehouse and real-time BI', de: 'Cloud-Data-Warehouse und BI in Echtzeit' },
    text: { en: 'Raw system metrics moved into a Snowflake warehouse, SQL/ETL tuning raised processing speed by 20%, and Power BI dashboards with advanced DAX cut incident response time by 35%.',
      de: 'Rohe Systemkennzahlen in ein Snowflake-Warehouse übertragen, SQL-/ETL-Optimierung steigerte die Verarbeitungsgeschwindigkeit um 20 %, Power-BI-Dashboards mit fortgeschrittenem DAX verkürzten die Reaktionszeit bei Störungen um 35 %.' },
    tech: ['Power BI', 'DAX', 'Snowflake', 'SQL'] },
];

export const skills: { group: L<string>; items: string[] }[] = [
  { group: { en: 'Frontend', de: 'Frontend' }, items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'TypeScript', 'React.js', 'Next.js', 'Angular', 'Bootstrap', 'Responsive Design', 'Dashboard UI/UX', 'REST API integration'] },
  { group: { en: 'Backend', de: 'Backend' }, items: ['Node.js', 'Python', 'Java', 'C#', 'ASP.NET', 'Web API (REST)', 'Bash'] },
  { group: { en: 'Databases', de: 'Datenbanken' }, items: ['SQL', 'MariaDB', 'MySQL', 'phpMyAdmin', 'SQLite', 'Snowflake', 'Query optimization', 'Indexing', 'Stored procedures', 'Data modeling'] },
  { group: { en: 'BI and visualization', de: 'BI und Visualisierung' }, items: ['Power BI (DAX)', 'Tableau', 'Tableau Prep', 'Excel', 'PowerPoint'] },
  { group: { en: 'AI and agents', de: 'KI und Agenten' }, items: ['Claude', 'ChatGPT', 'Google Gemini', 'Ollama (local LLMs)', 'Prompt engineering', 'AI chatbots and agent workflows', 'ML fundamentals'] },
  { group: { en: 'Cloud and tools', de: 'Cloud und Werkzeuge' }, items: ['AWS (EC2, S3, CloudWatch)', 'Git/GitHub', 'Prometheus', 'Grafana', 'Graylog', 'Splunk', 'JIRA', 'Confluence'] },
];

export const edu = {
  degree: { en: 'Bachelor of Information Technology', de: 'Bachelor in Informationstechnologie' },
  school: 'Savitribai Phule Pune University', period: { en: 'May 2018 – Jun 2022', de: 'Mai 2018 – Juni 2022' },
};
export const certs: L<string[]> = {
  en: ['Advanced SQL Server Masterclass for Data Analysis', 'Complete Introduction to Microsoft Power BI', 'Tableau Certified Data Analyst Training', 'React, Angular or TypeScript course on Udemy'],
  de: ['Advanced SQL Server Masterclass für Datenanalyse', 'Complete Introduction to Microsoft Power BI', 'Tableau Certified Data Analyst Training', 'Kurs zu React, Angular oder TypeScript auf Udemy'],
};
export const languages: L<string> = { en: 'English, German (A1)', de: 'Englisch, Deutsch (A1)' };
export const volunteer: L<string> = {
  en: 'Volunteer, Training & Placement Cell, Pimpri Chinchwad Education Trust (Aug 2019 – Dec 2021)',
  de: 'Ehrenamt, Training & Placement Cell, Pimpri Chinchwad Education Trust (Aug. 2019 – Dez. 2021)',
};
