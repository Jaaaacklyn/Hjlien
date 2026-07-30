import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const LEFT_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_39ca84eAE1ODL9hbR5VhoEj8tBf/hf_20260625_154433_532a85d3-dabf-4265-b8bd-19ac6af31842.mp4';

const RIGHT_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_39ca84eAE1ODL9hbR5VhoEj8tBf/hf_20260625_154401_a664f076-b971-4557-8728-40ef9ea4c49b.mp4';

const GALLERY_IMAGES = [
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260629_104530_521b2f85-c0f3-4d0e-9704-b578315b4cb9.png&w=1920&q=85',
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260629_103711_76ccdb8b-5043-4f47-9c54-4379713393ea.png&w=1920&q=85',
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260629_103728_394f6a1b-85e2-4386-a4f6-408472a0a5b7.png&w=1920&q=85',
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260629_103739_86743e0e-16a7-4bee-bf38-dd67985344dc.png&w=1920&q=85',
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260629_103748_b2215dc8-a3a7-470d-b19a-5b87fa7d0c37.png&w=1920&q=85',
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260629_103758_e919ce72-5c9d-4b87-9be6-d7647b34825c.png&w=1920&q=85',
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260629_103808_013583d0-3386-4547-9832-37c7d8edb3ac.png&w=1920&q=85',
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260629_103937_a0c49d0a-33eb-4ead-aea6-c1baf241acbc.png&w=1920&q=85',
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260629_103956_d18ed8fd-7b6f-4b86-91f9-20010fe38670.png&w=1920&q=85',
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260629_104034_ba5a9963-87ff-4008-a545-6bd686c088b5.png&w=1920&q=85',
];

const SYMBOLS = ['8', '$', '^^', '%', '/'];

type GalleryCell =
  | {
      type: 'image';
      src: string;
      imageIndex: number;
      row: number;
      col: number;
    }
  | {
      type: 'spacer';
      key: string;
      row: number;
      col: number;
    };

type Metrics = {
  vh: number;
  maxScroll: number;
  outroOffset: number;
};

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

function getColumns(width: number) {
  if (width < 640) {
    return 2;
  }

  if (width < 1024) {
    return 3;
  }

  return 4;
}

function buildLayout(images: string[], columns: number): GalleryCell[] {
  const patterns: Record<number, number[][]> = {
    2: [
      [0, -1],
      [-1, 0],
      [0, 0],
      [-1, 0],
      [0, -1],
    ],
    3: [
      [0, -1, 0],
      [-1, 0, -1],
      [0, 0, -1],
      [-1, 0, 0],
      [0, -1, 0],
    ],
    4: [
      [0, -1, 0, -1],
      [-1, 0, -1, 0],
      [0, -1, -1, 0],
      [-1, 0, 0, -1],
      [0, 0, -1, 0],
    ],
  };

  const cells: GalleryCell[] = [];
  const layoutPatterns = patterns[columns];
  let imageIndex = 0;
  let row = 0;

  while (imageIndex < images.length) {
    const pattern = layoutPatterns[row % layoutPatterns.length];

    for (let col = 0; col < columns; col += 1) {
      if (pattern[col] === 0 && imageIndex < images.length) {
        cells.push({
          type: 'image',
          src: images[imageIndex],
          imageIndex,
          row,
          col,
        });
        imageIndex += 1;
      } else {
        cells.push({
          type: 'spacer',
          key: `spacer-${row}-${col}`,
          row,
          col,
        });
      }
    }

    row += 1;
  }

  return cells;
}

function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;

    if (!cursor) {
      return undefined;
    }

    const handleMove = (event: globalThis.MouseEvent) => {
      cursor.style.left = `${event.clientX}px`;
      cursor.style.top = `${event.clientY}px`;
      cursor.style.opacity = '1';
    };

    window.addEventListener('mousemove', handleMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMove);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="pointer-events-none fixed left-0 top-0 z-50 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 opacity-0 mix-blend-exclusion lg:block"
      aria-hidden="true"
    >
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="22.5" stroke="white" strokeWidth="1.5" />
        <path d="M20 17H28L24 31L20 17Z" fill="white" />
      </svg>
    </div>
  );
}

