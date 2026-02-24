import BlogPostCard from '../components/BlogPostCard';

const BLOG_POSTS = [
  {
    title: 'How to Choose the Right Chain Length for Your Necklace',
    excerpt: 'Chain length changes everything — from how a pendant sits to how a necklace layers. We break down the five most common lengths and which necklines they suit best, so you can order with confidence.',
    date: 'January 12, 2026',
    readTime: '4 min',
  },
  {
    title: 'The Meaning Behind Birthstone Jewelry',
    excerpt: 'From garnet in January to turquoise in December, each birthstone carries centuries of symbolism. Discover the history and meaning behind your stone — and why birthstone jewelry makes the most personal gift.',
    date: 'December 28, 2025',
    readTime: '5 min',
  },
  {
    title: 'Gift Guide: Personalized Jewelry for Every Relationship',
    excerpt: 'A monogram ring for your best friend. An engraved bracelet for your mother. A birthstone necklace for yourself. Our curated gift guide helps you find the perfect personalized piece for every person in your life.',
    date: 'December 10, 2025',
    readTime: '6 min',
  },
];

export default function JournalPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="text-center mb-14">
        <p className="font-body text-xs tracking-widest uppercase text-gold mb-3">Stories & Guides</p>
        <h1 className="font-heading text-[2.5rem] font-light text-charcoal mb-4">The Journal</h1>
        <p className="font-body text-sm text-muted-foreground max-w-md mx-auto">
          Care tips, style guides, and the stories behind our craft.
        </p>
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {BLOG_POSTS.map(post => (
          <BlogPostCard
            key={post.title}
            title={post.title}
            excerpt={post.excerpt}
            date={post.date}
            readTime={post.readTime}
          />
        ))}
      </div>

      {/* Newsletter CTA */}
      <div className="mt-20 bg-secondary rounded-sm p-10 text-center">
        <p className="font-body text-xs tracking-widest uppercase text-gold mb-3">Stay Inspired</p>
        <h2 className="font-heading text-2xl font-light text-charcoal mb-3">
          New stories, every month.
        </h2>
        <p className="font-body text-sm text-muted-foreground mb-6">
          Join our world — get care tips, style guides, and early access to new pieces.
        </p>
        <form
          onSubmit={e => e.preventDefault()}
          className="flex gap-2 max-w-sm mx-auto"
        >
          <label htmlFor="journal-email" className="sr-only">Email address</label>
          <input
            id="journal-email"
            type="email"
            placeholder="your@email.com"
            className="flex-1 border border-border-subtle rounded px-3 py-2 font-body text-sm text-charcoal placeholder:text-muted-foreground focus:outline-none focus:border-gold bg-warm-white"
          />
          <button
            type="submit"
            className="bg-charcoal text-warm-white font-body text-sm px-5 py-2 rounded hover:bg-charcoal/90 transition-colors whitespace-nowrap"
          >
            Subscribe
          </button>
        </form>
      </div>
    </div>
  );
}
