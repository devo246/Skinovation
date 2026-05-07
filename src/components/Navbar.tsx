import { useState } from 'react';
import Button from './Button';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Merola', href: '#merola' },
  { label: 'Product', href: '#product' },
  { label: 'Formula', href: '#formula' },
  { label: 'Story', href: '#story' },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/70 bg-cream/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <a href="#home" className="flex items-center gap-3 text-base font-semibold uppercase tracking-[0.28em] text-darkgreen">
          <div className="flex h-11 w-11 items-center justify-center rounded-3xl bg-darkgreen text-cream shadow-soft">S</div>
          Skinovation
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="transition hover:text-olive">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Button label="Shop Now" href="#product" />
        </div>

        <button
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-darkgreen/15 bg-white/80 text-darkgreen shadow-soft md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          <span className="text-xl">{open ? '✕' : '☰'}</span>
        </button>
      </div>

      {open && (
        <div className="border-t border-darkgreen/10 bg-cream/98 px-6 pb-6 md:hidden">
          <nav className="flex flex-col gap-4 py-4">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="text-sm font-semibold text-darkgreen transition hover:text-olive" onClick={() => setOpen(false)}>
                {link.label}
              </a>
            ))}
          </nav>
          <Button label="Shop Now" href="#product" />
        </div>
      )}
    </header>
  );
};

export default Navbar;
