// Flagship animated sample: Masala Lane Kitchen (a fictional restaurant).
// Shows what an animated SiteSetu build looks like: ShaderGradient hero, GSAP SplitText headline,
// pinned horizontal menu, scroll-scrubbed story text, Lenis smooth scrolling, Motion micro-interactions.
import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { motion } from 'motion/react'
import { ArrowRight, Clock, ForkKnife, MapPin, WhatsappLogo, Fire, Leaf, CookingPot } from '@phosphor-icons/react'
import { SmoothScroll, useGlassSheen } from '@/components/site/SmoothScroll'
import { ShaderBg } from '@/components/site/ShaderBg'
import SplitText from '@/components/SplitText'
import CountUp from '@/components/CountUp'
import { Magnetic } from '@/components/ui/magnetic'
import { InfiniteSlider } from '@/components/ui/infinite-slider'
import { InView } from '@/components/ui/in-view'

const HOME = import.meta.env.BASE_URL
const ADDRESS = 'Vijay Nagar, Indore, Madhya Pradesh'

const MENU = [
  { cat: 'From the tandoor', Icon: Fire, dishes: [['Paneer tikka', 'Charred cottage cheese, mint chutney', 240], ['Tandoori chicken', 'Half bird, overnight marinade', 320], ['Malai soya chaap', 'Cream, cardamom, smoke', 220]] },
  { cat: 'Slow-cooked curries', Icon: CookingPot, dishes: [['Dal makhani', 'Black lentils, simmered all night', 210], ['Butter chicken', 'Tomato, butter, fenugreek', 340], ['Kadhai paneer', 'Peppers, whole spices', 260]] },
  { cat: 'Weekend biryani', Icon: ForkKnife, dishes: [['Chicken dum biryani', 'Sealed and slow-steamed', 300], ['Veg dum biryani', 'Seasonal vegetables, saffron', 240], ['Mutton biryani', 'Saturdays and Sundays only', 420]] },
  { cat: 'Breads and sides', Icon: Leaf, dishes: [['Butter naan', 'From the tandoor, made to order', 60], ['Laccha paratha', 'Layered, flaky, crisp', 70], ['Boondi raita', 'Cool yoghurt, roasted cumin', 90]] },
]

const reveal = {
  variants: { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } },
  transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  once: true,
}

function Banner() {
  return (
    <div className="relative z-50 bg-[#2a1712] px-4 py-2 text-center text-sm text-[#f3e3d3]">
      Sample website by SiteSetu. This restaurant is fictional. <a href={HOME} target="_top" className="ml-1 font-semibold text-[#f2a516] underline-offset-4 hover:underline">Get one for your business</a>
    </div>
  )
}

