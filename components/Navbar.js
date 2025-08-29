
import Link from 'next/link';

export default function Navbar(){
  return (
    <header className="sticky top-0 z-50 bg-black/30 backdrop-blur border-b border-white/10">
      <nav className="container px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-extrabold">Ethical Doubles<span className="ml-1"> 🎤</span></Link>
        <div className="flex gap-6 text-sm">
          <Link href="/talent" className="hover:underline">Talent</Link>
          <Link href="/hire" className="hover:underline">Hire</Link>
          <Link href="/apply" className="hover:underline">Apply</Link>
          <Link href="/about" className="hover:underline">About</Link>
          <Link href="/contact" className="hover:underline">Contact</Link>
        </div>
      </nav>
    </header>
  );
}
