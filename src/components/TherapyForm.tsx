import { useState } from 'react';

interface TherapyFormProps {
  onSubmit: (problem: string) => Promise<void>;
  isLoading: boolean;
}

export const TherapyForm: React.FC<TherapyFormProps> = ({ onSubmit, isLoading }) => {
  const [problem, setProblem] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (problem.trim() && !isLoading) {
      onSubmit(problem);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="fade-in-up card p-6 md:p-8">
      <label
        htmlFor="problem-input"
        className="block font-display mb-3"
        style={{
          fontSize: '1.3rem',
          color: 'var(--color-text-primary)',
        }}
      >
        What troubles ye, scallywag?
      </label>

      <textarea
        id="problem-input"
        value={problem}
        onChange={(e) => setProblem(e.target.value)}
        placeholder="Speak yer mind — no judgment in these waters..."
        disabled={isLoading}
        className="input-parchment"
      />

      <div className="mt-5 flex justify-end">
        <button
          type="submit"
          disabled={isLoading || !problem.trim()}
          className="btn-primary"
        >
          {isLoading ? (
            <>
              <svg
                className="spinner"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  cx="12" cy="12" r="10"
                  stroke="currentColor"
                  strokeWidth="3"
                  opacity="0.25"
                />
                <path
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  fill="currentColor"
                  opacity="0.8"
                />
              </svg>
              <span>Consulting…</span>
            </>
          ) : (
            <span>Ask the Captain</span>
          )}
        </button>
      </div>
    </form>
  );
};
