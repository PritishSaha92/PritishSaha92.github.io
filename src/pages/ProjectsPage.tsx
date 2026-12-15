import { LinkRow } from "../components";
import { appliedProjects } from "../content";
import "../detail-pages.css";

function ProjectsPage() {
  return (
    <div className="reading">
      <h1>Projects</h1>
      <p>A few things I’ve built with teammates at IIT Kharagpur and in competitions.</p>
      {appliedProjects.map((project) => (
        <article className="entry" key={project.title}>
          <h2>{project.title}</h2>
          <div className="meta">{project.meta}</div>
          <p>{project.description}</p>
          <LinkRow links={project.links} />
        </article>
      ))}
      <p className="related"><a href="https://github.com/PritishSaha92">More projects on GitHub</a></p>
    </div>
  );
}

export default ProjectsPage;
