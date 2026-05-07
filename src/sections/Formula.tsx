const Formula = () => (
  <section id="formula" className="relative overflow-hidden bg-cream px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
    <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-darkgreen/5 blur-3xl" aria-hidden="true" />
    <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
      <div className="space-y-6">
        <p className="text-sm uppercase tracking-[0.32em] text-olive">Behind the formula</p>
        <h2 className="text-3xl font-semibold text-darkgreen sm:text-4xl">A mindful creation process with every drop.</h2>
        <p className="max-w-2xl text-base leading-8 text-darkgreen/75">
          Witness our sample-making ritual, where calm precision and natural ingredients shape every premium Skinovation formula.
        </p>
      </div>
      <div className="rounded-[3rem] border border-white/70 bg-white/90 p-2 shadow-soft">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-black shadow-2xl">
          <video
            className="h-full w-full min-h-[320px] object-cover"
            autoPlay
            muted
            loop
            playsInline
            poster="/Images/hero.jpg"
          >
            <source src="/Images/vedio.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="absolute left-6 bottom-6 rounded-full border border-cream bg-darkgreen/90 px-4 py-2 text-sm text-cream shadow-soft">
            Discover our formula story
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Formula;
