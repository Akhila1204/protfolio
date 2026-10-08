export default function Logo() {
  return (
    <span className="logo">
      <span className="logo-badge" aria-hidden="true">
        <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="logo-border" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff8a3d" />
              <stop offset="100%" stopColor="#ff6a00" stopOpacity="0.4" />
            </linearGradient>
            <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff8a3d" />
              <stop offset="100%" stopColor="#ff6a00" />
            </linearGradient>
          </defs>
          <rect x="1" y="1" width="32" height="32" rx="9" fill="#14181f" stroke="url(#logo-border)" strokeWidth="1.5" />
          <circle cx="17" cy="17" r="9" fill="#ff6a00" fillOpacity="0.12" />
          <path d="M10 24L17 9L24 24" stroke="url(#logo-grad)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M13.5 19H20.5" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="17" cy="9" r="1.5" fill="#ff8a3d" />
        </svg>
      </span>
      <span className="logo-text">
        Akhila<b>.</b>
      </span>
    </span>
  );
}