function DualVideoPlayer() {
  const leftVideoRef = useRef<HTMLVideoElement>(null);
  const rightVideoRef = useRef<HTMLVideoElement>(null);
  const mouseXRef = useRef(0);
  const frameRef = useRef(0);
  const isMobileRef = useRef(false);
  const activeSideRef = useRef<'left' | 'right'>('left');

  useEffect(() => {
    const leftVideo = leftVideoRef.current;
    const rightVideo = rightVideoRef.current;

    if (!leftVideo || !rightVideo) {
      return undefined;
    }

    const setVideoOpacity = (side: 'left' | 'right') => {
      activeSideRef.current = side;
      leftVideo.style.opacity = side === 'left' ? '1' : '0';
      rightVideo.style.opacity = side === 'right' ? '1' : '0';
    };

    const pauseBoth = () => {
      leftVideo.pause();
      rightVideo.pause();
    };

    const updateMode = () => {
      isMobileRef.current = window.matchMedia('(pointer: coarse), (max-width: 767px)').matches;
      mouseXRef.current = window.innerWidth / 2;

      if (isMobileRef.current) {
        setVideoOpacity('left');
        leftVideo.currentTime = 0;
        rightVideo.currentTime = 0;
        void leftVideo.play().catch(() => undefined);
      } else {
        pauseBoth();
        setVideoOpacity('left');
      }
    };

    const scrubVideo = () => {
      if (!isMobileRef.current) {
        const width = window.innerWidth;
        const center = width / 2;
        const deadZone = Math.max(30, width * 0.05);
        const leftEnd = center - deadZone / 2;
        const rightStart = center + deadZone / 2;
        const x = mouseXRef.current;

        if (x < leftEnd) {
          const progress = clamp01(x / leftEnd);
          setVideoOpacity('left');
          setCurrentTime(leftVideo, progress);
        } else if (x > rightStart) {
          const progress = clamp01((x - rightStart) / (width - rightStart));
          setVideoOpacity('right');
          setCurrentTime(rightVideo, progress);
        }
      }

      frameRef.current = requestAnimationFrame(scrubVideo);
    };

    const handleMove = (event: globalThis.MouseEvent) => {
      mouseXRef.current = event.clientX;
    };

    const playRight = () => {
      if (!isMobileRef.current) {
        return;
      }

      leftVideo.pause();
      rightVideo.currentTime = 0;
      setVideoOpacity('right');
      void rightVideo.play().catch(() => undefined);
    };

    const playLeft = () => {
      if (!isMobileRef.current) {
        return;
      }

      rightVideo.pause();
      leftVideo.currentTime = 0;
      setVideoOpacity('left');
      void leftVideo.play().catch(() => undefined);
    };

    const setInitialFrame = () => {
      if (!isMobileRef.current && leftVideo.readyState > 0 && rightVideo.readyState > 0) {
        setCurrentTime(leftVideo, 0.35);
        setCurrentTime(rightVideo, 0.65);
      }
    };

    updateMode();
    setInitialFrame();
    frameRef.current = requestAnimationFrame(scrubVideo);

    window.addEventListener('resize', updateMode);
    window.addEventListener('mousemove', handleMove, { passive: true });
    leftVideo.addEventListener('ended', playRight);
    rightVideo.addEventListener('ended', playLeft);
    leftVideo.addEventListener('loadedmetadata', setInitialFrame);
    rightVideo.addEventListener('loadedmetadata', setInitialFrame);

    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener('resize', updateMode);
      window.removeEventListener('mousemove', handleMove);
      leftVideo.removeEventListener('ended', playRight);
      rightVideo.removeEventListener('ended', playLeft);
      leftVideo.removeEventListener('loadedmetadata', setInitialFrame);
      rightVideo.removeEventListener('loadedmetadata', setInitialFrame);
    };
  }, []);

  return (
    <section id="main-canvas" className="fixed inset-0 z-0 overflow-hidden bg-black">
      <video
        ref={leftVideoRef}
        className="absolute inset-0 h-full w-full object-cover opacity-100 transition-opacity duration-300"
        src={LEFT_VIDEO}
        muted
        playsInline
        preload="auto"
      />
      <video
        ref={rightVideoRef}
        className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-300"
        src={RIGHT_VIDEO}
        muted
        playsInline
        preload="auto"
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0,rgba(0,0,0,0.08)_38%,rgba(0,0,0,0.24)_100%)]" />
    </section>
  );
}

function setCurrentTime(video: HTMLVideoElement, progress: number) {
  const duration = video.duration;

  if (!Number.isFinite(duration) || duration <= 0 || video.seeking || video.readyState < 1) {
    return;
  }

  const targetTime = clamp01(progress) * Math.max(0, duration - 0.05);

  if (Math.abs(video.currentTime - targetTime) > 0.025) {
    video.currentTime = targetTime;
  }
}

