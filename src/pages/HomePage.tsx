import { Link } from "react-router-dom";
import { LinkRow, MentorLink } from "../components";
import { contactEmail, updates } from "../content";
import { mentors } from "../mentors";
import { articles, gritPreprint, researchProjects } from "../research-content";

function HomePage() {
  return (
    <>
      <section className="intro" aria-labelledby="name">
        <img
          className="portrait"
          src="/images/research/pritish-saha-formal.jpg"
          alt="Pritish Saha"
          width="1299"
          height="1514"
        />
        <h1 id="name">Pritish Saha</h1>
        <div className="profile-links">
          <a href={`mailto:${contactEmail}`}>Email</a>
          <a href="https://scholar.google.com/citations?user=gmXhzpMAAAAJ&hl=en">Scholar</a>
          <a href="https://github.com/PritishSaha92">GitHub</a>
          <a href="https://www.linkedin.com/in/pritish-saha-436a1922a/">LinkedIn</a>
          <a href="https://huggingface.co/Pritish92">Hugging Face</a>
          <Link to="/cv/">CV</Link>
        </div>

        <p>
          Hi! I’m a final-year dual-degree student at IIT Kharagpur working on
          reinforcement learning and language model post-training.
        </p>
        <p>
          When a model gets the right answer, what has it actually learned? I’m interested in
          how agents learn from their mistakes, pick up reasoning skills from experience and
          use what they’ve learned when the problem changes.
        </p>

        <div id="research-focus" tabIndex={-1}>
          <ul>
            <li>
              For my <Link to="/research/#lavida">bachelor’s thesis</Link> with{" "}
              <MentorLink person={mentors.goyal} />, I studied how a maths model learns
              when some mistakes carry a larger penalty than others. At{" "}
              <Link to="/experience/#turboml">TurboML</Link>, I explored how a model could fix a
              mistake without starting over. For <Link to="/research/#halo">Halo</Link>, I trained
              a policy to decide when to give an answer, double-check it, look it up or abstain.
            </li>
            <li>
              As a <Link to="/research/#predictive-state">MARS fellow</Link> at the Cambridge AI
              Safety Hub, I work with <MentorLink person={mentors.rosas} /> on agent memory. Which beliefs can we
              read from a model’s hidden states, and which ones guide its decisions when its goal changes?
            </li>
            <li>
              For my <Link to="/research/#mtp">master’s thesis</Link> with{" "}
              <MentorLink person={mentors.kumar} />,
              I study how an RL agent can use the structure of a problem to make better decisions.
              If a crew is already on site for one repair, what else should they fix while they’re there?
            </li>
          </ul>
        </div>
        <p>
          At <Link to="/experience/#raapid">RAAPID</Link>, I helped develop{" "}
          <Link to="/research/#grit">GRIT</Link>, a method that uses the curvature of the loss
          to guide fine-tuning. I’m the first author of the <a href={gritPreprint.href}>preprint</a>{" "}
          and prototyped Triton kernels for the optimizer.
        </p>
        <p>
          I graduate in May 2027 and I’m looking for full-time roles in ML research and engineering.
          You can reach me at <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
        </p>
      </section>

      <section className="home-section" aria-labelledby="posts">
        <h2 id="posts"><Link to="/blog/">Recent posts</Link></h2>
        {Object.values(articles).map((post) => (
          <div className="dated" key={post.href}>
            <time dateTime={post.dateTime}>{post.date}</time>
            <a href={post.href}>{post.title}</a>
          </div>
        ))}
      </section>

      <section id="selected-work" className="home-section" aria-labelledby="work-heading" tabIndex={-1}>
        <h2 id="work-heading"><Link to="/research/">Selected research</Link></h2>
        {researchProjects.map((work) => (
          <article className="work" key={work.id}>
            <Link className="thumbnail" to={`/research/#${work.id}`} tabIndex={-1} aria-hidden="true">
              <img src={work.image} alt="" loading="lazy" width={work.imageWidth} height={work.imageHeight} />
            </Link>
            <div>
              <h3><Link to={`/research/#${work.id}`}>{work.title}</Link></h3>
              <div className="meta">
                {work.programme && `${work.programme.label} · `}{work.status}
              </div>
              <p>{work.highlight}</p>
              <LinkRow links={work.links.length ? work.links : [{ label: "Research notes", href: `/research/#${work.id}` }]} />
            </div>
          </article>
        ))}
        <p className="related">
          <Link to="/publications/">Papers and manuscripts</Link>
          <Link to="/projects/">Other projects</Link>
        </p>
      </section>

      <section className="home-section" aria-labelledby="notes-heading">
        <h2 id="notes-heading">News</h2>
        {updates.map((update) => (
          <div className="dated" key={update.dateTime}>
            <time dateTime={update.dateTime}>{update.date}</time>
            <p>{update.text}{update.href && <> <a href={update.href}>Read the post</a></>}</p>
          </div>
        ))}
      </section>
    </>
  );
}

export default HomePage;
