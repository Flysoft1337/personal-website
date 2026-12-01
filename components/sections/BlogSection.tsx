// Replace this empty state with an article list once actual articles are published.
// Keep published title, date, summary and URL together in the future article source.
export default function BlogSection() {
  return (
    <section className="section section-blog" aria-labelledby="blog-title">
      <header className="section-header">
        <h2 className="section-heading" id="blog-title">
          博客
        </h2>
      </header>
      <div className="blog-empty">
        <div className="blog-mark" aria-hidden="true">
          <svg viewBox="0 0 56 64" fill="none" width="56" height="64">
            <path
              d="M11 3h24l10 10v47H11V3Z"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <path
              d="M35 3v11h10M19 27h18M19 35h18M19 43h10"
              stroke="currentColor"
              strokeWidth="1.4"
            />
          </svg>
        </div>
        <div className="blog-empty-copy">
          <p>目前还没有发布文章。</p>
          <a className="text-link" href="#projects">
            查看项目 <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
