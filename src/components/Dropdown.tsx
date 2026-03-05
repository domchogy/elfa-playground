import React, { useState, useRef, useEffect } from 'react';

function DotsIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="8" cy="3" r="1.25" fill="currentColor"/>
      <circle cx="8" cy="8" r="1.25" fill="currentColor"/>
      <circle cx="8" cy="13" r="1.25" fill="currentColor"/>
    </svg>
  );
}

function EditIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
      <path fillRule="evenodd" clipRule="evenodd" d="M8.33301 13.6667C8.33301 13.2985 8.63147 13 8.99967 13H13.6663C14.0345 13 14.333 13.2985 14.333 13.6667C14.333 14.0349 14.0345 14.3333 13.6663 14.3333H8.99967C8.63147 14.3333 8.33301 14.0349 8.33301 13.6667Z" fill="currentColor"/>
      <path d="M12.6693 7.29448L13.9466 6.01723C14.4627 5.50119 14.4627 4.66452 13.9466 4.14848L11.8511 2.05305C11.335 1.53699 10.4983 1.53701 9.98221 2.05307L8.70508 3.33028L12.6693 7.29448Z" fill="currentColor"/>
      <path d="M11.9621 8.00133L7.99793 4.03711L2.05401 9.98113C1.80621 10.229 1.66699 10.5651 1.66699 10.9155V13.6717C1.66699 14.0366 1.96281 14.3324 2.32773 14.3324H5.08341C5.43388 14.3324 5.77 14.1932 6.01783 13.9454L11.9621 8.00133Z" fill="currentColor"/>
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
      <path fillRule="evenodd" clipRule="evenodd" d="M7.11781 1.97025C7.55441 1.1219 8.77827 1.1219 9.21487 1.97025L10.6859 4.82887C10.7103 4.8763 10.7561 4.90932 10.8092 4.91769L14.0067 5.42202C14.9551 5.5716 15.3331 6.72252 14.6549 7.39598L12.3658 9.66898C12.3279 9.70665 12.3104 9.75992 12.3188 9.81245L12.8233 12.9848C12.9729 13.925 11.9829 14.6366 11.1267 14.2046L8.24267 12.7496C8.19474 12.7254 8.13794 12.7254 8.09001 12.7496L5.20603 14.2046C4.34971 14.6366 3.35983 13.925 3.50936 12.9848L4.0139 9.81245C4.02225 9.75992 4.00478 9.70665 3.96687 9.66898L1.67779 7.39598C0.999627 6.72252 1.37755 5.5716 2.32595 5.42202L5.52345 4.91769C5.57654 4.90932 5.62239 4.8763 5.6468 4.82887L7.11781 1.97025Z" fill="currentColor"/>
    </svg>
  );
}

function DeleteIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
      <path fillRule="evenodd" clipRule="evenodd" d="M3.09168 13.4436L2.54964 4.49984L2.48955 3.3767C2.48343 3.26221 2.57461 3.16602 2.68926 3.16602H13.3297C13.4457 3.16602 13.5373 3.26436 13.5292 3.38006L13.4504 4.49984L12.9083 13.4436C12.8497 14.4112 12.0478 15.166 11.0784 15.166H4.92166C3.95221 15.166 3.15033 14.4112 3.09168 13.4436ZM5.8331 10.9994C5.8331 11.2755 6.05696 11.4994 6.3331 11.4994C6.60924 11.4994 6.83308 11.2755 6.83308 10.9994V6.99936C6.83308 6.72323 6.60924 6.49935 6.3331 6.49935C6.05696 6.49935 5.8331 6.72323 5.8331 6.99936V10.9994ZM9.66641 6.49935C9.94254 6.49935 10.1664 6.72323 10.1664 6.99936V10.9994C10.1664 11.2755 9.94254 11.4994 9.66641 11.4994C9.39028 11.4994 9.16641 11.2755 9.16641 10.9994V6.99936C9.16641 6.72323 9.39028 6.49935 9.66641 6.49935Z" fill="currentColor"/>
      <path fillRule="evenodd" clipRule="evenodd" d="M5.54611 1.64209C5.75621 1.15185 6.23826 0.833984 6.77164 0.833984H9.22578C9.75911 0.833984 10.2412 1.15185 10.4513 1.64209L11.1048 3.16708H12.8162C12.8604 3.16708 12.9018 3.16708 12.9404 3.16732H12.976C12.9907 3.16667 13.0055 3.16666 13.0204 3.16732H13.9987C14.3669 3.16732 14.6654 3.4658 14.6654 3.83398C14.6654 4.20218 14.3669 4.50065 13.9987 4.50065H1.9987C1.63051 4.50065 1.33203 4.20218 1.33203 3.83398C1.33203 3.4658 1.63051 3.16732 1.9987 3.16732H2.97696C2.99188 3.16666 3.0067 3.16667 3.02136 3.16732H3.0567C3.09531 3.16708 3.13662 3.16708 3.18086 3.16708H4.89254L5.54611 1.64209ZM9.26044 2.24813L9.65424 3.16708H6.34318L6.73704 2.24813C6.75804 2.1991 6.80624 2.16732 6.85958 2.16732H9.13784C9.19118 2.16732 9.23938 2.1991 9.26044 2.24813Z" fill="currentColor"/>
    </svg>
  );
}

