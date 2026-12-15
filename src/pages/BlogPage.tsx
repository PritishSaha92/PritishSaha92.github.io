import { articles } from "../research-content";
import "../detail-pages.css";

function BlogPage() {
  return (
    <>
      <h1>Blog</h1>
      {Object.values(articles).map((post) => (
        <article className="blog-entry" key={post.href}>
          <div>
            <time dateTime={post.dateTime}>{post.date}</time>
            <h2><a href={post.href} className="blog-link">{post.title}</a></h2>
            <p>{post.description}</p>
          </div>
          <img src={post.image} alt="" width="480" height="240" />
        </article>
      ))}
    </>
  );
}

export default BlogPage;
