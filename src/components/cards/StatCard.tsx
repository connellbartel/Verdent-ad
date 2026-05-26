interface StatCardProps {
  title: string;
  value: string;
  delta?: string;
  deltaPositive?: boolean;
  icon?: string;
  accent?: string;
}

export function StatCard({ title, value, delta, deltaPositive, icon, accent = '#3b82f6' }: StatCardProps) {
  return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '0.75rem', padding: '1.5rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.2)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>{title}</p>
          <p style={{ fontSize: '1.875rem', fontWeight: 700, color: 'var(--text-main)', lineHeight: 1.1 }}>{value}</p>
          {delta && (
            <p style={{ marginTop: '0.5rem', fontSize: '0.875rem', fontWeight: 500, color: deltaPositive ? 'var(--accent-success)' : 'var(--accent-danger)' }}>
              {deltaPositive ? '↑' : '↓'} {delta}
            </p>
          )}
        </div>
        {icon && (
          <div style={{ background: `${accent}22`, borderRadius: '0.5rem', padding: '0.625rem', fontSize: '1.25rem' }}>
            {icon}
          </div>
        )}
      </div>
    </div>
  );
}