type MenuItem = {
  label: string;
  icon: React.ReactNode;
  onClick?: () => void;
};

const items: MenuItem[] = [
  { label: 'Rename', icon: <EditIcon /> },
  { label: 'Favorite', icon: <StarIcon /> },
  { label: 'Delete', icon: <DeleteIcon /> },
];

export default function Dropdown() {
  const [activeLabel, setActiveLabel] = useState<string | null>(null);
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
    <div ref={containerRef} style={{ position: 'relative', display: 'inline-block' }}>
      {/* Trigger button — borderless, background only on hover/open */}
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 28,
          height: 28,
          borderRadius: 'var(--radius-8)',
          background: open ? 'var(--surface-secondary)' : 'transparent',
          border: 'none',
          color: open ? 'var(--content-primary)' : 'var(--content-secondary)',
          cursor: 'pointer',
          transition: 'background 0.15s, color 0.15s',
        }}
        onMouseEnter={e => {
          if (!open) {
            (e.currentTarget as HTMLButtonElement).style.background = 'var(--surface-secondary)';
            (e.currentTarget as HTMLButtonElement).style.color = 'var(--content-primary)';
          }
        }}
        onMouseLeave={e => {
          if (!open) {
            (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
            (e.currentTarget as HTMLButtonElement).style.color = 'var(--content-secondary)';
          }
        }}
      >
        <DotsIcon />
      </button>

      {/* Dropdown */}
      {open && (
        <div
          className="dropdown-menu"
          style={{
            position: 'absolute',
            top: 'calc(100% + 4px)',
            left: 0,
            zIndex: 100,
            background: 'var(--surface-background)',
            border: '1px solid var(--stroke-primary)',
            borderRadius: 'var(--radius-8)',
            boxShadow: 'var(--shadow-md)',
            padding: 'var(--spacing-4)',
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--spacing-4)',
            width: 160,
            overflow: 'hidden',
          }}
        >
      {items.map(({ label, icon, onClick }) => {
        const isActive = activeLabel === label;
        return (
          <button
            key={label}
            onClick={() => {
              setActiveLabel(label);
              onClick?.();
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px var(--spacing-8)',
              borderRadius: 'var(--radius-6)',
              background: isActive ? 'var(--surface-secondary)' : 'transparent',
              border: 'none',
              cursor: 'pointer',
              width: '100%',
              color: isActive ? 'var(--content-primary)' : 'var(--content-secondary)',
              fontFamily: 'Inter, sans-serif',
              fontSize: 13,
              fontWeight: 500,
              letterSpacing: '0.13px',
              lineHeight: 1.5,
              textAlign: 'left',
              transition: 'background 0.15s, color 0.15s',
            }}
            onMouseEnter={e => {
              if (!isActive) {
                (e.currentTarget as HTMLButtonElement).style.background = 'var(--surface-secondary)';
                (e.currentTarget as HTMLButtonElement).style.color = 'var(--content-primary)';
              }
            }}
            onMouseLeave={e => {
              if (!isActive) {
                (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
                (e.currentTarget as HTMLButtonElement).style.color = 'var(--content-secondary)';
              }
            }}
          >
            {icon}
            {label}
          </button>
        );
        })}
        </div>
      )}
    </div>
  );
}
