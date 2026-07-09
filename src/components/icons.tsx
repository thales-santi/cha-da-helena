export function FlameIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2c1 3-3 4-3 8a3 3 0 0 0 6 0c0-1.2-.6-2-1-2.6.9.4 3 2 3 5.1a5 5 0 0 1-10 0C7 8 12 6.5 12 2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function CornIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M12 2c3.5 0 6 3 6 8s-2.5 12-6 12-6-7-6-12 2.5-8 6-8Z" fill="currentColor" opacity="0.25" />
      <path
        d="M9 6.5c1 .6 2 .6 3 0m-3 3.5c1 .6 2 .6 3 0m-3 3.5c1 .6 2 .6 3 0m-3 3.5c.7.4 1.4.5 2.1.3"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path d="M11.5 2.5c-1 1.4-1 2.6.5 3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function BowIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 12c-2-2.5-5-4-7.5-2.6C2 10.9 2 14.8 4.5 15.8 7 16.8 10 15 12 12Z"
        fill="currentColor"
        opacity="0.9"
      />
      <path
        d="M12 12c2-2.5 5-4 7.5-2.6 2.5 1.5 2.5 5.4 0 6.4-2.5 1-5.5-.8-7.5-3.8Z"
        fill="currentColor"
        opacity="0.9"
      />
      <circle cx="12" cy="12" r="1.6" fill="currentColor" />
    </svg>
  );
}

export function DiaperIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 8h16c0 6-2.5 10.5-8 10.5S4 14 4 8Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M4 8c0-2.2 1.8-3 3.4-3M20 8c0-2.2-1.8-3-3.4-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="9.5" cy="12" r="0.9" fill="currentColor" />
      <circle cx="14.5" cy="12" r="0.9" fill="currentColor" />
    </svg>
  );
}

export function SmileIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 13.5c1 1.3 2.3 2 4 2s3-.7 4-2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="9" cy="9.5" r="1" fill="currentColor" />
      <circle cx="15" cy="9.5" r="1" fill="currentColor" />
    </svg>
  );
}

export function GiftBoxIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="10" width="16" height="9" rx="1.2" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M3.5 7.5h17v3h-17z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M12 7.5v11.5" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M12 7.5c0-2.2-1.6-3.8-3.2-3.5-1.4.3-1.6 2-.4 2.8.9.6 2.3.7 3.6.7Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M12 7.5c0-2.2 1.6-3.8 3.2-3.5 1.4.3 1.6 2 .4 2.8-.9.6-2.3.7-3.6.7Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PixIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="m12 3 3.2 3.2c.7.7.7 1.9 0 2.6L12 12l3.2 3.2c.7.7.7 1.9 0 2.6L12 21l-3.2-3.2c-.7-.7-.7-1.9 0-2.6L12 12 8.8 8.8c-.7-.7-.7-1.9 0-2.6L12 3Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}
