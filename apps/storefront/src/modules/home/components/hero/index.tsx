
import { Button, Heading } from "@modules/common/components/ui"

const Hero = () => {
  return (
    <section className="relative min-h-[650px] overflow-hidden bg-[#F3F0E9]">
      <div className="mx-auto grid min-h-[650px] max-w-[1440px] items-center gap-12 px-6 py-16 small:grid-cols-2 small:px-12 medium:px-20">
        {/* Editorial content */}
        <div className="relative z-10 flex flex-col items-start gap-7">
          <span className="text-xs font-medium uppercase tracking-[0.3em] text-[#9A7955]">
            A considered way of living
          </span>

          <Heading
            level="h1"
            className="max-w-[620px] text-5xl font-normal leading-[1.08] tracking-[-0.04em] text-[#252522] small:text-6xl medium:text-7xl"
          >
            Everyday essentials.
            <span className="block font-serif italic text-[#9A7955]">
              Exceptionally chosen.
            </span>
          </Heading>

          <p className="max-w-[440px] text-base leading-8 text-[#716F68]">
            Discover thoughtfully selected pieces for modern living.
            Timeless design, considered details, and quality that lasts.
          </p>

          <a href="#featured-products" className="mt-2">
            <Button variant="secondary">
              Explore the collection
            </Button>
          </a>

          <span className="mt-5 text-[10px] uppercase tracking-[0.25em] text-[#969087]">
            Designed for the everyday
          </span>
        </div>

        {/* Abstract product display */}
        <div className="relative mx-auto flex h-[430px] w-full max-w-[540px] items-center justify-center">
          <div className="absolute right-4 top-4 h-72 w-72 rounded-full bg-[#DDD2C1] small:h-80 small:w-80" />

          <div className="absolute bottom-7 left-5 h-64 w-64 rounded-full border border-[#B7A58E] small:h-72 small:w-72" />

          <div className="absolute left-[18%] top-[12%] h-[310px] w-[210px] rotate-[-8deg] rounded-t-[110px] rounded-b-2xl bg-gradient-to-br from-[#C9B69B] to-[#8E785E] shadow-2xl" />

          <div className="absolute right-[12%] top-[22%] h-[250px] w-[175px] rotate-[9deg] rounded-2xl border border-white/50 bg-gradient-to-br from-[#F8F5EF] to-[#C9C0B2] shadow-xl" />

          <div className="absolute bottom-[10%] left-[34%] h-24 w-40 rounded-full bg-[#A58C6C] shadow-xl" />

          <span className="absolute bottom-0 right-2 text-[10px] uppercase tracking-[0.3em] text-[#827866]">
            Curated with intention — 01
          </span>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 h-px w-full bg-[#DCD5C9]" />
    </section>
  )
}

export default Hero
