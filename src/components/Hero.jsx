function Hero() {
  return (
    <section
      id="about"
      aria-labelledby="hero-heading"
      className="mx-auto grid max-w-5xl items-center gap-4 px-4 py-12 md:grid-cols-[1.2fr_1fr] md:py-16"
    >
      <div className="rounded-2xl border border-slate-300/25 bg-[#1b073d]/75 p-6 shadow-lg backdrop-blur-[2px] sm:p-8">
        <h1
          id="hero-heading"
          className="mb-4 text-3xl leading-tight font-bold tracking-tight text-[#f9f9f9] sm:text-5xl lg:text-[3.5rem]"
        >
          Nguyen Trung Kien
        </h1>
        <p className="text-base leading-relaxed text-[#f9f9f9]/95 sm:text-lg">
          Welcome to my portfolio! I am Nguyen Trung Kien, a final-year Physics
          and Computer Science student at VNUHCM - University of Science.
          I&apos;m passionate about building digital products that are both
          enjoyable and useful to people.
        </p>
      </div>
    </section>
  )
}

export default Hero