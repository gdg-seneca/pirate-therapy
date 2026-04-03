interface PirateResponseProps {
  advice: string;
}

export const PirateResponse: React.FC<PirateResponseProps> = ({ advice }) => {
  return (
    <div className="fade-in-up mt-8">
      <div
        className="card overflow-hidden"
        style={{
          borderColor: 'rgba(245, 158, 11, 0.12)',
        }}
      >
        {/* Amber top bar */}
        <div
          style={{
            height: '3px',
            background: 'linear-gradient(90deg, var(--color-amber-600), var(--color-amber-400), var(--color-amber-600))',
          }}
        />

        <div className="p-6 md:p-8">
          {/* Heading */}
          <div className="flex items-center gap-3 mb-4 pb-3" style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.08)' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-amber-400)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
              <circle cx="12" cy="5" r="3"/>
              <line x1="12" y1="8" x2="12" y2="22"/>
              <path d="M5 12l7 3 7-3"/>
            </svg>
            <h3
              className="font-display"
              style={{
                fontSize: '1.25rem',
                color: 'var(--color-amber-400)',
              }}
            >
              The Captain&rsquo;s Orders
            </h3>
          </div>

          {/* Advice body */}
          <p
            className="font-body"
            style={{
              fontSize: '1.05rem',
              lineHeight: 1.75,
              color: 'var(--color-text-secondary)',
              whiteSpace: 'pre-wrap',
            }}
          >
            {advice}
          </p>
        </div>
      </div>
    </div>
  );
};
