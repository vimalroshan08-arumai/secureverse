import { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
}

export function Card({ children }: CardProps) {
  return <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">{children}</div>
}

export function CardContent({ children }: CardProps) {
  return <div className="p-6">{children}</div>
}