function Hero() {
  return (
    <section className="relative isolate flex min-h-[calc(100dvh-36px)] flex-col overflow-hidden">
      <ShaderBg preset={{ color1: '#f2a516', color2: '#d9480f', color3: '#3b0d0c', speed: 0.18, strength: 3.8, density: 1.4 }} />
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-[#160f0c]" />
      <nav className="relative z-10 mx-auto flex w-full max-w-[1240px] items-center justify-between px-4 py-6 text-white">
        <a href="#" className="flex items-center gap-2 font-[Unbounded] text-lg font-bold"><ForkKnife weight="fill" className="text-[#f2a516]" />Masala Lane</a>
        <div className="hidden gap-8 text-white/80 md:flex"><a href="#menu" className="hover:text-white">Menu</a><a href="#story" className="hover:text-white">Our kitchen</a><a href="#visit" className="hover:text-white">Visit</a></div>
        <a href="#visit" className="rounded-full bg-white/15 px-5 py-2.5 text-sm font-semibold backdrop-blur-md transition hover:bg-white/25">Order now</a>
      </nav>
      <div className="relative z-10 mx-auto flex w-full max-w-[1240px] flex-1 flex-col justify-end px-4 pb-16">
        <h1 className="font-[Unbounded] text-[clamp(3rem,10vw,9.5rem)] font-bold uppercase leading-[0.92] tracking-[-0.04em] text-white">
          <SplitText text="Slow-cooked." tag="span" splitType="chars" delay={30} duration={1} from={{ opacity: 0, y: 120, rotate: 6 }} to={{ opacity: 1, y: 0, rotate: 0 }} trigger="load" textAlign="left" className="block" />
          <SplitText text="Served hot." tag="span" splitType="chars" delay={30} duration={1} from={{ opacity: 0, y: 120, rotate: 6 }} to={{ opacity: 1, y: 0, rotate: 0 }} trigger="load" textAlign="left" className="block text-[#ffd59a]" />
        </h1>
        <motion.div className="mt-8 flex flex-wrap items-end justify-between gap-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
          <p className="max-w-[44ch] text-lg text-white/85">Home-style North Indian from a small family kitchen in Indore. Dal simmered overnight, breads straight from the tandoor, biryani every weekend.</p>
          <Magnetic intensity={0.3} range={140}>
            <a href="#menu" className="inline-flex items-center gap-2 rounded-full bg-[#f2a516] px-7 py-4 font-semibold text-[#2a1712] shadow-[0_14px_40px_-12px_rgba(242,165,22,.8)]">See the menu <ArrowRight weight="bold" /></a>
          </Magnetic>
        </motion.div>
      </div>
    </section>
  )
}

function Dishes() {
  const names = MENU.flatMap((m) => m.dishes.map((d) => d[0] as string))
  return (
    <div className="border-y border-white/10 bg-[#1d1310] py-5">
      <InfiniteSlider gap={56} speed={45} speedOnHover={15}>
        {names.map((n) => <span key={n} className="flex items-center gap-4 whitespace-nowrap font-[Unbounded] text-2xl text-[#f3e3d3]"><span className="text-[#d9480f]">✺</span>{n}</span>)}
      </InfiniteSlider>
    </div>
  )
}

/** Pinned horizontal menu on desktop; a simple stack on phones and for reduced motion. */
function Menu() {
  const wrap = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const t = track.current!
      const distance = () => t.scrollWidth - window.innerWidth
      gsap.to(t, { x: () => -distance(), ease: 'none', scrollTrigger: { trigger: wrap.current, start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: 1, invalidateOnRefresh: true } })
    })
    return () => mm.revert()
  }, { scope: wrap })
  return (
    <section id="menu" ref={wrap} className="overflow-hidden bg-[#160f0c] py-24 lg:flex lg:h-[100dvh] lg:items-center lg:py-0">
      <div ref={track} className="flex flex-col gap-6 px-4 lg:flex-row lg:items-stretch lg:gap-8 lg:px-[6vw]">
        <div className="flex shrink-0 flex-col justify-center lg:w-[32vw]">
          <h2 className="font-[Unbounded] text-[clamp(2.4rem,5vw,4.6rem)] font-bold leading-[0.98] tracking-[-0.03em] text-[#f3e3d3]">The menu</h2>
          <p className="mt-5 max-w-[34ch] text-lg text-[#c9b3a2]">Everything is cooked to order. Prices include taxes. Order on WhatsApp for takeaway.</p>
        </div>
        {MENU.map(({ cat, Icon, dishes }) => (
          <article key={cat} className="glass flex shrink-0 flex-col rounded-[30px] p-8 text-[#f3e3d3] lg:w-[34vw] xl:w-[30vw]">
            <span className="grid size-14 place-items-center rounded-2xl bg-[#d9480f] text-white"><Icon size={28} /></span>
            <h3 className="mt-6 font-[Unbounded] text-2xl font-bold">{cat}</h3>
            <ul className="mt-6 grid gap-5">
              {dishes.map(([n, d, p]) => (
                <li key={n as string} className="flex items-baseline gap-3">
                  <div className="flex-1"><b className="text-lg">{n}</b><span className="block text-sm text-[#c9b3a2]">{d}</span></div>
                  <span className="font-[Unbounded] text-lg text-[#f2a516]">₹{p}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

/** Story paragraph whose words light up as you scroll (GSAP scrub). */
function Story() {
  const ref = useRef<HTMLElement>(null)
  const text = 'Every morning starts with whole spices roasted by hand, onions browned slowly, and a pot of black dal that has been on the fire since the night before. Nothing comes out of a packet. That is the whole secret.'
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('.story-word', { opacity: 0.15 }, { opacity: 1, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 70%', end: 'bottom 55%', scrub: true } })
    })
    return () => mm.revert()
  }, { scope: ref })
  return (
    <section id="story" ref={ref} className="bg-[#160f0c] px-4 py-32">
      <p className="mx-auto max-w-[1000px] font-[Unbounded] text-[clamp(1.6rem,3.6vw,3rem)] font-medium leading-[1.25] tracking-[-0.02em] text-[#f3e3d3]">
        {text.split(' ').map((w, i) => <span key={i} className="story-word">{w} </span>)}
      </p>
    </section>
  )
}

function Thali() {
  return (
    <section className="bg-[#160f0c] px-4 pb-28">
      <InView {...reveal}>
        <div className="glass mx-auto grid max-w-[1240px] items-center gap-10 overflow-hidden rounded-[36px] p-10 text-[#f3e3d3] md:grid-cols-[1.1fr_1fr] md:p-16">
          <div>
            <h2 className="font-[Unbounded] text-[clamp(2rem,4vw,3.4rem)] font-bold leading-[1.02]">The everyday thali</h2>
            <p className="mt-4 max-w-[40ch] text-lg text-[#c9b3a2]">Dal makhani, a seasonal sabzi, paneer of the day, jeera rice, two butter rotis, raita, salad and something sweet.</p>
          </div>
          <div className="md:text-right">
            <div className="font-[Unbounded] text-[clamp(4rem,10vw,8rem)] font-bold leading-none text-[#f2a516]"><CountUp to={249} prefix="₹" duration={1.4} trigger="view" /></div>
            <p className="mt-2 text-[#c9b3a2]">Lunch, Monday to Friday</p>
          </div>
        </div>
      </InView>
    </section>
  )
}

function Visit() {
  return (
    <section id="visit" className="bg-[#1d1310] px-4 py-28 text-[#f3e3d3]">
      <div className="mx-auto grid max-w-[1240px] gap-10 lg:grid-cols-[.9fr_1.1fr]">
        <InView {...reveal}>
          <h2 className="font-[Unbounded] text-[clamp(2.2rem,4.6vw,3.8rem)] font-bold leading-[1]">Come hungry</h2>
          <ul className="mt-10 grid gap-6 text-lg">
            <li className="flex gap-4"><MapPin size={26} className="shrink-0 text-[#f2a516]" /><span>{ADDRESS}</span></li>
            <li className="flex gap-4"><Clock size={26} className="shrink-0 text-[#f2a516]" /><span>Every day, 11:30am to 11pm</span></li>
            <li className="flex gap-4"><WhatsappLogo size={26} className="shrink-0 text-[#f2a516]" /><span>Takeaway orders on WhatsApp</span></li>
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            <Magnetic intensity={0.3} range={140}>
              <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full bg-[#f2a516] px-7 py-4 font-semibold text-[#2a1712]">Get directions <ArrowRight weight="bold" /></a>
            </Magnetic>
          </div>
        </InView>
        <InView {...reveal}>
          <iframe title="Map to Masala Lane Kitchen" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[420px] w-full rounded-[28px] border-0" src={`https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`} />
        </InView>
      </div>
    </section>
  )
}

export default function MasalaLane() {
  useGlassSheen()
  return (
    <SmoothScroll>
      <div className="grain" aria-hidden="true" />
      <Banner />
      <main className="bg-[#160f0c]">
        <Hero />
        <Dishes />
        <Menu />
        <Story />
        <Thali />
        <Visit />
      </main>
      <footer className="bg-[#120c0a] px-4 py-10 text-center text-sm text-[#8f7a6b]">© {new Date().getFullYear()} Masala Lane Kitchen. A sample website by <a href={HOME} target="_top" className="text-[#f2a516]">SiteSetu</a>.</footer>
    </SmoothScroll>
  )
}
