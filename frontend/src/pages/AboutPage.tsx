import { Link } from '@tanstack/react-router';
import { Leaf, Award, Heart } from 'lucide-react';

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Design',
    description: 'Every piece begins as a hand-drawn sketch, refined until the proportions feel exactly right — minimal, balanced, and timeless.',
  },
  {
    number: '02',
    title: 'Craft',
    description: 'Our artisans work with ethically sourced metals, shaping each piece by hand. No mass production, no shortcuts.',
  },
  {
    number: '03',
    title: 'Personalize',
    description: 'Your engraving, monogram, or birthstone is added last — making each piece uniquely and irreversibly yours.',
  },
];

const VALUES = [
  {
    icon: <Leaf size={20} />,
    title: 'Sustainability',
    description: 'We source recycled metals and conflict-free stones. Made to order means zero overstock and zero waste.',
  },
  {
    icon: <Award size={20} />,
    title: 'Quality',
    description: 'Every piece is inspected before it leaves our studio. We stand behind our craftsmanship with a lifetime care guarantee.',
  },
  {
    icon: <Heart size={20} />,
    title: 'Intimacy',
    description: 'We believe jewelry is personal. That\'s why we make it personal — from the first letter to the last stone.',
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <img
          src="/assets/generated/brand-story.dim_1200x600.jpg"
          alt="Jewelry displayed on neutral fabric"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/50" />
        <div className="relative z-10 text-center px-4">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-warm-white/70 mb-4">Our Story</p>
          <h1 className="font-heading text-[3rem] font-light text-warm-white leading-tight">
            Made by hand,<br />worn with meaning.
          </h1>
        </div>
      </section>

      {/* Brand Story */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <p className="font-body text-base text-muted-foreground leading-relaxed mb-6">
          Lumière was born from a simple belief: that the most meaningful jewelry is the kind that tells your story. We started as a small studio with a single engraving tool and a commitment to craft — and that hasn't changed.
        </p>
        <p className="font-body text-base text-muted-foreground leading-relaxed mb-6">
          Every piece in our collection is made to order, by hand, in our studio. We don't believe in mass production or trend-chasing. We believe in pieces that last — in quality, in style, and in meaning.
        </p>
        <p className="font-body text-base text-muted-foreground leading-relaxed">
          When you wear Lumière, you're wearing something made specifically for you. That's not a marketing line — it's the only way we know how to work.
        </p>
      </section>

      {/* Process */}
      <section className="bg-secondary py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <p className="font-body text-xs tracking-widest uppercase text-gold mb-3">How We Work</p>
            <h2 className="font-heading text-[2rem] text-charcoal">Our Process</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {PROCESS_STEPS.map(step => (
              <div key={step.number} className="text-center">
                <span className="font-heading text-5xl font-light text-gold/30 block mb-4">{step.number}</span>
                <h3 className="font-heading text-xl text-charcoal mb-3">{step.title}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center mb-14">
          <p className="font-body text-xs tracking-widest uppercase text-gold mb-3">What We Stand For</p>
          <h2 className="font-heading text-[2rem] text-charcoal">Our Values</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {VALUES.map(value => (
            <div key={value.title} className="text-center">
              <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold mx-auto mb-4">
                {value.icon}
              </div>
              <h3 className="font-heading text-xl text-charcoal mb-3">{value.title}</h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-charcoal py-16 text-center">
        <p className="font-body text-xs tracking-widest uppercase text-warm-white/50 mb-4">Ready to begin?</p>
        <h2 className="font-heading text-[2rem] font-light text-warm-white mb-6">Find your piece.</h2>
        <Link to="/shop">
          <button className="bg-gold text-charcoal font-body text-sm tracking-widest uppercase px-10 py-4 hover:bg-gold-light transition-colors duration-300">
            Shop the Collection
          </button>
        </Link>
      </section>
    </div>
  );
}
