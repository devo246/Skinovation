const StoryBanner = () => (
  <section id="story" className="relative overflow-hidden bg-darkgreen px-6 py-20 text-cream sm:px-8 lg:px-12 lg:py-28">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.12),transparent_42%),radial-gradient(circle_at_bottom_right,_rgba(245,241,230,0.18),transparent_30%)]" aria-hidden="true" />
    <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
      <div className="space-y-6">
        <p className="text-sm uppercase tracking-[0.32em] text-cream/70">Cinematic story</p>
        <h2 className="text-3xl font-semibold sm:text-4xl">A timeless chapter in the Skinovation journey.</h2>
        <p className="max-w-2xl text-base leading-8 text-cream/85">
          The story image captures our commitment to beauty that is intimate, refined, and rooted in authenticity. Each product is part of a story worth telling.
        </p>
      </div>
      <div className="overflow-hidden rounded-[3rem] border border-cream/20 shadow-soft">
        <img src="/Images/story.jpg" alt="Story banner for Skinovation" className="h-full w-full object-cover" />
      </div>
    </div>
  </section>
);

export default StoryBanner;
