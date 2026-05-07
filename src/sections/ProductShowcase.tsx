import { productBenefits } from '../data/content';

const ProductShowcase = () => (
  <section id="product" className="bg-white/90 px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
    <div className="mx-auto max-w-7xl">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.32em] text-olive">Featured formula</p>
          <h2 className="text-3xl font-semibold text-darkgreen sm:text-4xl">A modern product designed to luminous perfection.</h2>
          <p className="max-w-2xl text-base leading-8 text-darkgreen/75">
            Our signature serum harnesses nourishing actives and lightweight hydration for a polished, youthful glow. It feels silky, wears beautifully, and fits effortlessly into your daily skincare ritual.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {productBenefits.map((item) => (
              <article key={item.title} className="rounded-[2rem] border border-darkgreen/10 bg-cream p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-glow">
                <h3 className="text-lg font-semibold text-darkgreen">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-darkgreen/75">{item.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[3rem] border border-white/80 bg-darkgreen/5 p-6 shadow-soft">
          <div className="absolute -right-10 top-10 h-36 w-36 rounded-full bg-olive/10 blur-3xl" />
          <img src="/Images/packge.jpg" alt="Skinovation product showcase" className="relative h-[520px] w-full rounded-[2.5rem] object-cover shadow-2xl" />
        </div>
      </div>
    </div>
  </section>
);

export default ProductShowcase;
