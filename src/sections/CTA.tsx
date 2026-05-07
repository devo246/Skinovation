import Button from '../components/Button';

const CTA = () => (
  <section id="contact" className="bg-white/90 px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
    <div className="mx-auto max-w-5xl rounded-[3rem] border border-darkgreen/10 bg-cream p-10 shadow-soft backdrop-blur-xl">
      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.32em] text-olive">Join the journey</p>
          <h2 className="text-3xl font-semibold text-darkgreen sm:text-4xl">Transform your skincare ritual with Skinovation.</h2>
          <p className="max-w-xl text-base leading-8 text-darkgreen/75">
            Sign up for launch updates, exclusive rituals, and early access to our newest luxurious skincare essentials.
          </p>
        </div>
        <div className="space-y-4 rounded-[2.5rem] border border-darkgreen/10 bg-white p-8 shadow-soft">
          <p className="text-sm uppercase tracking-[0.32em] text-darkgreen/75">Stay in touch</p>
          <div className="space-y-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-3xl border border-darkgreen/15 bg-cream/80 px-5 py-4 text-sm text-darkgreen outline-none transition focus:border-olive focus:ring-2 focus:ring-olive/20"
            />
            <Button label="Join the list" href="#" />
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default CTA;
