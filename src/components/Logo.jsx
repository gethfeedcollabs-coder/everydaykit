// The EverydayKit logo: a lime square with a simple "toolbox" mark, plus the name.
export default function Logo() {
  return (
    <span className="logo">
      <svg className="logo__mark" viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
        <rect width="32" height="32" rx="9" fill="#f76707" />
        <rect x="8" y="12" width="16" height="11" rx="2.5" fill="none" stroke="#1a1510" strokeWidth="2.4" />
        <path d="M12.5 12V10a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2" fill="none" stroke="#1a1510" strokeWidth="2.4" />
        <path d="M8 17h16" stroke="#1a1510" strokeWidth="2.4" />
      </svg>
      <span className="logo__text">
        Everyday<span>Kit</span>
      </span>
    </span>
  );
}
