import { LinkRow } from "../components";
import { experiences } from "../content";
import "../detail-pages.css";

function ExperiencePage() {
  return (
    <>
      <h1>Experience</h1>
      {experiences.map((experience) => (
        <article className="entry timeline" id={experience.id} key={experience.place} tabIndex={-1}>
          <div className="meta">{experience.period}</div>
          <div>
            <h2>{experience.title}</h2>
            <div className="where">{experience.place}</div>
            <p>{experience.description}</p>
            {experience.bullets && (
              <ul>
                {experience.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            )}
            {experience.links && <LinkRow links={experience.links} />}
          </div>
        </article>
      ))}
    </>
  );
}

export default ExperiencePage;
