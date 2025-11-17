export default function ProjectCard({ item }) {
    return (
        <article className="card">
            <h3>{item.name}</h3>
            <p>{item.desc}</p>
            <div className="tags">
                {item.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
            </div>
            <div className="links">
                {item.demo && <a href={item.demo} target="_blank">Demo</a>}
                {item.repo && <a href={item.repo} target="_blank">Código</a>}
            </div>
        </article>
    );
}
