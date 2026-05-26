interface ChartCardProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  span?: number;
}

export function ChartCard({ title, subtitle, children }: ChartCardProps) {
  return (
    <div style={{
      background: 'var(--bg-card)', border: '1px solid var(--border-color)',
      borderRadius: '0.75rem', padding: '1.5rem',
    }}>
      <div style={{ marginBottom: '1rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-main)' }}>{title}</h3>
        {subtitle && <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}
