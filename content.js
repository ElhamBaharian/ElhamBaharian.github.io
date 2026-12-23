/* The texts of elhambaharian.github.io, copied as they are. Change a word here and the page follows. */
const PROJECTS = [
  { img: "img/checkout.jpg", num:"01", client:"DriveCenter", link:"case_drivecenter.html",
    en:{title:"Diagnosing a 4x Mobile Conversion Gap in Checkout", tags:["UX Research","Funnel Analysis","GA4","Contentsquare"], metric:"~94%", mlabel:"drop at the final checkout step"},
    it:{title:"Diagnosticare un gap di conversione mobile 4x nel checkout", tags:["UX Research","Funnel Analysis","GA4","Contentsquare"], metric:"~94%", mlabel:"calo nello step finale di checkout"} },
  { img: "img/prada.jpg", num:"02", client:"Prada", link:"case_prada.html",
    en:{title:"Why Returning Clients Create an Account, Then Never Log In", tags:["UX Research","Luxury","Competitive Benchmark"], metric:"7", mlabel:"strategic recommendations"},
    it:{title:"Perché i clienti creano un account e poi non fanno più login", tags:["UX Research","Luxury","Benchmark"], metric:"7", mlabel:"raccomandazioni strategiche"} },
  { img: "img/bitbang.jpg", num:"03", client:"BitBang.ai", link:"case_bitbang.html",
    en:{title:"Designing a GenAI Product from Blank Page to Launch", tags:["Product Design","0→1","Conversational UI","Prototyping"], metric:"8 wks", mlabel:"blank page to live beta"},
    it:{title:"Progettare un prodotto GenAI da pagina bianca al lancio", tags:["Product Design","0→1","UI Conversazionale","Prototyping"], metric:"8 sett", mlabel:"da pagina bianca a beta live"} },
  { img: "img/marella.jpg", num:"04", client:"Marella", link:"case_marella.html",
    en:{title:"Making a Fashion Checkout Shorter and Less Frustrating", tags:["UX Research","Funnel Analysis","Checkout","Wireframing"], metric:"−22%", mlabel:"loss from a first-step loop, verified in data"},
    it:{title:"Rendere un checkout fashion più corto e meno frustrante", tags:["UX Research","Funnel Analysis","Checkout","Wireframe"], metric:"−22%", mlabel:"perdita da un loop al primo step, verificata nei dati"} },
];

const TIMELINE = [
  { date:"2025–26", role:"UX/UI Designer", company:"BitBang", en:"UX audits & redesigns for Pirelli, Versace, Prada, Nexi and more.", it:"Audit UX e redesign per Pirelli, Versace, Prada, Nexi e altri." },
  { date:"2024–25", role:"UX Designer", company:"Self Leaders", en:"Erasmus internship, Stockholm — research & prototyping.", it:"Tirocinio Erasmus, Stoccolma — ricerca e prototipazione." },
  { date:"2023–24", role:"UI & UX Designer", company:"Hashtable", en:"User-centered flows for web and mobile products.", it:"Flussi centrati sull'utente per prodotti web e mobile." },
  { date:"2023", role:"UX / UI Designer", company:"parallaxis", en:"Responsive interfaces, Dortmund, Germany.", it:"Interfacce responsive, Dortmund, Germania." },
];

