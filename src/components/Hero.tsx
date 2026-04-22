import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const stampRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 });

    tl.fromTo(
      labelRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
    )
      .fromTo(
        titleRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' },
        '-=0.6'
      )
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
        '-=0.6'
      )
      .fromTo(
        stampRef.current,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out' },
        '-=0.4'
      )
      .fromTo(
        arrowRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.6 },
        '-=0.2'
      );

    // Arrow bounce animation
    gsap.to(arrowRef.current, {
      y: 8,
      repeat: -1,
      yoyo: true,
      duration: 1.2,
      ease: 'power1.inOut',
    });

    return () => {
      tl.kill();
    };
  }, []);

  const scrollToTimeline = () => {
    const el = document.getElementById('timeline-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        zIndex: 1,
        padding: '2rem',
      }}
    >
      {/* Top label */}
      <div
        ref={labelRef}
        className="font-display"
        style={{
          fontSize: 'clamp(0.6rem, 1vw, 0.75rem)',
          letterSpacing: '0.4em',
          textTransform: 'uppercase',
          color: '#1A1718',
          opacity: 0.7,
          marginBottom: '2rem',
          textAlign: 'center',
        }}
      >
        STUDIO GHIBLI CHRONICLES
      </div>

      {/* Main title */}
      <h1
        ref={titleRef}
        className="font-serif-cn"
        style={{
          fontSize: 'clamp(2.5rem, 6vw, 5rem)',
          fontWeight: 700,
          color: '#1A1718',
          textAlign: 'center',
          lineHeight: 1.2,
          marginBottom: '1.5rem',
          letterSpacing: '0.08em',
        }}
      >
        宫崎骏的动画纪元
      </h1>

      {/* Subtitle */}
      <p
        ref={subtitleRef}
        className="font-serif-cn"
        style={{
          fontSize: 'clamp(0.9rem, 1.5vw, 1.15rem)',
          fontWeight: 400,
          color: 'rgba(26, 23, 24, 0.7)',
          textAlign: 'center',
          lineHeight: 1.8,
          maxWidth: '500px',
          letterSpacing: '0.05em',
        }}
      >
        "用铅笔描绘飞行，以 celluloid 定格永恒。"
      </p>

      {/* Stamp */}
      <div
        ref={stampRef}
        style={{
          marginTop: '3rem',
          width: '64px',
          height: '64px',
          backgroundColor: '#A8423F',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '2px',
          position: 'relative',
        }}
      >
        <span
          className="font-serif-cn"
          style={{
            color: '#fff',
            fontSize: '0.85rem',
            fontWeight: 700,
            writingMode: 'vertical-rl',
            letterSpacing: '0.15em',
          }}
        >
          吉卜力
        </span>
      </div>

      {/* Scroll arrow */}
      <div
        ref={arrowRef}
        onClick={scrollToTimeline}
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          cursor: 'pointer',
          opacity: 0.5,
        }}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#1A1718"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>
    </section>
  );
}
