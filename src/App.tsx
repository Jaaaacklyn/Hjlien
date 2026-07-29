import { useMemo, useRef, useState } from 'react';
import type { CSSProperties, MouseEvent, ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Mail, Send, Sparkles } from 'lucide-react';

const EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

const portraitUrl =
  'https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png';

const marqueeImages = [
  'https://cdn.prod.website-files.com/66e9560d36187c4050c50e7d/67d41d8ec0f4f0cf3f980e81_1.gif',
  'https://cdn.prod.website-files.com/66e9560d36187c4050c50e7d/67d41d8e101d693e8d3a926f_2.gif',
  'https://cdn.prod.website-files.com/66e9560d36187c4050c50e7d/67d41d8e0b88c84a06c6dcbc_3.gif',
  'https://cdn.prod.website-files.com/66e9560d36187c4050c50e7d/67d41d8e5b040d3a15099c61_4.gif',
  'https://cdn.prod.website-files.com/66e9560d36187c4050c50e7d/67d41d8f8d5091df43083dd4_5.gif',
  'https://cdn.prod.website-files.com/66e9560d36187c4050c50e7d/67d41d8e2a65cdd0a0856558_6.gif',
];

const aboutDecorations = [
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/2b2845919062cd92aa9c5621f3f242f40542e8e7/moon_icon.11395d36.png',
    className: 'left-2 top-12 w-28 rotate-[-18deg] md:left-14 md:top-20 md:w-44 lg:w-52',
    x: -70,
    y: -45,
  },
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/2b2845919062cd92aa9c5621f3f242f40542e8e7/p59_1.4659672e.png',
    className: 'bottom-12 left-3 w-36 rotate-12 md:bottom-20 md:left-20 md:w-56 lg:w-64',
    x: -80,
    y: 70,
  },
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/2b2845919062cd92aa9c5621f3f242f40542e8e7/lego_icon-1.703bb594.png',
    className: 'right-4 top-16 w-28 rotate-12 md:right-20 md:top-28 md:w-44 lg:w-52',
    x: 70,
    y: -45,
  },
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/2b2845919062cd92aa9c5621f3f242f40542e8e7/Group_134-1.2e04f3ce.png',
    className: 'bottom-8 right-0 w-40 rotate-[-10deg] md:bottom-24 md:right-12 md:w-60 lg:w-72',
    x: 85,
    y: 65,
  },
] as const;

const services = [
  '3D Modeling',
  'Rendering',
  'Motion Design',
  'Branding',
  'Web Design',
];

const projects = [
  {
    id: '01',
    title: 'Alien Skin',
    type: 'Interactive Identity',
    year: '2026',
    images: [
      'https://cdn.prod.website-files.com/66e9560d36187c4050c50e7d/67d41d8ec0f4f0cf3f980e81_1.gif',
      'https://cdn.prod.website-files.com/66e9560d36187c4050c50e7d/67d41d8e101d693e8d3a926f_2.gif',
      'https://cdn.prod.website-files.com/66e9560d36187c4050c50e7d/67d41d8e0b88c84a06c6dcbc_3.gif',
    ],
  },
  {
    id: '02',
    title: 'Void Render Lab',
    type: '3D Campaign',
    year: '2026',
    images: [
      'https://cdn.prod.website-files.com/66e9560d36187c4050c50e7d/67d41d8e5b040d3a15099c61_4.gif',
      'https://cdn.prod.website-files.com/66e9560d36187c4050c50e7d/67d41d8f8d5091df43083dd4_5.gif',
      'https://cdn.prod.website-files.com/66e9560d36187c4050c50e7d/67d41d8e2a65cdd0a0856558_6.gif',
    ],
  },
  {
    id: '03',
    title: 'Signal Creature',
    type: 'Motion System',
    year: '2026',
    images: [
      'https://cdn.prod.website-files.com/66e9560d36187c4050c50e7d/67d41d8e2a65cdd0a0856558_6.gif',
      'https://cdn.prod.website-files.com/66e9560d36187c4050c50e7d/67d41d8ec0f4f0cf3f980e81_1.gif',
      'https://cdn.prod.website-files.com/66e9560d36187c4050c50e7d/67d41d8f8d5091df43083dd4_5.gif',
    ],
  },
];

type MagnetProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  padding?: number;
  strength?: number;
};