const I18N = {
  en:{
    nav_work:"Work",nav_process:"Process",nav_about:"About",nav_contact:"Contact",nav_cta:"Let's talk",
    hero_eyebrow:"Product Designer · UX/UI",hero_title:"Design with <span class='accent'>impact.</span>",
    hero_lead:"I spot where users struggle, validate it with <b>behavioral data</b>, and design the fix.",
    hero_cta1:"View my work",hero_cta2:"About me",hero_badge1:"conversion lift for a premium tire brand",
    work_eyebrow:"Selected work",work_title:"Case studies",work_sub:"Deep dives into how I turn user problems into measurable business results.",
    proc_eyebrow:"How I work",proc_title:"A repeatable process, from ambiguity to measurable impact.",
    proc_1_t:"Discover",proc_1_d:"Research, benchmarking and behavioral analytics in Contentsquare, GA4, Adobe Analytics and Amplitude to find the real problem.",
    proc_2_t:"Design",proc_2_d:"Wireframes to hi-fi interactive prototypes in Figma, leaning on components and design systems to move fast.",
    proc_3_t:"Test",proc_3_d:"Usability testing and A/B experiments to validate with real users before anything ships.",
    proc_4_t:"Deliver",proc_4_d:"Close collaboration with developers and PMs, then measuring outcomes post-launch to prove the value.",
    imp_eyebrow:"Impact",imp_title:"Design measured in outcomes, not pixels.",
    imp_1:"conversion rate lift for a premium tire brand through A/B experimentation",imp_2:"A/B experiments run in under a year",
    imp_3:"enterprise sites audited and redesigned",imp_4:"projects for premium & enterprise brands",
    sk_eyebrow:"Toolkit",sk_title:"Skills & tools",
    sk_ux1:"User research",sk_ux2:"UX audits",sk_ux3:"Usability testing",sk_ux4:"Accessibility",
    sk_ui1:"Wireframing",sk_ui2:"Prototyping",sk_ui3:"Design systems",sk_ui4:"Responsive design",
    sk_tools:"Tools",sk_tools4:"Dev handoff",
    ab_eyebrow:"About me",ab_title:"Hi, I'm Elham.",
    ab_p1:"A <b>data-driven Product Designer</b> with 3 years of experience across consulting, enterprise products, and premium and luxury brands.",
    ab_p2:"I combine user research, behavioral analytics and experimentation to find friction points and design decisions that improve usability, engagement and conversion. Most recently at <b>BitBang</b>, running UX audits and redesigns for brands like Pirelli, Versace and Prada.",
    ab_cv:"Download CV (PDF)",ab_contact:"Get in touch",
    ct_eyebrow:"Contact",ct_title:"Let's build something users love.",
    footer:"© 2026 Elham Baharian · Product Designer · Bologna, Italy",footer_tag:"Product Designer turning user behavior into interfaces that convert.",footer_nav:"Explore",footer_connect:"Connect",footer_top:"Back to top ↑",view:"View project"
  },
  it:{
    nav_work:"Progetti",nav_process:"Processo",nav_about:"Chi sono",nav_contact:"Contatti",nav_cta:"Parliamone",
    hero_eyebrow:"Product Designer · UX/UI",hero_title:"Design con <span class='accent'>impatto.</span>",
    hero_lead:"Individuo dove gli utenti fanno fatica, lo valido con i <b>dati comportamentali</b> e progetto la soluzione.",
    hero_cta1:"Vedi i progetti",hero_cta2:"Chi sono",hero_badge1:"aumento conversione per un brand premium di pneumatici",
    work_eyebrow:"Progetti selezionati",work_title:"Case study",work_sub:"Come trasformo i problemi degli utenti in risultati di business misurabili.",
    proc_eyebrow:"Come lavoro",proc_title:"Un processo ripetibile, dall'ambiguità all'impatto misurabile.",
    proc_1_t:"Scoprire",proc_1_d:"Ricerca, benchmark e analisi comportamentale con Contentsquare, GA4, Adobe Analytics e Amplitude per trovare il vero problema.",
    proc_2_t:"Progettare",proc_2_d:"Dai wireframe ai prototipi interattivi ad alta fedeltà in Figma, con componenti e design system per andare veloce.",
    proc_3_t:"Testare",proc_3_d:"Test di usabilità ed esperimenti A/B per validare con utenti reali prima del rilascio.",
    proc_4_t:"Rilasciare",proc_4_d:"Collaborazione stretta con sviluppatori e PM, poi misurazione dei risultati post-lancio per dimostrare il valore.",
    imp_eyebrow:"Impatto",imp_title:"Design misurato nei risultati, non nei pixel.",
    imp_1:"aumento del tasso di conversione per un brand premium di pneumatici con esperimenti A/B",imp_2:"esperimenti A/B condotti in meno di un anno",
    imp_3:"siti enterprise auditati e ridisegnati",imp_4:"progetti per brand premium ed enterprise",
    sk_eyebrow:"Strumenti",sk_title:"Competenze e strumenti",
    sk_ux1:"Ricerca utente",sk_ux2:"UX audit",sk_ux3:"Test di usabilità",sk_ux4:"Accessibilità",
    sk_ui1:"Wireframe",sk_ui2:"Prototipazione",sk_ui3:"Design system",sk_ui4:"Design responsive",
    sk_tools:"Strumenti",sk_tools4:"Dev handoff",
    ab_eyebrow:"Chi sono",ab_title:"Ciao, sono Elham.",
    ab_p1:"Una <b>Product Designer data driven</b> con 3 anni di esperienza tra consulenza, prodotti enterprise e brand premium e di lusso.",
    ab_p2:"Combino ricerca utente, analisi comportamentale ed experimentation per individuare punti di frizione e decisioni di design che migliorano usabilità, engagement e conversione. Di recente in <b>BitBang</b>, con audit UX e redesign per brand come Pirelli, Versace e Prada.",
    ab_cv:"Scarica il CV (PDF)",ab_contact:"Contattami",
    ct_eyebrow:"Contatti",ct_title:"Costruiamo qualcosa che gli utenti amino.",end_role:"Product Designer · UX/UI",
    footer:"© 2026 Elham Baharian · Product Designer · Bologna, Italia",footer_tag:"Product Designer che trasforma il comportamento degli utenti in interfacce che convertono.",footer_nav:"Esplora",footer_connect:"Contatti",footer_top:"Torna su ↑",view:"Vedi progetto"
  }
};

