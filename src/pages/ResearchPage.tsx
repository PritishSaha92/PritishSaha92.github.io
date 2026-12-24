import { Link } from "react-router-dom";
import { LinkRow, MentorLink } from "../components";
import { currentResearch, researchProjects } from "../research-content";
import "../detail-pages.css";

function ResearchPage() {
  return (
    <div className="reading">
      <h1>Research</h1>
      <p>
        I study how models learn from rewards. Should a small arithmetic slip get the same
        penalty as a completely wrong approach? On a four-bit puzzle, I found that giving
        partial credit for a near miss helped one policy and hurt another. I’m curious
        whether a maths model can learn to tell which parts of a wrong solution are worth keeping.
      </p>
      <p>
        I’m also interested in what an agent needs to remember. If its goal changes or a
        different model takes over, is the information it kept still useful?
      </p>
      <nav className="contents" aria-label="Research on this page">
        {researchProjects.map((work) => (
          <Link key={work.id} to={`/research/#${work.id}`}>{work.shortTitle}</Link>
        ))}
        <Link to="/research/#mtp">Master’s thesis</Link>
      </nav>

      {researchProjects.map((project) => (
        <article className="research-entry" id={project.id} key={project.id} tabIndex={-1}>
          <h2>{project.title}</h2>
          <p className="meta">
            {project.programme && <><a href={project.programme.href}>{project.programme.label}</a> · </>}
            {project.status}<br />{project.organization}
            {project.supervisor && <> · <MentorLink person={project.supervisor} /></>}
          </p>
          {project.links.length > 0 && <LinkRow links={project.links} />}
          <p><strong>{project.question}</strong></p>
          <p>{project.summary}</p>
          {project.findings.map((finding) => <p key={finding}>{finding}</p>)}
          {project.image && (
            <figure>
              <a href={project.image} target="_blank" rel="noreferrer">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  width={project.imageWidth}
                  height={project.imageHeight}
                  loading="lazy"
                />
                <span className="sr-only">Open full-size figure in a new tab</span>
              </a>
              <figcaption>{project.caption}</figcaption>
            </figure>
          )}
          {project.note && (
            <p><strong>{project.note.label}</strong> {project.note.text}</p>
          )}
          {project.note?.comparison && (
            <>
              <table className="comparison">
                <caption>{project.note.comparison.caption}</caption>
                <thead>
                  <tr>{project.note.comparison.columns.map((label) => <th key={label} scope="col">{label}</th>)}</tr>
                </thead>
                <tbody>
                  {project.note.comparison.rows.map(([label, ...values]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      {values.map((value, index) => <td key={index}>{value}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
              <p>{project.note.comparison.takeaway}</p>
            </>
          )}
        </article>
      ))}

      <section className="research-entry" id={currentResearch.id} tabIndex={-1}>
        <h2>{currentResearch.title}</h2>
        <p className="meta">
          {currentResearch.status} · <MentorLink person={currentResearch.supervisor} />
        </p>
        <p>{currentResearch.description}</p>
      </section>

      <p className="related">
        <Link to="/publications/">Papers and manuscripts</Link>
        <Link to="/blog/">Blog</Link>
      </p>
    </div>
  );
}

export default ResearchPage;
