const Footer = () => (
  <footer className="border-t border-darkgreen/10 bg-cream/95 py-10 text-sm text-darkgreen">
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 md:flex-row md:items-center md:justify-between lg:px-8">
      <div className="space-y-3">
        <p className="text-lg font-semibold">Skinovation</p>
        <p>An elegant skincare brand for natural glow and modern confidence.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <p className="font-semibold">Email</p>
          <a href="mailto:hello@skinovation.com" className="transition hover:text-olive">hello@skinovation.com</a>
        </div>
        <div>
          <p className="font-semibold">Phone</p>
          <a href="tel:+1234567890" className="transition hover:text-olive">+1 (234) 567-890</a>
        </div>
      </div>
    </div>
    <div className="mx-auto mt-8 max-w-7xl px-6 text-center text-xs text-darkgreen/70 lg:px-8">
      © 2026 Skinovation. Crafted for luminous skin and confident everyday beauty.
    </div>
  </footer>
);

export default Footer;
