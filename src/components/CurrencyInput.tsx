import React, { useState, useRef, useEffect } from 'react';

const currencies = ['USD', 'HYPE'];

function ChevronIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export default function CurrencyInput() {
  const [value, setValue] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div style={{ width: 220, position: 'relative' }} ref={containerRef}>
      {/* Input container */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'var(--surface-primary)',
          border: '1px solid var(--stroke-primary)',
          borderRadius: 'var(--radius-6)',
          padding: '8px',
          gap: 8,
        }}
      >
        {/* Label */}
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 13,
            fontWeight: 500,
            color: 'var(--content-primary)',
            letterSpacing: '0.13px',
            lineHeight: 1.5,
            flexShrink: 0,
          }}
        >
          Amount
        </span>

        {/* Right side: value + currency selector */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
          <input
            type="number"
            placeholder="0.00"
            value={value}
            onChange={e => setValue(e.target.value)}
            style={{
              background: 'transparent',
              border: 'none',
              outline: 'none',
              fontFamily: 'Inter, sans-serif',
              fontSize: 12,
              fontWeight: 500,
              color: 'var(--content-primary)',
              letterSpacing: '0.12px',
              lineHeight: 1.5,
              textAlign: 'right',
              width: 90,
              minWidth: 0,
            }}
          />

          {/* Currency selector */}
          <button
            onClick={() => setOpen(o => !o)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
              fontFamily: 'Inter, sans-serif',
              fontSize: 12,
              fontWeight: 500,
              color: 'var(--content-secondary)',
              letterSpacing: '0.12px',
              lineHeight: 1.5,
              flexShrink: 0,
            }}
          >
            {currency}
            <ChevronIcon />
          </button>
        </div>
      </div>

      {/* Currency dropdown */}
      {open && (
        <div
          className="dropdown-menu"
          style={{
            position: 'absolute',
            top: 'calc(100% + 4px)',
            right: 0,
            zIndex: 100,
            background: 'var(--surface-background)',
            border: '1px solid var(--stroke-primary)',
            borderRadius: 'var(--radius-8)',
            boxShadow: 'var(--shadow-md)',
            padding: 'var(--spacing-4)',
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--spacing-4)',
            width: 100,
            overflow: 'hidden',
          }}
        >
          {currencies.map(c => (
            <button
              key={c}
              onClick={() => { setCurrency(c); setOpen(false); }}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '8px var(--spacing-8)',
                borderRadius: 'var(--radius-6)',
                background: currency === c ? 'var(--surface-secondary)' : 'transparent',
                border: 'none',
                cursor: 'pointer',
                width: '100%',
                color: currency === c ? 'var(--content-primary)' : 'var(--content-secondary)',
                fontFamily: 'Inter, sans-serif',
                fontSize: 12,
                fontWeight: 500,
                letterSpacing: '0.12px',
                lineHeight: 1.5,
                textAlign: 'left',
                transition: 'background 0.15s, color 0.15s',
              }}
              onMouseEnter={e => {
                if (currency !== c) {
                  (e.currentTarget as HTMLButtonElement).style.background = 'var(--surface-secondary)';
                  (e.currentTarget as HTMLButtonElement).style.color = 'var(--content-primary)';
                }
              }}
              onMouseLeave={e => {
                if (currency !== c) {
                  (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
                  (e.currentTarget as HTMLButtonElement).style.color = 'var(--content-secondary)';
                }
              }}
            >
              {c}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
