import { useState, useEffect } from 'react';
import { Link, useNavigate, useRouterState } from '@tanstack/react-router';
import { ShoppingBag, X, Menu, Search } from 'lucide-react';
import { useCart } from '../context/CartContext';
import CartDrawer from './CartDrawer';
import MobileMenu from './MobileMenu';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [announcementVisible, setAnnouncementVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { itemCount, isOpen, openCart, closeCart } = useCart();
  const navigate = useNavigate();
  const routerState = useRouterState();
  const isHome = routerState.location.pathname === '/';

  useEffect(() => {
    const dismissed = sessionStorage.getItem('announcement-dismissed');
    if (dismissed) setAnnouncementVisible(false);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const dismissAnnouncement = () => {
    setAnnouncementVisible(false);
    sessionStorage.setItem('announcement-dismissed', 'true');
  };

  const navLinks = [
    { to: '/shop', label: 'Shop' },
    { to: '/about', label: 'About' },
    { to: '/journal', label: 'Journal' },
  ];

  const isTransparent = isHome && !scrolled;

  return (
    <>
      {/* Announcement Bar */}
      {announcementVisible && (
        <div className="bg-charcoal text-warm-white text-xs font-body py-2 px-4 text-center relative">
          <span>Free shipping on orders over $75 · Handcrafted with care</span>
          <button
            onClick={dismissAnnouncement}
            className="absolute right-4 top-1/2 -translate-y-1/2 opacity-70 hover:opacity-100 transition-opacity"
            aria-label="Dismiss announcement"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* Main Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isTransparent
            ? 'bg-transparent'
            : 'bg-warm-white/95 backdrop-blur-sm border-b border-border-subtle shadow-xs'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="shrink-0">
              <span className={`font-heading text-2xl tracking-widest font-light transition-colors ${
                isTransparent ? 'text-warm-white' : 'text-charcoal'
              }`}>
                Lumière
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`font-body text-sm tracking-wide transition-colors hover:text-gold ${
                    isTransparent ? 'text-warm-white/90' : 'text-charcoal'
                  } [&.active]:text-gold [&.active]:border-b [&.active]:border-gold`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right Icons */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate({ to: '/shop' })}
                className={`p-2 transition-colors hover:text-gold ${
                  isTransparent ? 'text-warm-white/90' : 'text-charcoal'
                }`}
                aria-label="Search"
              >
                <Search size={18} />
              </button>

              <button
                onClick={openCart}
                className={`p-2 relative transition-colors hover:text-gold ${
                  isTransparent ? 'text-warm-white/90' : 'text-charcoal'
                }`}
                aria-label={`Cart, ${itemCount} items`}
              >
                <ShoppingBag size={18} />
                {itemCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-gold text-warm-white text-[10px] font-body font-medium rounded-full w-4 h-4 flex items-center justify-center leading-none">
                    {itemCount > 9 ? '9+' : itemCount}
                  </span>
                )}
              </button>

              {/* Mobile Hamburger */}
              <button
                onClick={() => setMobileMenuOpen(true)}
                className={`md:hidden p-2 transition-colors hover:text-gold ${
                  isTransparent ? 'text-warm-white/90' : 'text-charcoal'
                }`}
                aria-label="Open menu"
                aria-expanded={mobileMenuOpen}
              >
                <Menu size={20} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
      <CartDrawer isOpen={isOpen} onClose={closeCart} />
    </>
  );
}
