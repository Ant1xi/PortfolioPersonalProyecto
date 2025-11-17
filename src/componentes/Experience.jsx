export default function Experience({ t }) {
    return (
        <section id="experience" className="section">
            <h2>{t.experience.title}</h2>
            <ul className="timeline">
                {t.experience.items.map((e, i) => (
                    <li key={i}>
                        <strong>{e.role}</strong> — {e.company} · {e.period}
                        <div className="muted">{e.details}</div>
                    </li>
                ))}
            </ul>
        </section>
    );
}