const BRANDS = ["Pirelli","Versace","Prada","Marella","Nexi","Illy","Banca Mediolanum","Luxottica"];
const STATS = [["+14%","imp_1"],["12","imp_2"],["7+","imp_3"],["+6","imp_4"]];
const LINKS = { email: "elham.bahariyan@gmail.com", linkedin: "https://linkedin.com/in/elhambaharian",
  cv: { en: "Elham_Baharian_CV_EN.pdf", it: "Elham_Baharian_CV_IT.pdf" } };

/* ---- texts below come from the CV, or are short labels this version needs ---- */
const MORE = {
  en: { do_title: "What I can do for you", see: "See it in", cv_link: "Walk through my CV", cv_title: "My journey, step by step", more: "Show everything", less: "Show less",
        others: "More projects", pdf: "Keep a copy (PDF)", projects_here: "Projects from this time", role: "Role", back: "Back to work", contact_copy: "Copy the address", copied: "Address copied", card: "Turn the card", nav_cv: "CV", to_night: "Switch to night mode", to_day: "Switch to day mode", to_lang: "Passa all'italiano" },
  it: { do_title: "Cosa posso fare per te", see: "Guardalo in", cv_link: "Scorri il mio CV", cv_title: "Il mio percorso, passo dopo passo", more: "Mostra tutto", less: "Mostra meno",
        others: "Altri progetti", pdf: "Tieni una copia (PDF)", projects_here: "Progetti di questo periodo", role: "Ruolo", back: "Torna ai progetti", contact_copy: "Copia l'indirizzo", copied: "Indirizzo copiato", card: "Gira la carta", nav_cv: "CV", to_night: "Passa alla modalità notte", to_day: "Passa alla modalità giorno", to_lang: "Switch to English" }
};

/* services: the words are the skills listed in the CV. art = its drawing, see = client of the case study */
const SERVICES = [
  { art: "research", see: "Prada",
    en: ["Research & UX audits", ["UX audit", "User research", "Usability testing", "Funnel, customer journey and drop-off analysis"]],
    it: ["Ricerca e audit UX", ["UX audit", "Ricerca utente", "Test di usabilità", "Funnel, customer journey e analisi di drop-off"]] },
  { art: "design", see: "Marella",
    en: ["UX & product design", ["User flows and wireframing", "Prototyping and high-fidelity UI", "Design systems", "Responsive and mobile design, accessibility"]],
    it: ["UX e product design", ["User flow e wireframing", "Prototipazione e UI ad alta fedeltà", "Design system", "Design responsive e mobile, accessibilità"]] },
  { art: "test", see: "DriveCenter",
    en: ["Conversion & A/B tests", ["Conversion UX", "Checkout optimization", "A/B testing and experimentation", "GA4, Contentsquare, Amplitude, Adobe Analytics"]],
    it: ["Conversione e test A/B", ["Conversion UX", "Ottimizzazione del checkout", "A/B testing ed experimentation", "GA4, Contentsquare, Amplitude, Adobe Analytics"]] },
  { art: "ai", see: "BitBang.ai",
    en: ["AI product interfaces", ["Conversational UI", "AI-generated content", "AI-assisted, human-in-the-loop interaction patterns", "Critiquing and elevating AI-generated outputs"]],
    it: ["Interfacce per prodotti AI", ["Conversational UI", "AI-generated content", "Interaction pattern assistiti da AI e human-in-the-loop", "Critica e miglioramento degli output generati dall'AI"]] }
];