function Wordmark() {
  return (
    <svg width="164" height="48" viewBox="0 0 164 48" fill="none" aria-label="prmpt">
      <text
        x="0"
        y="34"
        fill="white"
        fontFamily="Inter Tight, sans-serif"
        fontSize="42"
        fontWeight="500"
        letterSpacing="0"
      >
        prmpt
      </text>
      <circle cx="144" cy="16" r="12" stroke="white" strokeWidth="1.5" />
      <text
        x="140"
        y="20"
        fill="white"
        fontFamily="Inter Tight, sans-serif"
        fontSize="11"
        fontWeight="500"
        letterSpacing="0"
      >
        R
      </text>
    </svg>
  );
}

function HamburgerIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M7 15H33" stroke="white" strokeWidth="1.6" strokeLinecap="square" />
      <path d="M7 25H33" stroke="white" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}

function ProductBadge({ symbol }: { symbol: string }) {
  return (
    <div className="grid size-5 place-items-center rounded-full border border-white text-[9px] leading-none md:size-[30px] md:text-xs">
      {symbol}
    </div>
  );
}

function FixedInterface({
  symbol,
  outroInfoRef,
  outroBuyRef,
  outroFooterRef,
}: {
  symbol: string;
  outroInfoRef: React.RefObject<HTMLDivElement | null>;
  outroBuyRef: React.RefObject<HTMLButtonElement | null>;
  outroFooterRef: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <div className="pointer-events-none fixed inset-0 z-40 text-white mix-blend-exclusion">
      <div data-ui-reveal="logo" data-delay="0" className="absolute left-4 top-4 md:left-8 md:top-7">
        <Wordmark />
      </div>

      <p
        data-ui-reveal="caption"
        data-delay="0.3"
        className="absolute left-4 top-[82px] max-w-[270px] text-[11px] uppercase leading-[1.05] md:left-8 md:top-[98px] md:max-w-[310px] md:text-[13px]"
      >
        Move outside the center dead zone to scrub left or right archive video. Hold center to suspend
        the frame.
      </p>

      <nav
        data-ui-reveal="nav"
        data-delay="0.15"
        className="absolute right-4 top-4 flex items-center gap-4 text-xs uppercase md:right-8 md:top-7 md:gap-6 md:text-sm"
        aria-label="Primary navigation"
      >
        <span>ABOUT</span>
        <HamburgerIcon />
        <span>[ CART ]</span>
      </nav>

      <div
        id="outro-info"
        ref={outroInfoRef}
        className="absolute bottom-8 right-4 flex origin-right-bottom items-end gap-3 text-right md:bottom-10 md:right-8 md:gap-4"
      >
        <ProductBadge symbol={symbol} />
        <div className="space-y-1 md:space-y-2">
          <p className="whitespace-pre-line text-[11px] uppercase leading-[0.95] md:text-[13px]">
            ARCHIVE COLLECTION{'\n'}"PROMPT"
          </p>
          <p className="text-[clamp(3.25rem,10vw,8.6rem)] leading-[0.78]">$97,33</p>
        </div>
      </div>

      <button
        id="outro-buy"
        ref={outroBuyRef}
        type="button"
        className="absolute bottom-5 right-4 flex h-[88px] w-[188px] origin-right-bottom scale-0 items-center justify-center rounded-[1335px] bg-white text-[64px] leading-none text-black md:bottom-8 md:right-8 md:h-[142px] md:w-[330px] md:text-[118px]"
      >
        view
      </button>

      <div
        id="outro-footer"
        ref={outroFooterRef}
        className="absolute bottom-5 left-4 flex w-[calc(100%-2rem)] justify-between text-[11px] uppercase opacity-0 md:bottom-8 md:left-8 md:w-[420px] md:text-[13px]"
      >
        <span>PRMPT (R) 2026</span>
        <span>PRIVACY POLICY</span>
      </div>
    </div>
  );
}

