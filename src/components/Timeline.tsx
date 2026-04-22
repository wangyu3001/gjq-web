import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { eras } from '../data/timeline';

gsap.registerPlugin(ScrollTrigger);

export default function Timeline() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const eraRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[][]>([]);

  useEffect(() => {
    const triggers: ScrollTrigger[] = [];

    eraRefs.current.forEach((eraEl) => {
      if (!eraEl) return;

      // Portrait parallax
      const portrait = eraEl.querySelector('.era-portrait') as HTMLElement;
      if (portrait) {
        const st = ScrollTrigger.create({
          trigger: eraEl,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            const yOffset = (self.progress - 0.5) * 40;
            gsap.set(portrait, { y: yOffset });
          },
        });
        triggers.push(st);
      }

      // Era header animation
      const header = eraEl.querySelector('.era-header') as HTMLElement;
      if (header) {
        gsap.fromTo(
          header,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: header,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // Cards stagger animation
      const cards = eraEl.querySelectorAll('.film-card');
      cards.forEach((card, cardIndex) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: cardIndex * 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      // Timeline dot pulse
      const dot = eraEl.querySelector('.timeline-dot') as HTMLElement;
      if (dot) {
        gsap.fromTo(
          dot,
          { scale: 0 },
          {
            scale: 1,
            duration: 0.5,
            ease: 'back.out(2)',
            scrollTrigger: {
              trigger: dot,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    });

    return () => {
      triggers.forEach((st) => st.kill());
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section
      id="timeline-section"
      ref={sectionRef}
      style={{
        position: 'relative',
        zIndex: 1,
        paddingTop: '80px',
        paddingBottom: '120px',
      }}
    >
      {/* Section title */}
      <div
        style={{
          textAlign: 'center',
          marginBottom: '80px',
          padding: '0 2rem',
        }}
      >
        <h2
          className="font-serif-cn"
          style={{
            fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
            fontWeight: 700,
            color: '#1A1718',
            letterSpacing: '0.1em',
            marginBottom: '0.75rem',
          }}
        >
          创作长轴
        </h2>
        <p
          className="font-display"
          style={{
            fontSize: '0.75rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: 'rgba(26, 23, 24, 0.5)',
          }}
        >
          CREATIVE TIMELINE
        </p>
      </div>

      {/* Timeline container */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 5vw' }}>
        {eras.map((era, eraIndex) => (
          <div
            key={era.id}
            ref={(el) => { eraRefs.current[eraIndex] = el; }}
            className="era-section"
            style={{
              marginBottom: eraIndex < eras.length - 1 ? '120px' : '0',
              position: 'relative',
            }}
          >
            {/* Era Header */}
            <div
              className="era-header"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                marginBottom: '48px',
                opacity: 0,
              }}
            >
              <span
                className="font-display"
                style={{
                  fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                  color: '#A8423F',
                  fontWeight: 400,
                  lineHeight: 1,
                }}
              >
                {era.yearRange.split(' ')[0]}
              </span>
              <div
                style={{
                  height: '1px',
                  flex: 1,
                  background: 'linear-gradient(to right, #1A1718, transparent)',
                  opacity: 0.3,
                }}
              />
              <span
                className="font-serif-cn"
                style={{
                  fontSize: 'clamp(1.25rem, 2vw, 1.75rem)',
                  fontWeight: 700,
                  color: '#1A1718',
                  letterSpacing: '0.1em',
                }}
              >
                {era.title}
              </span>
              <span
                className="font-display"
                style={{
                  fontSize: '0.7rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'rgba(26, 23, 24, 0.5)',
                  fontWeight: 400,
                }}
              >
                {era.subtitle}
              </span>
            </div>

            {/* Era Content: Two column layout */}
            <div
              style={{
                display: 'flex',
                gap: '0',
                position: 'relative',
              }}
            >
              {/* Left: Portrait */}
              <div
                style={{
                  width: '40%',
                  flexShrink: 0,
                  position: 'relative',
                }}
              >
                <div
                  className="era-portrait"
                  style={{
                    position: 'sticky',
                    top: '120px',
                  }}
                >
                  <div
                    style={{
                      position: 'relative',
                      borderRadius: '2px',
                      overflow: 'hidden',
                    }}
                  >
                    <img
                      src={era.portrait}
                      alt={`宫崎骏 - ${era.title}`}
                      style={{
                        width: '100%',
                        height: 'auto',
                        display: 'block',
                        filter: 'sepia(8%) contrast(102%)',
                      }}
                      loading="lazy"
                    />
                    {/* Era label overlay */}
                    <div
                      style={{
                        position: 'absolute',
                        bottom: '16px',
                        left: '16px',
                        right: '16px',
                      }}
                    >
                      <span
                        className="font-sans-cn"
                        style={{
                          fontSize: '0.7rem',
                          color: 'rgba(255,255,255,0.85)',
                          letterSpacing: '0.15em',
                          fontWeight: 300,
                          display: 'block',
                          marginBottom: '4px',
                        }}
                      >
                        {era.yearRange}
                      </span>
                      <span
                        className="font-serif-cn"
                        style={{
                          fontSize: '0.9rem',
                          color: '#fff',
                          fontWeight: 700,
                          letterSpacing: '0.1em',
                        }}
                      >
                        {era.eraLabel}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Center: Timeline spine */}
              <div
                style={{
                  width: '5%',
                  minWidth: '40px',
                  flexShrink: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  position: 'relative',
                }}
              >
                {/* Vertical line */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    bottom: 0,
                    width: '1px',
                    backgroundColor: '#1A1718',
                    opacity: 0.25,
                  }}
                />
                {/* Active dot */}
                <div
                  className="timeline-dot"
                  style={{
                    width: '10px',
                    height: '10px',
                    borderRadius: '50%',
                    backgroundColor: '#A8423F',
                    position: 'sticky',
                    top: '160px',
                    zIndex: 2,
                    boxShadow: '0 0 0 4px rgba(168, 66, 63, 0.15)',
                    transform: 'scale(0)',
                  }}
                />
              </div>

              {/* Right: Film cards */}
              <div
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '24px',
                  paddingBottom: '40px',
                }}
              >
                {era.films.map((film, filmIndex) => (
                  <div
                    key={`${era.id}-${filmIndex}`}
                    ref={(el) => {
                      if (!cardRefs.current[eraIndex]) cardRefs.current[eraIndex] = [];
                      cardRefs.current[eraIndex][filmIndex] = el;
                    }}
                    className="film-card liquid-glass"
                    onMouseMove={handleCardMouseMove}
                    style={{
                      borderRadius: '4px',
                      padding: '28px 32px',
                      opacity: 0,
                      cursor: 'default',
                      transition: 'transform 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    {/* Film image if exists */}
                    {film.image && (
                      <div
                        style={{
                          marginBottom: '16px',
                          borderRadius: '2px',
                          overflow: 'hidden',
                        }}
                      >
                        <img
                          src={film.image}
                          alt={film.title}
                          style={{
                            width: '100%',
                            height: '180px',
                            objectFit: 'cover',
                            display: 'block',
                            filter: 'sepia(10%) saturate(90%)',
                          }}
                          loading="lazy"
                        />
                      </div>
                    )}

                    {/* Year and role */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        marginBottom: '10px',
                      }}
                    >
                      <span
                        className="font-display"
                        style={{
                          fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',
                          color: '#A8423F',
                          fontWeight: 400,
                          lineHeight: 1,
                        }}
                      >
                        {film.year}
                      </span>
                      <span
                        style={{
                          width: '4px',
                          height: '4px',
                          borderRadius: '50%',
                          backgroundColor: 'rgba(26, 23, 24, 0.3)',
                        }}
                      />
                      <span
                        className="font-sans-cn"
                        style={{
                          fontSize: '0.75rem',
                          color: 'rgba(26, 23, 24, 0.55)',
                          letterSpacing: '0.1em',
                          fontWeight: 300,
                        }}
                      >
                        {film.role}
                      </span>
                    </div>

                    {/* Title */}
                    <h3
                      className="font-serif-cn"
                      style={{
                        fontSize: 'clamp(1.1rem, 1.8vw, 1.35rem)',
                        fontWeight: 700,
                        color: '#1A1718',
                        marginBottom: '10px',
                        letterSpacing: '0.05em',
                      }}
                    >
                      {film.title}
                    </h3>

                    {/* Description */}
                    <p
                      className="font-serif-cn"
                      style={{
                        fontSize: '0.9rem',
                        lineHeight: 1.8,
                        color: 'rgba(26, 23, 24, 0.7)',
                        fontWeight: 400,
                      }}
                    >
                      {film.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
