// Brand marks drawn as inline SVG so they stay crisp and need no extra requests.

export function GitHubIcon({ size = 18, className = "", ...props }) {
  return <svg className={`brand-icon brand-github ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
    <path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.62-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3"/>
  </svg>;
}

export function LinkedInIcon({ size = 18, className = "", ...props }) {
  return <svg className={`brand-icon brand-linkedin ${className}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
    <rect width="24" height="24" rx="3.5" fill="#0A66C2"/>
    <g fill="#fff">
      <circle cx="5.34" cy="5.37" r="2.06"/>
      <rect x="3.56" y="9" width="3.56" height="11.45"/>
      <path d="M20.45 20.45H16.9v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28z"/>
    </g>
  </svg>;
}

export function MailIcon({ size = 18, className = "", ...props }) {
  return <svg className={`brand-icon brand-mail ${className}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
    <rect x="1.5" y="4" width="21" height="16" rx="3" fill="currentColor"/>
    <path d="m3.5 7 8.5 6 8.5-6" fill="none" stroke="#120b1f" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>;
}
