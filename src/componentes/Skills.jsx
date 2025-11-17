export default function Skills({ t }) {
    return (
        <section id="skills" className="section">
            <h2>{t.skills.title}</h2>
            <ul className="skills">
                {t.skills.list.map(s => (
                    <li key={s.name}>
                        <div className="skill-row">
                            <span>{s.name}</span>
                            <span>{s.level}%</span>
                        </div>
                        <div className="bar">
                            <div className="fill" style={{ width: `${s.level}%` }} />
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
}
