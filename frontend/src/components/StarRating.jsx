import { useState } from 'react';

// ─── Star Rating Component ────────────────────────────────────────────────────
// Supports both display-only and interactive modes.

const StarRating = ({
  rating = 0,
  max = 5,
  size = 20,
  interactive = false,
  onChange,
  showLabel = false,
}) => {
  const [hovered, setHovered] = useState(0);

  const effective = hovered || rating;

  const handleClick = (val) => {
    if (interactive && onChange) onChange(val);
  };

  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2 }}>
      {Array.from({ length: max }, (_, i) => {
        const filled = i < effective;
        return (
          <svg
            key={i}
            className={interactive ? 'star' : ''}
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill={filled ? '#f59e0b' : 'none'}
            stroke={filled ? '#f59e0b' : '#d1d5db'}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            onClick={() => handleClick(i + 1)}
            onMouseEnter={() => interactive && setHovered(i + 1)}
            onMouseLeave={() => interactive && setHovered(0)}
            style={{ cursor: interactive ? 'pointer' : 'default', flexShrink: 0 }}
            aria-label={interactive ? `Rate ${i + 1} star${i > 0 ? 's' : ''}` : undefined}
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        );
      })}
      {showLabel && (
        <span style={{
          marginLeft: 6,
          fontSize: 13,
          fontWeight: 600,
          color: 'var(--slate-600)',
        }}>
          {rating}/{max}
        </span>
      )}
    </span>
  );
};

export default StarRating;