function BlackPanel({
  cells,
  columns,
  panelRef,
  contentRef,
  cardRefs,
}: {
  cells: GalleryCell[];
  columns: number;
  panelRef: React.RefObject<HTMLDivElement | null>;
  contentRef: React.RefObject<HTMLDivElement | null>;
  cardRefs: React.MutableRefObject<HTMLDivElement[]>;
}) {
  const setCardRef = useCallback(
    (node: HTMLDivElement | null, index: number) => {
      if (node) {
        cardRefs.current[index] = node;
      }
    },
    [cardRefs],
  );

  return (
    <section
      ref={panelRef}
      className="fixed inset-0 z-10 overflow-hidden bg-black"
      style={{ transform: 'translate3d(0, 100vh, 0)', willChange: 'transform' }}
      aria-label="prmpt fashion archive gallery"
    >
      <div ref={contentRef} className="px-[clamp(14px,2vw,32px)] py-[clamp(86px,12vh,150px)]">
        <div
          className="grid gap-x-[clamp(10px,1.4vw,24px)] gap-y-[clamp(14px,2vw,34px)]"
          style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
        >
          {cells.map((cell) => {
            if (cell.type === 'spacer') {
              return <div key={cell.key} className="aspect-[2/3]" aria-hidden="true" />;
            }

            const origin = cell.col < columns / 2 ? 'right bottom' : 'left bottom';

            return (
              <div
                key={`${cell.src}-${cell.row}-${cell.col}`}
                ref={(node) => setCardRef(node, cell.imageIndex)}
                className="bp-card aspect-[2/3] overflow-hidden bg-zinc-950"
                style={{ transformOrigin: origin }}
              >
                <img
                  src={cell.src}
                  alt={`prmpt archive look ${cell.imageIndex + 1}`}
                  className="h-full w-full object-cover"
                  loading={cell.imageIndex < 4 ? 'eager' : 'lazy'}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function useRandomScrollSymbol() {
  const [symbol, setSymbol] = useState(SYMBOLS[0]);

  useEffect(() => {
    let lastSwitch = 0;
    let index = 0;

    const handleScroll = () => {
      const now = performance.now();

      if (now - lastSwitch < 80) {
        return;
      }

      lastSwitch = now;
      index = (index + 1 + Math.floor(Math.random() * (SYMBOLS.length - 1))) % SYMBOLS.length;
      setSymbol(SYMBOLS[index]);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return symbol;
}

function App() {
  const rootRef = useRef<HTMLElement>(null);
  const scrollSpacerRef = useRef<HTMLDivElement>(null);
  const blackPanelRef = useRef<HTMLDivElement>(null);
  const galleryContentRef = useRef<HTMLDivElement>(null);
  const outroOverlayRef = useRef<HTMLDivElement>(null);
  const outroInfoRef = useRef<HTMLDivElement>(null);
  const outroBuyRef = useRef<HTMLButtonElement>(null);
  const outroFooterRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<HTMLDivElement[]>([]);
  const [columns, setColumns] = useState(() => (typeof window === 'undefined' ? 4 : getColumns(window.innerWidth)));
  const [metrics, setMetrics] = useState<Metrics>({
    vh: typeof window === 'undefined' ? 900 : window.innerHeight,
    maxScroll: 0,
    outroOffset: typeof window !== 'undefined' && window.innerWidth < 768 ? 132 : 166,
  });
  const symbol = useRandomScrollSymbol();
  const cells = useMemo(() => buildLayout(GALLERY_IMAGES, columns), [columns]);

  useLayoutEffect(() => {
    const updateColumns = () => {
      setColumns(getColumns(window.innerWidth));
    };

    updateColumns();
    window.addEventListener('resize', updateColumns);

    return () => {
      window.removeEventListener('resize', updateColumns);
    };
  }, []);

  useLayoutEffect(() => {
    let frame = 0;
    const content = galleryContentRef.current;
    const spacer = scrollSpacerRef.current;

    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const vh = window.innerHeight;
        const maxScroll = Math.max(0, (content?.scrollHeight ?? vh) - vh);
        const outroOffset = window.innerWidth < 768 ? 132 : 166;
        const totalHeight = vh + maxScroll + 2 * vh;

        if (spacer) {
          gsap.set(spacer, { height: totalHeight });
        }

        setMetrics((previous) => {
          if (
            previous.vh === vh &&
            previous.maxScroll === maxScroll &&
            previous.outroOffset === outroOffset
          ) {
            return previous;
          }

          return { vh, maxScroll, outroOffset };
        });

        ScrollTrigger.refresh();
      });
    };

    measure();
    window.addEventListener('resize', measure);

    const observer = content ? new ResizeObserver(measure) : null;

    if (content) {
      observer?.observe(content);
    }

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', measure);
      observer?.disconnect();
    };
  }, [cells.length, columns]);

  useGSAP(
    () => {
      const elements = rootRef.current?.querySelectorAll<HTMLElement>('[data-ui-reveal]');

      elements?.forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: -14 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.85,
            delay: Number(element.dataset.delay ?? 0),
            ease: 'power3.out',
          },
        );
      });
    },
    { scope: rootRef },
  );

  useGSAP(
    () => {
      const spacer = scrollSpacerRef.current;
      const blackPanel = blackPanelRef.current;
      const galleryContent = galleryContentRef.current;
      const outroOverlay = outroOverlayRef.current;
      const outroInfo = outroInfoRef.current;
      const outroBuy = outroBuyRef.current;
      const outroFooter = outroFooterRef.current;

      if (!spacer || !blackPanel || !galleryContent || !outroOverlay || !outroInfo || !outroBuy || !outroFooter) {
        return undefined;
      }

      gsap.set(blackPanel, { y: metrics.vh });
      gsap.set(galleryContent, { y: 0 });
      gsap.set(outroOverlay, { autoAlpha: 0 });
      gsap.set(outroInfo, { y: 0 });
      gsap.set(outroBuy, { scale: 0 });
      gsap.set(outroFooter, { autoAlpha: 0 });

      const panelTrigger = ScrollTrigger.create({
        trigger: spacer,
        start: 'top top',
        end: `+=${metrics.vh}`,
        scrub: true,
        onUpdate: (self) => {
          gsap.set(blackPanel, { y: (1 - self.progress) * metrics.vh });
        },
      });

      const galleryTrigger = ScrollTrigger.create({
        trigger: spacer,
        start: `top+=${metrics.vh} top`,
        end: `+=${Math.max(metrics.maxScroll, 1)}`,
        scrub: true,
        onUpdate: (self) => {
          gsap.set(galleryContent, { y: -metrics.maxScroll * self.progress });
        },
      });

      const outroTrigger = ScrollTrigger.create({
        trigger: spacer,
        start: `top+=${metrics.vh + metrics.maxScroll} top`,
        end: `+=${metrics.vh}`,
        scrub: true,
        onUpdate: (self) => {
          const progress = self.progress;

          gsap.set(outroOverlay, { autoAlpha: progress });
          gsap.set(outroInfo, { y: -metrics.outroOffset * progress });
          gsap.set(outroBuy, { scale: progress });
          gsap.set(outroFooter, { autoAlpha: progress });
        },
      });

      ScrollTrigger.refresh();

      return () => {
        panelTrigger.kill();
        galleryTrigger.kill();
        outroTrigger.kill();
      };
    },
    {
      scope: rootRef,
      dependencies: [metrics.vh, metrics.maxScroll, metrics.outroOffset, columns],
      revertOnUpdate: true,
    },
  );

  useEffect(() => {
    let frame = 0;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateCardScales = () => {
      const vh = window.innerHeight;

      cardRefs.current.forEach((card) => {
        if (!card) {
          return;
        }

        if (prefersReducedMotion.matches) {
          card.style.transform = 'scale(1)';
          return;
        }

        const rect = card.getBoundingClientRect();
        const offscreen = rect.bottom <= 0 || rect.top >= vh;
        const enterScale = clamp01((vh - rect.top) / (vh * 0.6));
        const exitScale = clamp01(rect.bottom / (vh * 0.4));
        const scale = offscreen ? 0 : Math.min(enterScale, exitScale);

        card.style.transform = `scale(${scale.toFixed(4)})`;
      });

      frame = requestAnimationFrame(updateCardScales);
    };

    frame = requestAnimationFrame(updateCardScales);

    return () => {
      cancelAnimationFrame(frame);
    };
  }, [cells]);

  const spacerHeight = metrics.vh + metrics.maxScroll + 2 * metrics.vh;

  return (
    <motion.main
      ref={rootRef}
      className="relative min-h-screen overflow-x-clip bg-black font-['Inter_Tight',sans-serif] text-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <CustomCursor />
      <DualVideoPlayer />
      <BlackPanel
        cells={cells}
        columns={columns}
        panelRef={blackPanelRef}
        contentRef={galleryContentRef}
        cardRefs={cardRefs}
      />

      <div id="outro-overlay" ref={outroOverlayRef} className="pointer-events-none fixed inset-0 z-30 bg-white opacity-0" />

      <FixedInterface
        symbol={symbol}
        outroInfoRef={outroInfoRef}
        outroBuyRef={outroBuyRef}
        outroFooterRef={outroFooterRef}
      />

      <div
        id="scroll-spacer"
        ref={scrollSpacerRef}
        className="relative z-0 w-full"
        style={{ height: spacerHeight }}
        aria-hidden="true"
      />
    </motion.main>
  );
}

export default App;
