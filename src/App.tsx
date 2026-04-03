import { useState } from 'react';
import { TherapyForm } from './components/TherapyForm';
import { PirateResponse } from './components/PirateResponse';
import { getPirateAdvice } from './lib/gemini';
import './index.css';

function App() {
  const [advice, setAdvice] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (problem: string) => {
    setIsLoading(true);
    setError(null);
    setAdvice(null);

    try {
      const response = await getPirateAdvice(problem);
      setAdvice(response);
    } catch (err: any) {
      setError(err.message || 'Something went wrong across the seven seas.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* ── Ambient glow ── */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 60% 50% at 50% -10%, rgba(245, 158, 11, 0.07) 0%, transparent 70%),
            radial-gradient(ellipse 50% 40% at 80% 100%, rgba(20, 184, 166, 0.05) 0%, transparent 60%),
            radial-gradient(ellipse 50% 40% at 20% 100%, rgba(245, 158, 11, 0.03) 0%, transparent 60%)
          `,
        }}
      />

      {/* ── Grid pattern ── */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(148, 163, 184, 0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(148, 163, 184, 0.15) 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
        }}
      />

      <main className="relative z-10 max-w-2xl mx-auto px-5 py-16 md:py-24">
        {/* ── Header ── */}
        <header className="text-center mb-14">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 font-ui"
            style={{
              background: 'rgba(245, 158, 11, 0.08)',
              border: '1px solid rgba(245, 158, 11, 0.15)',
              fontSize: '0.75rem',
              fontWeight: 600,
              letterSpacing: '0.12em',
              textTransform: 'uppercase' as const,
              color: 'var(--color-amber-400)',
            }}
          >
            <span
              style={{
                display: 'inline-block',
                width: 6,
                height: 6,
                borderRadius: '50%',
                backgroundColor: 'var(--color-amber-400)',
                boxShadow: '0 0 8px var(--color-amber-400)',
              }}
            />
            Powered by Gemini
          </div>

          {/* Title */}
          <h1
            className="font-display mb-5"
            style={{
              fontSize: 'clamp(3rem, 9vw, 5rem)',
              lineHeight: 1.05,
              letterSpacing: '0.01em',
              background: 'linear-gradient(135deg, var(--color-amber-300), var(--color-amber-500), var(--color-amber-300))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              filter: 'drop-shadow(0 2px 12px rgba(245, 158, 11, 0.15))',
            }}
          >
            Pirate Therapy
          </h1>

          {/* Subtitle */}
          <p
            className="font-body mx-auto"
            style={{
              maxWidth: '420px',
              fontSize: '1.1rem',
              lineHeight: 1.7,
              color: 'var(--color-text-secondary)',
            }}
          >
            Share yer troubles with a wise old captain.
            Honest counsel, no sugar&nbsp;coating — just the truth of the&nbsp;sea.
          </p>
        </header>

        {/* ── Form ── */}
        <TherapyForm onSubmit={handleSubmit} isLoading={isLoading} />

        {/* ── Error ── */}
        {error && (
          <div
            className="fade-in-up mt-6 rounded-xl p-4 text-center font-ui"
            style={{
              background: 'rgba(239, 68, 68, 0.08)',
              border: '1px solid rgba(239, 68, 68, 0.2)',
              color: '#fca5a5',
              fontSize: '0.9rem',
            }}
          >
            {error}
          </div>
        )}

        {/* ── Response ── */}
        {advice && <PirateResponse advice={advice} />}

        {/* ── Divider ── */}
        <div className="flex items-center gap-4 mt-20 mb-14">
          <span className="flex-1 h-px" style={{ background: 'rgba(148, 163, 184, 0.1)' }} />
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-amber-500)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.4 }}>
            <circle cx="12" cy="5" r="3"/>
            <line x1="12" y1="8" x2="12" y2="22"/>
            <path d="M5 12l7 3 7-3"/>
          </svg>
          <span className="flex-1 h-px" style={{ background: 'rgba(148, 163, 184, 0.1)' }} />
        </div>

        {/* ── How It Works ── */}
        <section>
          <h2
            className="font-display text-center mb-10"
            style={{
              fontSize: '1.8rem',
              color: 'var(--color-text-primary)',
            }}
          >
            How It Works
          </h2>

          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                num: '01',
                title: 'Share Yer Woes',
                desc: 'Type whatever is on yer mind — no judgment in these waters.',
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-amber-400)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 20h9"/>
                    <path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>
                  </svg>
                ),
              },
              {
                num: '02',
                title: 'Consult the Captain',
                desc: 'Gemini AI processes your message and responds as a pirate therapist.',
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-teal-400)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
                  </svg>
                ),
              },
              {
                num: '03',
                title: 'Receive Counsel',
                desc: 'Get honest, practical advice wrapped in Golden Age charm.',
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-amber-400)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
                    <polyline points="22 4 12 14.01 9 11.01"/>
                  </svg>
                ),
              },
            ].map((item) => (
              <div
                key={item.num}
                className="fade-in-up card p-5"
                style={{ transition: 'border-color 200ms ease' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(148, 163, 184, 0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(148, 163, 184, 0.08)';
                }}
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    className="font-ui"
                    style={{
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      letterSpacing: '0.15em',
                      color: 'var(--color-text-muted)',
                    }}
                  >
                    STEP {item.num}
                  </span>
                  <span style={{ opacity: 0.5 }}>{item.icon}</span>
                </div>

                <h3
                  className="font-display mb-2"
                  style={{
                    fontSize: '1.15rem',
                    color: 'var(--color-text-primary)',
                  }}
                >
                  {item.title}
                </h3>

                <p
                  className="font-body"
                  style={{
                    fontSize: '0.9rem',
                    lineHeight: 1.6,
                    color: 'var(--color-text-secondary)',
                  }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Footer ── */}
        <footer className="mt-16 text-center">
          <p
            className="font-ui"
            style={{
              fontSize: '0.75rem',
              color: 'var(--color-text-muted)',
              letterSpacing: '0.04em',
            }}
          >
            Built with Gemini AI &middot; GDG @ Seneca
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;
