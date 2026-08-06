import Link from 'next/link'

export function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white py-4">
      <div className="container mx-auto flex items-center justify-between px-4">
        <Link href="/" className="text-xl font-bold text-slate-900">SecureVerse</Link>
        <nav className="space-x-6 text-slate-700">
          <Link href="/dashboard/overview">Dashboard</Link>
          <Link href="/about">About</Link>
        </nav>
      </div>
    </header>
  )
}
