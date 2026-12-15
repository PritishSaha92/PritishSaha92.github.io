import { LinkRow } from "../components";
import { publications } from "../content";
import "../detail-pages.css";

function PublicationsPage() {
  return (
    <div className="reading">
      <h1>Papers and manuscripts</h1>
      <p><a href="https://scholar.google.com/citations?user=gmXhzpMAAAAJ&hl=en">Google Scholar</a></p>
      {publications.map((paper) => (
        <article className="entry" key={paper.title}>
          <h2>{paper.title}</h2>
          <div className="authors">
            {paper.authors.map((author, index) => (
              <span key={author}>
                {index > 0 && ", "}
                {author === "Pritish Saha" ? <strong>{author}</strong> : author}
              </span>
            ))}
          </div>
          <div className="meta">{paper.venue} · {paper.year}</div>
          <p>{paper.description}</p>
          <LinkRow links={paper.links} />
        </article>
      ))}
    </div>
  );
}

export default PublicationsPage;
