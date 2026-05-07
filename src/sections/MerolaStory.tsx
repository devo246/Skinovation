const MerolaStory = () => (
  <section id="merola" className="relative overflow-hidden bg-cream px-6 py-20 sm:px-8 lg:px-12 lg:py-28">
    <div className="absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-olive/10 blur-3xl" aria-hidden="true" />
    <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
      <div className="space-y-6 lg:pr-10">
        <p className="text-sm uppercase tracking-[0.32em] text-olive">The story of Merola</p>
        <h2 className="text-3xl font-semibold text-darkgreen sm:text-4xl">Merola is the heartbeat of our story.</h2>
        <p className="max-w-2xl text-base leading-8 text-darkgreen/75">
          As the heroine of Skinovation, Merola represents strength shaped by softness. Her journey honors mindful beauty, radiant confidence, and the calm power of clean skincare.
        </p>
        <div className="space-y-4 rounded-[2rem] border border-darkgreen/10 bg-white/80 p-8 shadow-soft">
          <p className="text-sm uppercase tracking-[0.3em] text-darkgreen/60">Inspired by her path</p>
          <p className="text-lg font-semibold text-darkgreen">A story of transformation that blends botanicals, science, and everyday grace.</p>
        </div>
      </div>
      <div className="group relative overflow-hidden rounded-[3rem] border border-white/70 bg-white/90 shadow-soft transition hover:-translate-y-1">
        <img src="/Images/packge.jpg" alt="Merola skincare story" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
      </div>
    </div>
  </section>
);

export default MerolaStory;