function Magnet({ children, className = '', style, padding = 150, strength = 3 }: MagnetProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const element = ref.current;

    if (!element) {
      return;
    }

    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = event.clientX - centerX;
    const deltaY = event.clientY - centerY;
    const distance = Math.hypot(deltaX, deltaY);

    if (distance < padding) {
      setPosition({
        x: deltaX / strength,
        y: deltaY / strength,
      });
      return;
    }

    setPosition({ x: 0, y: 0 });
  };

  return (
    <div
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPosition({ x: 0, y: 0 })}
      style={{
        ...style,
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
        transition: 'transform 180ms cubic-bezier(0.25, 0.1, 0.25, 1)',
        willChange: 'transform',
      }}
    >
      {children}
    </div>
  );
}

type FadeInProps = {
  children: ReactNode;
  as?: 'div' | 'section' | 'article' | 'header' | 'footer' | 'nav' | 'p' | 'h2';
  id?: string;
  className?: string;
  style?: CSSProperties;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
};

function FadeIn({
  children,
  as = 'div',
  id,
  className = '',
  style,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 40,
}: FadeInProps) {
  const MotionTag = useMemo(() => motion.create(as), [as]);

  return (
    <MotionTag
      id={id}
      className={className}
      style={style}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.28 }}
      transition={{ delay, duration, ease: EASE }}
    >
      {children}
    </MotionTag>
  );
}

function ContactButton({ href = '#contact' }: { href?: string }) {
  return (
    <Magnet className="inline-flex" padding={120} strength={5}>
      <a
        href={href}
        className="inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-black uppercase tracking-[0.22em] text-white shadow-alien outline outline-2 outline-offset-[-6px] outline-white transition duration-300 hover:brightness-125 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-white md:px-9 md:py-4"
        style={{
          background:
            'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
        }}
      >
        <Mail size={17} strokeWidth={2.7} aria-hidden="true" />
        Contact Me
      </a>
    </Magnet>
  );
}

function LiveProjectButton() {
  return (
    <button
      type="button"
      className="group relative inline-flex overflow-hidden rounded-full border-2 border-[#D7E2EA] px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#D7E2EA] transition duration-300 hover:text-white focus:outline focus:outline-2 focus:outline-offset-4 focus:outline-[#D7E2EA] sm:px-6 sm:py-3"
    >
      <span className="absolute inset-0 origin-left scale-x-0 rounded-full bg-[#D7E2EA]/10 transition-transform duration-300 ease-out group-hover:scale-x-100" />
      <span className="relative inline-flex items-center gap-2">
        Live Project
        <ExternalLink size={16} strokeWidth={2.4} aria-hidden="true" />
      </span>
    </button>
  );
}

function AnimatedText({ text }: { text: string }) {
  const targetRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start 0.86', 'end 0.45'],
  });
  const words = text.split(' ');
  const characters = text.replace(/\s/g, '').length;
  let characterIndex = 0;

  return (
    <p
      ref={targetRef}
      className="mx-auto max-w-5xl text-center text-[clamp(1.7rem,5vw,5.8rem)] font-semibold leading-[1.02] text-[#D7E2EA]"
    >
      {words.map((word, wordIndex) => (
        <span key={`${word}-${wordIndex}`} className="inline-block">
          {word.split('').map((character) => {
            characterIndex += 1;

            return (
              <AnimatedCharacter
                key={`${word}-${wordIndex}-${characterIndex}`}
                character={character}
                index={characterIndex}
                total={characters}
                progress={scrollYProgress}
              />
            );
          })}
          {wordIndex < words.length - 1 ? '\u00A0' : null}
        </span>
      ))}
    </p>
  );
}

