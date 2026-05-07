import { brandHighlights } from '../data/content';

const About = () => (
  <section id="about" className="bg-white/90 px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
    <div className="mx-auto max-w-7xl space-y-12">
      <div className="max-w-3xl space-y-4 text-center">
        <p className="text-sm uppercase tracking-[0.32em] text-olive">About Skinovation</p>
        <h2 className="text-3xl font-semibold text-darkgreen sm:text-4xl">Where natural beauty meets premium confidence.</h2>
        <p className="mx-auto max-w-2xl text-base leading-8 text-darkgreen/75">
          Skinovation is a modern skincare startup created for women who want an elegant ritual that supports healthy skin and self-assurance. We combine gentle botanicals, clean science, and luminous design for a routine that feels luxurious every day.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {brandHighlights.map((item) => (
          <article key={item.title} className="rounded-[2rem] border border-darkgreen/10 bg-cream p-8 shadow-soft transition hover:-translate-y-1 hover:shadow-glow">
            <h3 className="text-xl font-semibold text-darkgreen">{item.title}</h3>
            <p className="mt-3 text-sm leading-7 text-darkgreen/75">{item.description}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default About;
