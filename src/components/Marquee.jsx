import { useMarquee } from '../hooks/useMarquee'
import { brands } from '../data/projects'

export default function Marquee() {
  const { containerRef, pause, resume } = useMarquee({ speed: 60 })

  return (
    <section className="border-y border-white/10 bg-base-800/40 py-8">
      <div
        ref={containerRef}
        onMouseEnter={pause}
        onMouseLeave={resume}
        className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
      >
        <div data-marquee-track className="flex shrink-0 items-center gap-16 pr-16">
          {[...brands, ...brands].map((brand, i) => (
            <span
              key={`${brand}-${i}`}
              className="shrink-0 whitespace-nowrap font-display text-xl font-medium text-white/30 transition-colors hover:text-white/70 sm:text-2xl"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
