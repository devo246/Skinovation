import { reasons } from '../data/content';

const WhyChoose = () => (
  <section id="why" className="bg-white/90 px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
    <div className="mx-auto max-w-7xl">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.32em] text-olive">Why choose us</p>
          <h2 className="text-3xl font-semibold text-darkgreen sm:text-4xl">Trusted formulas, beautiful results.</h2>
          <p className="max-w-2xl text-base leading-8 text-darkgreen/75">
            Skinovation keeps rituals simple while delivering effective skincare that feels soft, thoughtful, and beautiful from first use.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {reasons.map((item) => (
            <article key={item.title} className="rounded-[2rem] border border-darkgreen/10 bg-cream p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-glow">
              <p className="text-xs uppercase tracking-[0.32em] text-darkgreen/60">{item.title}</p>
              <p className="mt-4 text-sm leading-7 text-darkgreen/75">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default WhyChoose;
