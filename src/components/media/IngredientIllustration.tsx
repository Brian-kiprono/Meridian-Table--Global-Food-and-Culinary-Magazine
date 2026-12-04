import type { IngredientEntry } from '../../types/editorial';

export function IngredientIllustration({
  kind,
  className = 'w-full h-full',
}: {
  kind: IngredientEntry['illustrationKey'];
  className?: string;
}) {
  return (
    <div
      className={`bg-[#f3efe7] border border-[#e4ded3] flex items-center justify-center p-6 ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 120 120"
        fill="none"
        className="w-24 h-24 text-[#244032]"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {kind === 'saffron' && (
          <>
            <path d="M60 98 C60 70, 56 54, 42 30" />
            <path d="M60 98 C60 66, 60 44, 60 22" />
            <path d="M60 98 C60 70, 64 54, 78 30" />
            <path d="M38 26 C40 31, 44 33, 45 27" stroke="#9f5b17" strokeWidth="1.75" />
            <path d="M58 18 C60 23, 62 23, 63 18" stroke="#9f5b17" strokeWidth="1.75" />
            <path d="M75 26 C78 32, 82 31, 82 25" stroke="#9f5b17" strokeWidth="1.75" />
            <circle cx="60" cy="98" r="3" />
          </>
        )}
        {kind === 'kombu' && (
          <>
            <path d="M40 100 C32 76, 52 54, 42 22 C54 24, 68 20, 76 26 C82 54, 62 74, 72 100 Z" />
            <path d="M56 25 C52 52, 60 74, 56 98" strokeDasharray="3 4" />
          </>
        )}
        {kind === 'cardamom' && (
          <>
            <ellipse cx="48" cy="54" rx="14" ry="22" transform="rotate(-18 48 54)" />
            <path d="M41 36 C46 52, 50 64, 55 72" />
            <ellipse cx="75" cy="70" rx="12" ry="18" transform="rotate(24 75 70)" />
            <path d="M81 55 C76 68, 72 78, 69 86" />
            <circle cx="38" cy="86" r="3" fill="currentColor" />
            <circle cx="46" cy="91" r="2.5" fill="currentColor" />
          </>
        )}
        {kind === 'turmeric' && (
          <>
            <path d="M24 68 C30 56, 46 54, 56 60 C68 50, 86 52, 94 64 C88 78, 70 82, 56 76 C44 82, 28 78, 24 68 Z" />
            <path d="M56 60 C60 44, 68 32, 78 26 C84 36, 80 48, 70 55" stroke="#9f5b17" />
            <path d="M40 62 L40 74 M54 62 L54 74 M72 60 L72 74" />
          </>
        )}
        {kind === 'parmigiano' && (
          <>
            <path d="M24 72 L76 42 L96 58 L44 90 Z" />
            <path d="M24 72 L24 88 L44 102 L96 72 L96 58" />
            <path d="M44 90 L44 102" />
            <circle cx="55" cy="68" r="1.5" fill="currentColor" />
            <circle cx="68" cy="60" r="1.5" fill="currentColor" />
            <circle cx="62" cy="74" r="1.5" fill="currentColor" />
          </>
        )}
        {kind === 'pepper' && (
          <>
            <path d="M60 22 C60 32, 56 38, 52 40" />
            <path d="M40 44 C52 38, 72 40, 80 50 C88 64, 78 88, 60 94 C42 88, 32 64, 40 44 Z" stroke="#9f5b17" />
            <path d="M50 46 C48 64, 52 80, 60 90" />
            <path d="M68 46 C72 64, 68 80, 60 90" />
          </>
        )}
        {kind === 'wheat' && (
          <>
            <line x1="60" y1="102" x2="60" y2="24" />
            <ellipse cx="52" cy="36" rx="5" ry="9" transform="rotate(-25 52 36)" />
            <ellipse cx="68" cy="40" rx="5" ry="9" transform="rotate(25 68 40)" />
            <ellipse cx="52" cy="52" rx="5" ry="9" transform="rotate(-25 52 52)" />
            <ellipse cx="68" cy="56" rx="5" ry="9" transform="rotate(25 68 56)" />
            <ellipse cx="52" cy="68" rx="5" ry="9" transform="rotate(-25 52 68)" />
            <ellipse cx="68" cy="72" rx="5" ry="9" transform="rotate(25 68 72)" />
          </>
        )}
        {kind === 'salt' && (
          <>
            <polygon points="60,26 86,44 60,62 34,44" />
            <polygon points="34,44 60,62 60,88 34,70" />
            <polygon points="86,44 60,62 60,88 86,70" />
            <polygon points="28,84 40,78 46,88 34,94" />
            <polygon points="78,86 90,80 96,90 84,96" />
          </>
        )}
      </svg>
    </div>
  );
}
