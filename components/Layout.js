import Link from 'next/link'

export default function Layout({ children }) {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-emerald-700 via-indigo-800 to-violet-900 text-white">
      {/* Navbar */}
      <header className="bg-black/40 backdrop-blur-md shadow-md">
        <nav className="container mx-auto flex items-center justify-between px-6 py-4">
          <Link href="/" className="text-2xl font-extrabold tracking-wide">
            Ethical Doubles 🎤
          </Link>
          <ul className="flex space-x-6 font-medium">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/talent">Talent</Link></li>
            <li><Link href="/hire">Hire</Link></li>
            <li><Link href="/apply">Apply</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </nav>
      </header>

      {/* Main content */}
      <main className="flex-grow container mx-auto px-6 py-10">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-black/50 backdrop-blur-md mt-10">
        <div className="container mx-auto text-center px-6 py-4 text-sm">
          <p>
            © {new Date().getFullYear()} Ethical Doubles. All rights reserved.
          </p>
          <p className="mt-2">
            Built with ❤️ using Next.js & TailwindCSS
          </p>
        </div>
      </footer>
    </div>
  )
}
