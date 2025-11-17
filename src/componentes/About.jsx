export default function About({ t }) {
    return (
        <section id="about" className="section">
            <h2>{t.about.title}</h2>
            <p>{t.about.text}</p>
        </section>
    );
}
