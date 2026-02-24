interface BlogPostCardProps {
  title: string;
  excerpt: string;
  date?: string;
  readTime?: string;
}

export default function BlogPostCard({ title, excerpt, date, readTime }: BlogPostCardProps) {
  return (
    <article className="group border border-border-subtle rounded-sm p-6 hover:border-gold/40 transition-colors bg-warm-white">
      <div className="flex items-center gap-3 mb-3">
        {date && <span className="font-body text-xs text-muted-foreground">{date}</span>}
        {readTime && (
          <>
            <span className="text-border-subtle">·</span>
            <span className="font-body text-xs text-muted-foreground">{readTime} read</span>
          </>
        )}
      </div>
      <h3 className="font-heading text-xl font-light text-charcoal mb-3 group-hover:text-gold transition-colors leading-snug">
        {title}
      </h3>
      <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">{excerpt}</p>
      <span className="font-body text-xs text-gold tracking-wide hover:text-gold-dark transition-colors cursor-pointer">
        Read More →
      </span>
    </article>
  );
}