/* the CV, word for word */
const CV = {
  en: {
    jobs: [
      { date: "Feb 2025 – Aug 2026", role: "UX/UI Designer", at: "BitBang", place: "Bologna, Italy · Optimization and Personalization Team", projects: true, big: "+14%", bigText: "increase in conversion rate for Pirelli", list: [
        "Analyzed user behavior, funnels and friction across 7+ enterprise websites with GA4 and Contentsquare, turning insights into UX optimization opportunities.",
        "Supported 12 A/B experiments for Pirelli in under a year, contributing to a +14% increase in conversion rate.",
        "Redesigned a fashion e-commerce checkout (Marella): identified a first-step validation loop that lowered conversion by ~22% for affected users, and delivered mobile and desktop wireframes to fix it.",
        "Diagnosed a severe mobile checkout drop-off for an automotive services platform, tracing a ~94% fall at the final purchase step and mapping a prioritized set of fixes.",
        "Designed wireframes, mockups and interactive Figma prototypes for conversion paths, checkout, CTAs and content hierarchy.",
        "Designed interfaces for AI products, including a conversational UI shipped 0-to-1 in an 8-week sprint, and AI-generated content features.",
        "Partnered with CRO specialists, developers and content teams to carry solutions through experimentation and validation."] },
      { date: "Dec 2024 – Jan 2025", role: "UX Designer", at: "Self Leaders", place: "Stockholm, Sweden · Erasmus Internship", list: [
        "Identified current and future user needs for a leadership development platform.",
        "Ran user testing and pilots to validate proposed improvements before release.",
        "Created wireframes and mockups that helped the team align on design direction."] },
      { date: "Oct 2023 – Aug 2024", role: "UX / UI Designer", at: "Hashtable", place: "Bologna, Italy", list: [
        "Designed wireframes, user flows and prototypes for web and mobile products, working closely with developers and product managers.",
        "Conducted user research and usability testing that directly informed design decisions."] },
      { date: "Mar 2023 – Aug 2023", role: "UX / UI Designer", at: "parallaxis Internetagentur", place: "Dortmund, Germany", list: [
        "Designed responsive, user-centered interfaces for web and mobile applications.",
        "Conducted user research and usability testing and collaborated with developers and content teams through delivery."] }],
    blocks: [
      ["Education", [["Master's Degree in User Experience", "FH Dortmund, Germany"], ["Master's Degree in Design and Architecture", "Accademia di Belle Arti di Bologna, Italy"], ["Bachelor's Degree in Visual Arts", "Accademia di Belle Arti di Bologna, Italy"], ["Bachelor's Degree in English Literature", "Yazd University, Iran"]]],
      ["Skills", [["UX & Product Design", "UX Audit, User Research, Usability Testing, User Flows, Information Architecture, Wireframing, Prototyping, High-Fidelity UI, Design Systems, Responsive & Mobile Design, Accessibility"], ["CRO & Experimentation", "Funnel, Customer Journey & Drop-off Analysis, Conversion UX, Checkout Optimization, CTA, A/B Testing, Experimentation"], ["Analytics", "Google Analytics / GA4, Contentsquare, Amplitude, Adobe Analytics, Behavioral Analytics, KPI & Conversion Rate"], ["AI", "Designing AI product interfaces (Conversational UI, AI-Generated Content) and AI-assisted, human-in-the-loop interaction patterns; AI tools in the daily workflow (Figma Make, ChatGPT, Claude, Perplexity); critiquing and elevating AI-generated outputs"], ["Tools", "Figma, FigJam, Photoshop, Illustrator"]]],
      ["Certifications", [["Artificial Intelligence", "DEMETRA FORMAZIONE S.r.l."], ["Analytics Web Fundamentals", "Contentsquare"], ["Complex UI Design", "IxDF"], ["Perception & Memory in HCI/UX", "IxDF"], ["Digital Marketing – SEO, SEM, Social", "LBS"]]],
      ["Languages", [["English", "Fluent"], ["Italian", "Fluent"], ["Persian", "Native"]]],
      ["Interests", [["", "Hiking in mountains and woods, chasing waterfalls and caves"], ["", "camping and travelling to experience different cultures and people"], ["", "art and sculpture galleries, making handmade and conceptual art"], ["", "table and card games, ping-pong"], ["", "cooking, especially trying new recipes"], ["", "photography"], ["", "reading"]]]]
  },
  it: {
    jobs: [
      { date: "feb 2025 – ago 2026", role: "UX/UI Designer", at: "BitBang", place: "Bologna, Italia · Optimization and Personalization Team", projects: true, big: "+14%", bigText: "di tasso di conversione per Pirelli", list: [
        "Ho analizzato comportamento degli utenti, funnel e punti di attrito su oltre 7 siti enterprise con GA4 e Contentsquare, traducendo gli insight in opportunità di ottimizzazione UX.",
        "Ho supportato 12 esperimenti A/B per Pirelli in meno di un anno, contribuendo a un aumento del +14% del tasso di conversione.",
        "Ho ridisegnato il checkout di un e-commerce fashion (Marella): ho individuato un loop di validazione al primo step che riduceva la conversione di circa il 22% per gli utenti coinvolti, e ho consegnato i wireframe mobile e desktop per risolverlo.",
        "Ho diagnosticato un grave drop-off nel checkout mobile di una piattaforma di servizi automotive, individuando un calo di circa il 94% allo step finale di acquisto e mappando una serie di interventi prioritizzati.",
        "Ho progettato wireframe, mockup e prototipi interattivi in Figma per percorsi di conversione, checkout, CTA e gerarchie dei contenuti.",
        "Ho progettato interfacce per prodotti AI, tra cui una conversational UI portata da zero al lancio in uno sprint di 8 settimane, e funzionalità basate su AI-generated content.",
        "Ho collaborato con specialisti CRO, sviluppatori e team di contenuto per portare le soluzioni attraverso experimentation e validazione."] },
      { date: "dic 2024 – gen 2025", role: "UX Designer", at: "Self Leaders", place: "Stoccolma, Svezia · Tirocinio Erasmus", list: [
        "Ho individuato i bisogni attuali e futuri degli utenti per una piattaforma di leadership development.",
        "Ho condotto test utente e pilot per validare i miglioramenti proposti prima del rilascio.",
        "Ho realizzato wireframe e mockup che hanno aiutato il team ad allinearsi sulla direzione di design."] },
      { date: "ott 2023 – ago 2024", role: "UX / UI Designer", at: "Hashtable", place: "Bologna, Italia", list: [
        "Ho progettato wireframe, user flow e prototipi per prodotti web e mobile, lavorando a stretto contatto con sviluppatori e product manager.",
        "Ho condotto ricerca utente e test di usabilità che hanno orientato direttamente le decisioni di design."] },
      { date: "mar 2023 – ago 2023", role: "UX / UI Designer", at: "parallaxis Internetagentur", place: "Dortmund, Germania", list: [
        "Ho progettato interfacce responsive e centrate sull'utente per applicazioni web e mobile.",
        "Ho condotto ricerca utente e test di usabilità e collaborato con sviluppatori e team di contenuto durante tutta la fase di delivery."] }],
    blocks: [
      ["Formazione", [["Laurea Magistrale in User Experience", "FH Dortmund, Germania"], ["Laurea Magistrale in Design e Architettura", "Accademia di Belle Arti di Bologna, Italia"], ["Laurea Triennale in Arti Visive", "Accademia di Belle Arti di Bologna, Italia"], ["Laurea Triennale in Letteratura Inglese", "Yazd University, Iran"]]],
      ["Competenze", [["UX e Product Design", "UX audit, ricerca utente, test di usabilità, user flow, architettura dell'informazione, wireframing, prototipazione, UI ad alta fedeltà, design system, design responsive e mobile, accessibilità"], ["CRO ed Experimentation", "funnel, customer journey e analisi di drop-off, Conversion UX, ottimizzazione del checkout, CTA, A/B testing, experimentation"], ["Analytics", "Google Analytics / GA4, Contentsquare, Amplitude, Adobe Analytics, analisi comportamentale, KPI e tasso di conversione"], ["AI", "progettazione di interfacce per prodotti AI (conversational UI, AI-generated content) e interaction pattern assistiti da AI e human-in-the-loop; strumenti di AI nel lavoro quotidiano (Figma Make, ChatGPT, Claude, Perplexity); critica e miglioramento degli output generati dall'AI"], ["Strumenti", "Figma, FigJam, Photoshop, Illustrator"]]],
      ["Certificazioni", [["Intelligenza Artificiale", "DEMETRA FORMAZIONE S.r.l."], ["Analytics Web Fundamentals", "Contentsquare"], ["Complex UI Design", "IxDF"], ["Perception & Memory in HCI/UX", "IxDF"], ["Digital Marketing – SEO, SEM, Social", "LBS"]]],
      ["Lingue", [["Inglese", "fluente"], ["Italiano", "fluente"], ["Persiano", "madrelingua"]]],
      ["Interessi", [["", "Escursioni in montagna e nei boschi, alla scoperta di cascate e grotte"], ["", "campeggio e viaggi per conoscere culture e persone diverse"], ["", "gallerie d'arte e di scultura, creazione di opere artigianali e arte concettuale"], ["", "giochi da tavolo e di carte, ping-pong"], ["", "cucina, soprattutto sperimentare nuove ricette"], ["", "fotografia"], ["", "lettura"]]]]
  }
};
const COLOURS = { DriveCenter: ["#E3A93B", "#0E1E52"], Prada: ["#9DB2FF", "#0E1E52"], "BitBang.ai": ["#2B4FC7", "#FFFFFF"], Marella: ["var(--card)", "var(--text)"] };
