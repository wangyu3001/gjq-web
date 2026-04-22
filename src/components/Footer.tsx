export default function Footer() {
  return (
    <footer
      style={{
        position: 'relative',
        zIndex: 1,
        padding: '60px 2rem',
        textAlign: 'center',
        borderTop: '1px solid rgba(26, 23, 24, 0.1)',
      }}
    >
      <div
        style={{
          width: '64px',
          height: '64px',
          backgroundColor: '#A8423F',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '2px',
          margin: '0 auto 24px',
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
      <p
        className="font-sans-cn"
        style={{
          fontSize: '0.75rem',
          color: 'rgba(26, 23, 24, 0.4)',
          letterSpacing: '0.15em',
          fontWeight: 300,
          lineHeight: 1.8,
        }}
      >
        致敬动画大师宫崎骏与他的吉卜力工作室
        <br />
        HAYAO MIYAZAKI & STUDIO GHIBLI TRIBUTE
      </p>
    </footer>
  );
}
