export default function Mark({ className = "mark" }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="7" fill="currentColor"/>
      <rect x="7" y="6" width="18" height="14" rx="1.5" fill="none" stroke="#f6f1e8" strokeWidth="1.7"/>
      <path d="M8 17.5 13 12l4 3.2 3.2-2.4L24 17.5" fill="none" stroke="#e26a3d" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round"/>
      <path d="M11 24.2h10" stroke="#f6f1e8" strokeWidth="1.7" strokeLinecap="round"/>
    </svg>
  );
}
