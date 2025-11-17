export default function Education({ t }) {
    return (
        <section id="education" className="section">
            <h2>{t.education.title}</h2>
            <ul className="timeline">
                {t.education.items.map((e, i) => (
                    <li key={i}>
                        <strong>{e.title}</strong> — {e.org} · {e.period}
                    </li>
                ))}
            </ul>
        </section>
    );
}
