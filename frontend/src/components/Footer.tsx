import { Link } from '@tanstack/react-router';
import { useState } from 'react';
import { SiInstagram, SiPinterest } from 'react-icons/si';
import { Heart } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  const appId = typeof window !== 'undefined' ? window.location.hostname : 'lumiere-jewelry';

  return (
    <footer className="bg-charcoal text-warm-white/80 mt-24">
      {/* Return Policy Banner */}
      <div className="border-b border-warm-white/10 py-4 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="font-body text-xs text-warm-white/60">
            <span className="text-gold font-medium">Returns & Personalization Policy:</span>{' '}
            Personalized items are final sale. Non-personalized items may be returned within 14 days.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <span className="font-heading text-2xl tracking-widest font-light text-warm-white">Lumière</span>
            <p className="font-body text-sm text-warm-white/60 mt-3 leading-relaxed">
              Handcrafted minimalist jewelry, made just for you.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" aria-label="Instagram" className="text-warm-white/50 hover:text-gold transition-colors">
                <SiInstagram size={18} />
              </a>
              <a href="#" aria-label="Pinterest" className="text-warm-white/50 hover:text-gold transition-colors">
                <SiPinterest size={18} />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-body text-xs tracking-widest uppercase text-warm-white/40 mb-4">Shop</h4>
            <ul className="space-y-3">
              {[
                { to: '/shop', label: 'All Jewelry' },
                { to: '/shop?category=necklace', label: 'Necklaces' },
                { to: '/shop?category=ring', label: 'Rings' },
                { to: '/shop?category=bracelet', label: 'Bracelets' },
              ].map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="font-body text-sm text-warm-white/60 hover:text-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="font-body text-xs tracking-widest uppercase text-warm-white/40 mb-4">Help</h4>
            <ul className="space-y-3">
              {['Sizing Guide', 'Care Instructions', 'Shipping Info', 'Returns & Exchanges', 'FAQ'].map(item => (
                <li key={item}>
                  <span className="font-body text-sm text-warm-white/60 cursor-pointer hover:text-gold transition-colors">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-body text-xs tracking-widest uppercase text-warm-white/40 mb-4">Stay Connected</h4>
            <p className="font-body text-sm text-warm-white/60 mb-4 leading-relaxed">
              Join our world — get early access and care tips.
            </p>
            {subscribed ? (
              <p className="font-body text-sm text-gold">Thank you for joining us ✦</p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <label htmlFor="footer-email" className="sr-only">Email address</label>
                <input
                  id="footer-email"
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="flex-1 bg-warm-white/10 border border-warm-white/20 rounded px-3 py-2 font-body text-sm text-warm-white placeholder:text-warm-white/30 focus:outline-none focus:border-gold transition-colors"
                />
                <button
                  type="submit"
                  className="bg-gold text-charcoal font-body text-sm font-medium px-4 py-2 rounded hover:bg-gold-light transition-colors whitespace-nowrap"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-warm-white/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-warm-white/40">
            © {new Date().getFullYear()} Lumière. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Return Policy'].map(item => (
              <span key={item} className="font-body text-xs text-warm-white/40 hover:text-warm-white/60 cursor-pointer transition-colors">
                {item}
              </span>
            ))}
          </div>
          <p className="font-body text-xs text-warm-white/40 flex items-center gap-1">
            Built with <Heart size={10} className="text-gold fill-gold" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(appId)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:text-gold-light transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
