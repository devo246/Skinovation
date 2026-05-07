import { testimonials } from '../data/content';

const Testimonials = () => (
  <section id="testimonials" className="bg-cream px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
    <div className="mx-auto max-w-7xl">
      <div className="space-y-4 text-center">
        <p className="text-sm uppercase tracking-[0.32em] text-olive">Testimonials</p>
        <h2 className="text-3xl font-semibold text-darkgreen sm:text-4xl">Loved for its softness and luxurious glow.</h2>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {testimonials.map((item) => (
          <article key={item.name} className="rounded-[2.5rem] border border-white/80 bg-white/80 p-8 shadow-soft backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-glow">
            <p className="text-base leading-8 text-darkgreen/80">“{item.quote}”</p>
            <div className="mt-6 space-y-1">
              <p className="text-sm font-semibold text-darkgreen">{item.name}</p>
              <p className="text-xs uppercase tracking-[0.32em] text-darkgreen/50">{item.role}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
