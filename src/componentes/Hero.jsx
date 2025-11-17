export default function Hero({ t }) {
    return (
        <section id="home" className="section hero">
            <h1>{t.hero.title}</h1>
            <p>{t.hero.subtitle}</p>
            <a className="btn" href="#projects">{t.hero.cta}</a>
        </section>
    );
}
