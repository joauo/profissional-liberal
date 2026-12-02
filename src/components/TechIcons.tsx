import type { ReactElement } from 'react';

export function TechLogo({ id }: { id: string }): ReactElement {
  switch (id) {
    case 'javascript':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8" aria-hidden="true">
          <rect x="2" y="2" width="32" height="32" rx="2" fill="#D5B85A" />
          <text
            x="29"
            y="29"
            textAnchor="end"
            fill="#171717"
            fontSize="15"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            JS
          </text>
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8" aria-hidden="true">
          <rect x="2" y="2" width="32" height="32" rx="2" fill="#1E1E1E" />
          <text
            x="29"
            y="29"
            textAnchor="end"
            fill="#FAF8F4"
            fontSize="15"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            TS
          </text>
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8 text-[#1E1E1E]" fill="none" aria-hidden="true">
          <circle cx="18" cy="18" r="2.6" fill="currentColor" />
          <ellipse cx="18" cy="18" rx="14" ry="5.5" stroke="currentColor" strokeWidth="1.5" />
          <ellipse
            cx="18"
            cy="18"
            rx="14"
            ry="5.5"
            stroke="currentColor"
            strokeWidth="1.5"
            transform="rotate(60 18 18)"
          />
          <ellipse
            cx="18"
            cy="18"
            rx="14"
            ry="5.5"
            stroke="currentColor"
            strokeWidth="1.5"
            transform="rotate(120 18 18)"
          />
        </svg>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8 text-[#171717]" fill="none" aria-hidden="true">
          <path
            d="M8 27V9L27.5 29.5M26 9V21"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="square"
          />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8" aria-hidden="true">
          <polygon
            points="18,3 31,10.5 31,25.5 18,33 5,25.5 5,10.5"
            fill="#5C8547"
          />
          <text
            x="18"
            y="21.5"
            textAnchor="middle"
            fill="#FAF8F4"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            JS
          </text>
        </svg>
      );
    case 'expressjs':
      return (
        <svg viewBox="0 0 42 36" className="w-9 h-8 text-[#3A3834]" aria-hidden="true">
          <text
            x="21"
            y="24"
            textAnchor="middle"
            fill="currentColor"
            fontSize="20"
            fontWeight="300"
            fontFamily="sans-serif"
            letterSpacing="-1"
          >
            ex
          </text>
        </svg>
      );
    case 'mongodb':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8 text-[#22211F]" aria-hidden="true">
          <path
            d="M18 4C18 4 11 11.5 11 19.2C11 24.5 14.3 28.4 17.3 29.8L18 32L18.7 29.8C21.7 28.4 25 24.5 25 19.2C25 11.5 18 4 18 4Z"
            fill="currentColor"
          />
          <path d="M18 9V29" stroke="#F5F1E9" strokeWidth="1.2" />
        </svg>
      );
    case 'postgresql':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8 text-[#252422]" fill="none" aria-hidden="true">
          <path
            d="M24.5 14.5C24.5 10.4 21.6 7.5 18 7.5C14.4 7.5 11.5 10.4 11.5 14.5C11.5 17.7 13 20.4 15.2 21.8L14.8 27.5C14.7 28.4 15.4 29 16.2 29C17 29 17.5 28.4 17.6 27.5L18 22.8L18.4 27.5C18.5 28.4 19 29 19.8 29C20.6 29 21.3 28.4 21.2 27.5L20.8 21.8C23 20.4 24.5 17.7 24.5 14.5Z"
            fill="currentColor"
          />
          <circle cx="15.3" cy="13.5" r="1.2" fill="#F5F1E9" />
          <circle cx="20.7" cy="13.5" r="1.2" fill="#F5F1E9" />
          <path
            d="M11.5 13C8.5 13 7.5 16 9 18.5M24.5 13C27.5 13 28.5 16 27 18.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'tailwindcss':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8 text-[#252422]" aria-hidden="true">
          <path
            d="M18 10C14.2 10 11.8 11.9 10.9 15.7C12.3 13.8 13.9 13.1 15.7 13.5C16.8 13.8 17.5 14.6 18.3 15.4C19.6 16.7 21.1 18.2 24.4 18.2C28.2 18.2 30.6 16.3 31.5 12.5C30.1 14.4 28.5 15.1 26.7 14.7C25.6 14.4 24.9 13.6 24.1 12.8C22.8 11.5 21.3 10 18 10ZM11.6 18.2C7.8 18.2 5.4 20.1 4.5 23.9C5.9 22 7.5 21.3 9.3 21.7C10.4 22 11.1 22.8 11.9 23.6C13.2 24.9 14.7 26.4 18 26.4C21.8 26.4 24.2 24.5 25.1 20.7C23.7 22.6 22.1 23.3 20.3 22.9C19.2 22.6 18.5 21.8 17.7 21C16.4 19.7 14.9 18.2 11.6 18.2Z"
            fill="currentColor"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8 text-[#171717]" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M18 5C10.8 5 5 10.8 5 18C5 23.8 8.7 28.6 13.9 30.3C14.5 30.4 14.8 30 14.8 29.7V27.4C11.2 28.2 10.4 25.7 10.4 25.7C9.8 24.2 9 23.8 9 23.8C7.8 23 9.1 23 9.1 23C10.4 23.1 11.1 24.3 11.1 24.3C12.3 26.3 14.2 25.7 14.9 25.4C15 24.5 15.4 24 15.8 23.7C12.9 23.4 9.8 22.2 9.8 17.3C9.8 15.9 10.3 14.7 11.1 13.8C11 13.5 10.5 12.2 11.3 10.4C11.3 10.4 12.4 10 14.9 11.7C15.9 11.4 17 11.3 18 11.3C19 11.3 20.1 11.4 21.1 11.7C23.6 10 24.7 10.4 24.7 10.4C25.5 12.2 25 13.5 24.9 13.8C25.7 14.7 26.2 15.9 26.2 17.3C26.2 22.2 23.1 23.4 20.2 23.7C20.7 24.1 21.1 24.9 21.1 26.2V29.7C21.1 30 21.4 30.4 22 30.3C27.2 28.6 31 23.8 31 18C31 10.8 25.2 5 18 5Z"
            fill="currentColor"
          />
        </svg>
      );
  }
}
