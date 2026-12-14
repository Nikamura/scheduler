export const LogoTextComponent = () => (
  <span
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      fontSize: 18,
      fontWeight: 700,
      letterSpacing: '-0.04em',
    }}
  >
    <img
      width="42"
      height="42"
      style={{ borderRadius: 12 }}
      src="/favicon.png"
      alt=""
    />
    Karolis dev Scheduler
  </span>
);
