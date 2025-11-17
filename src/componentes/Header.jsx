export default function Header({ t, lang, setLang }) {
    const ids = ["home", "about", "skills", "projects", "experience", "education", "contact"];
    return (
        <header className="header">
            <div className="brand">Antonio</div>
            <nav>
                {t.nav.map((label, i) => (
                    <a key={label} href={`#${ids[i]}`}>{label}</a>
                ))}
            </nav>
            <button className="lang" onClick={() => setLang(lang === "es" ? "en" : "es")}>
                {lang === "es" ? "EN" : "ES"}
            </button>
        </header>
    );
}
