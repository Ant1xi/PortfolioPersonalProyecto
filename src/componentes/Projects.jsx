import ProjectCard from "./ProjectCard";

export default function Projects({ t }) {
    return (
        <section id="projects" className="section">
            <h2>{t.projects.title}</h2>
            <div className="grid">
                {t.projects.items.map(p => <ProjectCard key={p.name} item={p} />)}
            </div>
        </section>
    );
}