function AnimatedCharacter({
  character,
  index,
  total,
  progress,
}: {
  character: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = Math.max(0, (index - 1) / total - 0.02);
  const end = Math.min(1, index / total + 0.04);
  const opacity = useTransform(progress, [start, end], [0.2, 1]);

  return (
    <motion.span style={{ opacity }} className="inline-block">
      {character}
    </motion.span>
  );
}

function HeroSection() {
  const navItems = [
    { label: 'About', href: '#about' },
    { label: 'Price', href: '#price' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <section
      className="relative flex h-screen min-h-[660px] flex-col overflow-hidden bg-[#0C0C0C] px-5 py-6 md:px-10 lg:px-14"
      id="home"
    >
      <FadeIn as="nav" className="relative z-30 mx-auto flex w-full max-w-7xl justify-between gap-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#D7E2EA] sm:text-sm">
        {navItems.map((item) => (
          <a key={item.label} href={item.href} className="transition hover:text-white">
            {item.label}
          </a>
        ))}
      </FadeIn>

      <div className="relative z-10 flex flex-1 items-center justify-center">
        <FadeIn
          as="h2"
          delay={0.08}
          y={80}
          className="hero-heading pointer-events-none absolute left-1/2 top-[33%] w-full -translate-x-1/2 text-center text-[14vw] font-black uppercase leading-none sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw]"
        >
          Hi, i'm jack
        </FadeIn>

        <Magnet className="relative z-20 w-[min(64vw,390px)] pt-16 sm:w-[min(48vw,460px)] md:w-[min(36vw,560px)]" padding={170} strength={4}>
          <motion.img
            src={portraitUrl}
            alt="Jack 3D creator portrait"
            className="mx-auto drop-shadow-[0_35px_75px_rgba(182,0,168,0.35)]"
            initial={{ opacity: 0, scale: 0.9, y: 42 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.12 }}
          />
        </Magnet>
      </div>

      <FadeIn
        delay={0.25}
        className="relative z-30 mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-6 pb-2 sm:flex-row sm:items-end"
      >
        <p className="max-w-[600px] text-balance text-xl font-medium uppercase leading-[1.05] tracking-[0.02em] text-[#D7E2EA] sm:text-2xl md:text-4xl">
          a 3d creator driven by crafting striking and unforgettable projects
        </p>
        <ContactButton />
      </FadeIn>
    </section>
  );
}

function MarqueeSection() {
  const { scrollY } = useScroll();
  const rowOneX = useTransform(scrollY, (value) => `calc(-33.3333% + ${value * 0.18 - 180}px)`);
  const rowTwoX = useTransform(scrollY, (value) => `calc(-33.3333% + ${180 - value * 0.18}px)`);

  return (
    <section className="overflow-hidden bg-[#0C0C0C] py-16 md:py-24" style={{ overflowX: 'clip' }}>
      <MarqueeRow images={marqueeImages} x={rowOneX} />
      <MarqueeRow images={[...marqueeImages].reverse()} x={rowTwoX} className="mt-6" />
    </section>
  );
}

function MarqueeRow({
  images,
  x,
  className = '',
}: {
  images: string[];
  x: MotionValue<string>;
  className?: string;
}) {
  const repeatedImages = [...images, ...images, ...images];

  return (
    <motion.div
      className={`flex w-max gap-5 ${className}`}
      style={{ x, willChange: 'transform' }}
      aria-hidden="true"
    >
      {repeatedImages.map((src, index) => (
        <img
          key={`${src}-${index}`}
          src={src}
          alt=""
          className="h-[270px] w-[420px] shrink-0 rounded-2xl object-cover"
          loading="lazy"
        />
      ))}
    </motion.div>
  );
}

function AboutSection() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#0C0C0C] px-5 py-28 md:px-10 md:py-36"
      style={{ overflowX: 'clip' }}
    >
      {aboutDecorations.map((asset, index) => (
        <FadeIn
          key={asset.src}
          delay={index * 0.1}
          x={asset.x}
          y={asset.y}
          className={`pointer-events-none absolute z-0 opacity-80 ${asset.className}`}
        >
          <img src={asset.src} alt="" className="h-auto w-full" loading="lazy" />
        </FadeIn>
      ))}

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center gap-10">
        <FadeIn as="h2" className="hero-heading text-center text-[clamp(4.25rem,14vw,14rem)] font-black uppercase leading-none">
          About me
        </FadeIn>
        <AnimatedText text="I'm a 3d creator shaping cyber-alien worlds, kinetic visuals, and digital spaces that feel tactile, cinematic, and impossible to forget." />
        <FadeIn delay={0.12}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section
      id="price"
      className="relative z-10 rounded-t-[40px] bg-white px-5 py-24 text-[#0C0C0C] md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <FadeIn
          as="h2"
          className="mb-12 text-[clamp(4rem,14vw,13rem)] font-black uppercase leading-none text-[#0C0C0C] md:mb-16"
        >
          Services
        </FadeIn>

        <div className="divide-y divide-[#0C0C0C]/20 border-y border-[#0C0C0C]/20">
          {services.map((service, index) => (
            <FadeIn key={service} delay={index * 0.05} y={28}>
              <div className="group grid min-h-[104px] grid-cols-[70px_1fr_auto] items-center gap-4 py-6 text-[#0C0C0C] transition md:min-h-[132px] md:grid-cols-[110px_1fr_auto] md:py-8">
                <span className="text-lg font-black tabular-nums md:text-3xl">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="text-[clamp(2.1rem,6vw,6.8rem)] font-black uppercase leading-none">
                  {service}
                </h3>
                <span className="flex size-12 items-center justify-center rounded-full border border-[#0C0C0C]/25 transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:bg-[#0C0C0C] group-hover:text-white md:size-16">
                  <ArrowUpRight size={26} strokeWidth={2.2} aria-hidden="true" />
                </span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative z-20 -mt-10 bg-[#0C0C0C] px-5 pb-24 pt-28 md:-mt-14 md:px-10 md:pb-32 md:pt-36"
      style={{ overflowX: 'clip' }}
    >
      <div className="mx-auto max-w-7xl">
        <FadeIn className="mb-14 flex flex-col justify-between gap-8 md:mb-20 md:flex-row md:items-end">
          <h2 className="hero-heading text-[clamp(4rem,13vw,13rem)] font-black uppercase leading-none">
            Projects
          </h2>
          <p className="max-w-xl text-lg font-medium uppercase leading-tight text-[#D7E2EA]/80 md:text-2xl">
            sticky snapshots from a studio orbiting 3d, motion, and strange digital surfaces
          </p>
        </FadeIn>

        <div className="relative">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              index={index}
              total={projects.length}
              project={project}
              progress={scrollYProgress}
            />
          ))}
        </div>

        <FadeIn
          as="footer"
          id="contact"
          className="mt-8 flex flex-col items-start justify-between gap-8 border-t border-[#D7E2EA]/15 pt-12 md:mt-16 md:flex-row md:items-end"
        >
          <div>
            <span className="mb-4 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.24em] text-[#D7E2EA]/60">
              <Sparkles size={16} aria-hidden="true" />
              Hjlien Studio
            </span>
            <p className="max-w-3xl text-[clamp(2.3rem,7vw,7rem)] font-black uppercase leading-none text-[#D7E2EA]">
              Build the next artifact.
            </p>
          </div>
          <ContactButton href="mailto:hello@hjlien.studio" />
        </FadeIn>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  total,
  progress,
}: {
  project: (typeof projects)[number];
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const scale = useTransform(progress, [index / total, 1], [1, 1 - (total - index - 1) * 0.035]);

  return (
    <div className="relative h-[95vh]">
      <div className="sticky top-24 h-[85vh] md:top-32">
        <motion.article
          className="flex h-full min-h-[620px] flex-col overflow-hidden rounded-[32px] border border-[#D7E2EA]/15 bg-[#111111] p-4 shadow-[0_28px_100px_rgba(0,0,0,0.55)] sm:rounded-[44px] md:rounded-[60px] md:p-6"
          style={{ scale, y: index * 22, transformOrigin: 'top center' }}
        >
          <header className="flex shrink-0 flex-col justify-between gap-5 border-b border-[#D7E2EA]/12 px-1 pb-5 text-[#D7E2EA] sm:flex-row sm:items-start md:px-4 md:pb-7">
            <div className="flex items-start gap-4 md:gap-6">
              <span className="text-xl font-black tabular-nums text-[#D7E2EA]/45 md:text-3xl">
                {project.id}
              </span>
              <div>
                <h3 className="text-[clamp(2rem,5.8vw,6.5rem)] font-black uppercase leading-none">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm font-semibold uppercase tracking-[0.18em] text-[#D7E2EA]/55 md:text-base">
                  {project.type} / {project.year}
                </p>
              </div>
            </div>
            <LiveProjectButton />
          </header>

          <div className="mt-4 flex min-h-0 flex-1 gap-3 sm:mt-5 md:gap-5">
            <div className="flex w-[40%] min-w-0 flex-col gap-3 md:gap-5">
              <ProjectImage src={project.images[0]} alt={`${project.title} left top visual`} className="h-[38%]" />
              <ProjectImage src={project.images[1]} alt={`${project.title} left bottom visual`} className="flex-1" />
            </div>
            <div className="w-[60%] min-w-0">
              <ProjectImage src={project.images[2]} alt={`${project.title} main visual`} className="h-full" />
            </div>
          </div>
        </motion.article>
      </div>
    </div>
  );
}

function ProjectImage({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-[24px] bg-[#D7E2EA]/5 md:rounded-[40px] ${className}`}>
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover transition duration-700 hover:scale-105"
        loading="lazy"
      />
    </div>
  );
}

export default function App() {
  return (
    <main className="min-h-screen bg-[#0C0C0C] font-kanit" style={{ overflowX: 'clip' }}>
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
    </main>
  );
}
