import { useEffect, useRef } from 'react';
import { Link } from '@tanstack/react-router';
import { X } from 'lucide-react';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isOpen) {
      closeButtonRef.current?.focus();
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/shop', label: 'Shop' },
    { to: '/about', label: 'About' },
    { to: '/journal', label: 'Journal' },
    { to: '/cart', label: 'Cart' },
  ];

  return (
    <div
      className="fixed inset-0 z-[100] bg-warm-white animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
    >
      <div className="flex flex-col h-full px-6 py-8">
        <div className="flex items-center justify-between mb-12">
          <span className="font-heading text-2xl tracking-widest font-light text-charcoal">Lumière</span>
          <button
            ref={closeButtonRef}
            onClick={onClose}
            className="p-2 text-charcoal hover:text-gold transition-colors"
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="flex flex-col gap-6" aria-label="Mobile navigation">
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              onClick={onClose}
              className="font-heading text-3xl font-light text-charcoal hover:text-gold transition-colors [&.active]:text-gold"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="mt-auto pt-8 border-t border-border-subtle">
          <p className="font-body text-sm text-muted-foreground">
            Free shipping on orders over $75
          </p>
          <p className="font-body text-xs text-muted-foreground mt-1">
            Handcrafted with care · Made to order
          </p>
        </div>
      </div>
    </div>
  );
}
