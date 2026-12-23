export function TechIcon({ iconKey, iconUrl, title, className = "h-8 w-8" }) {
  if (iconUrl) {
    return (
      <img
        src={iconUrl}
        alt={title}
        className={`${className} object-contain`}
        loading="lazy"
      />
    );
  }

  switch (iconKey) {
    case "dotnet":
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <rect width="64" height="64" rx="14" fill="#512BD4" />
          <text
            x="32"
            y="39"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="700"
            fontSize="19"
          >
            .NET
          </text>
        </svg>
      );
    case "csharp":
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <polygon points="32,4 58,18 58,46 32,60 6,46 6,18" fill="#68217A" />
          <text
            x="32"
            y="39"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="700"
            fontSize="21"
          >
            C#
          </text>
        </svg>
      );
    case "laravel":
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <path
            d="M12 16L24 10L36 16V30L48 24L56 29V43L36 54L12 41V16Z"
            stroke="#FF2D20"
            strokeWidth="3.5"
            strokeLinejoin="round"
            fill="#FF2D20"
            fillOpacity="0.14"
          />
          <path
            d="M24 10V24L12 30M24 24L36 30M36 30V54M36 30L48 36L56 29"
            stroke="#FF2D20"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "php":
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <ellipse cx="32" cy="32" rx="28" ry="17" fill="#777BB4" />
          <text
            x="32"
            y="38"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="700"
            fontSize="18"
          >
            PHP
          </text>
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <circle cx="32" cy="32" r="5" fill="#61DAFB" />
          <ellipse cx="32" cy="32" rx="26" ry="10" stroke="#61DAFB" strokeWidth="2.6" />
          <ellipse
            cx="32"
            cy="32"
            rx="26"
            ry="10"
            stroke="#61DAFB"
            strokeWidth="2.6"
            transform="rotate(60 32 32)"
          />
          <ellipse
            cx="32"
            cy="32"
            rx="26"
            ry="10"
            stroke="#61DAFB"
            strokeWidth="2.6"
            transform="rotate(120 32 32)"
          />
        </svg>
      );
    case "angular":
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <path d="M32 6L56 15L52 46L32 58L12 46L8 15L32 6Z" fill="#DD0031" />
          <path d="M32 14L46 46H40L37 39H27L24 46H18L32 14ZM32 24L29 33H35L32 24Z" fill="#FFFFFF" />
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <rect x="6" y="6" width="52" height="52" rx="10" fill="#3178C6" />
          <text
            x="40"
            y="48"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="700"
            fontSize="24"
          >
            TS
          </text>
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <rect x="6" y="6" width="52" height="52" rx="10" fill="#F7DF1E" />
          <text
            x="40"
            y="48"
            textAnchor="middle"
            fill="#0B0F19"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="800"
            fontSize="24"
          >
            JS
          </text>
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <path
            d="M32 16C23 16 18 20.5 16 29.5C19.5 25 23.5 23.3 28 24.5C30.6 25.1 32.5 27 34.6 29.1C38 32.5 41.9 36.5 50 36.5C59 36.5 64 32 66 23C62.5 27.5 58.5 29.2 54 28C51.4 27.4 49.5 25.5 47.4 23.4C44 20 40.1 16 32 16ZM16 36.5C7 36.5 2 41 0 50C3.5 45.5 7.5 43.8 12 45C14.6 45.6 16.5 47.5 18.6 49.6C22 53 25.9 57 34 57C43 57 48 52.5 50 43.5C46.5 48 42.5 49.7 38 48.5C35.4 47.9 33.5 46 31.4 43.9C28 40.5 24.1 36.5 16 36.5Z"
            transform="scale(0.88) translate(4, 0)"
            fill="#38BDF8"
          />
        </svg>
      );
    case "bootstrap":
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <rect x="6" y="8" width="52" height="48" rx="12" fill="#7952B3" />
          <text
            x="32"
            y="43"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Syne, sans-serif"
            fontWeight="800"
            fontSize="30"
          >
            B
          </text>
        </svg>
      );
    case "html":
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <path d="M10 8H54L50 50L32 56L14 50L10 8Z" fill="#E34F26" />
          <path d="M20 19H44L43 25H26L26.5 31H42.5L41 44L32 47L23 44L22.4 37H28L28.3 40.5L32 41.7L35.8 40.5L36.2 35H21.2L20 19Z" fill="#FFFFFF" />
        </svg>
      );
    case "css":
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <path d="M10 8H54L50 50L32 56L14 50L10 8Z" fill="#1572B6" />
          <path d="M20 19H44L43 25H28L28.5 30H42.5L41 44L32 47L23 44L22.5 37H28L28.3 40.5L32 41.7L35.7 40.5L36.2 35H22L20 19Z" fill="#FFFFFF" />
        </svg>
      );
    case "mysql":
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <ellipse cx="32" cy="18" rx="20" ry="8" stroke="#00758F" strokeWidth="3.2" fill="#00758F" fillOpacity="0.16" />
          <path d="M12 18V46C12 50.4 21 54 32 54C43 54 52 50.4 52 46V18" stroke="#00758F" strokeWidth="3.2" />
          <path d="M12 32C12 36.4 21 40 32 40C43 40 52 36.4 52 32" stroke="#F29111" strokeWidth="3" />
        </svg>
      );
    case "sqlserver":
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <ellipse cx="32" cy="17" rx="20" ry="7.5" fill="#CC2927" fillOpacity="0.2" stroke="#CC2927" strokeWidth="3" />
          <path d="M12 17V47C12 51.1 21 54.5 32 54.5C43 54.5 52 51.1 52 47V17" stroke="#CC2927" strokeWidth="3" />
          <text
            x="32"
            y="41"
            textAnchor="middle"
            fill="#CC2927"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="700"
            fontSize="12"
          >
            SQL
          </text>
        </svg>
      );
    case "aws":
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <text
            x="32"
            y="34"
            textAnchor="middle"
            fill="currentColor"
            fontFamily="Syne, sans-serif"
            fontWeight="800"
            fontSize="21"
          >
            AWS
          </text>
          <path
            d="M14 43C24 50 40 50 50 43"
            stroke="#FF9900"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M46 40L52 43L48 49"
            stroke="#FF9900"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "git":
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <rect
            x="32"
            y="6"
            width="36"
            height="36"
            rx="6"
            transform="rotate(45 32 6)"
            fill="#F05032"
          />
          <circle cx="32" cy="24" r="3.5" fill="#FFFFFF" />
          <circle cx="32" cy="40" r="3.5" fill="#FFFFFF" />
          <circle cx="41" cy="32" r="3.5" fill="#FFFFFF" />
          <path d="M32 24V40M32 24L41 32" stroke="#FFFFFF" strokeWidth="2.8" />
        </svg>
      );
    case "figma":
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <path d="M22 10H32V24H22C18.1 24 15 20.9 15 17C15 13.1 18.1 10 22 10Z" fill="#F24E1E" />
          <path d="M32 10H42C45.9 10 49 13.1 49 17C49 20.9 45.9 24 42 24H32V10Z" fill="#FF7262" />
          <path d="M22 24H32V38H22C18.1 38 15 34.9 15 31C15 27.1 18.1 24 22 24Z" fill="#A259FF" />
          <circle cx="40.5" cy="31" r="7" fill="#1ABCFE" />
          <path d="M22 38H32V45C32 48.9 28.9 52 25 52C21.1 52 18 48.9 18 45C18 41.1 19.8 38 22 38Z" fill="#0ACF83" />
        </svg>
      );
    default:
      return null;
  }
}
