import Button from '../components/Button';
import { heroData } from '../data/content';

const Hero = () => (
  <section id="home" className="relative overflow-hidden bg-cream px-6 py-16 sm:px-8 lg:px-12 lg:py-24">
    <div className="absolute inset-0 bg-cream-veil opacity-90" aria-hidden="true" />
    <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
      <div className="space-y-8">
        <span className="inline-flex rounded-full border border-darkgreen/10 bg-white/80 px-4 py-1 text-xs uppercase tracking-[0.3em] text-darkgreen shadow-soft">
          New luxury skincare ritual
        </span>
        <div className="space-y-6">
          <h1 className="max-w-xl text-4xl font-black leading-tight tracking-tight text-darkgreen sm:text-5xl lg:text-6xl">
            {heroData.title}
          </h1>
          <p className="max-w-xl text-base leading-8 text-darkgreen/80 sm:text-lg">
            {heroData.subtitle}
          </p>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row">
          <Button label={heroData.ctaPrimary} href="#product" />
          <Button label={heroData.ctaSecondary} variant="secondary" href="#about" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-[2rem] border border-white/80 bg-white/80 p-6 shadow-soft backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.32em] text-darkgreen/60">Radiant ritual</p>
            <p className="mt-4 text-lg font-semibold text-darkgreen">Simple steps. Premium results.</p>
          </div>
          <div className="rounded-[2rem] border border-white/80 bg-white/90 p-6 shadow-soft backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.32em] text-darkgreen/60">Clean composition</p>
            <p className="mt-4 text-lg font-semibold text-darkgreen">Botanical intelligence in every drop.</p>
          </div>
        </div>
      </div>
      <div className="relative flex items-center justify-center">
        <div className="absolute -right-10 top-10 h-60 w-60 rounded-full bg-olive/10 blur-3xl" />
        <div className="relative overflow-hidden rounded-[3rem] border border-white/80 bg-white/80 shadow-soft backdrop-blur-xl">
          <img src="/Images/hero.jpg" alt="Skinovation product presentation" className="h-full w-full object-cover" />
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
