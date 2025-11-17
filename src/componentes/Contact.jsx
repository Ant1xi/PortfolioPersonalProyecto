export default function Contact({ t }) {
    const c = t.contact;
    return (
        <section id="contact" className="section">
            <h2>{c.title}</h2>
            <p className="muted">{c.note}</p>
            <ul className="contact">
                <li><a href={`mailto:${c.email}`}>{c.email}</a></li>
                <li><a href={c.github} target="_blank">GitHub</a></li>
                <li><a href={c.linkedin} target="_blank">LinkedIn</a></li>
            </ul>
        </section>
    );
}
