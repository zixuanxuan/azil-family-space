import { ReactNode } from 'react'

interface CardProps { children: ReactNode; className?: string; onClick?: () => void; accent?: boolean }

export function Card({ children, className = '', onClick, accent }: CardProps) {
  return (
    <div
      className={className}
      onClick={onClick}
      style={{
        background: '#fff',
        borderRadius: 'var(--radius-md)',
        padding: 16,
        boxShadow: 'var(--shadow-card)',
        border: accent ? '1px solid var(--role-primary-light)' : '1px solid var(--color-border)',
        cursor: onClick ? 'pointer' : undefined
      }}
    >{children}</div>
  )
}
