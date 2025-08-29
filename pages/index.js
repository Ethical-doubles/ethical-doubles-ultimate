
import talents from '@/data/talents.json'
import TalentCard from '@/components/TalentCard'

export default function Home(){
  return (
    <div>
      <section className="text-center max-w-3xl mx-auto">
        <h1 className="text-5xl font-extrabold mb-4">Ethical Doubles 🎤</h1>
        <p className="text-lg text-white/90">
          Voices from around the world — ethical, consent-first, and fun.
          Choose avatars, accents, and create royalty-sharing AI voices.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <a href="/hire" className="btn">Hire Talent</a>
          <a href="/apply" className="btn-ghost">Apply as Talent</a>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-3xl font-bold mb-6">Featured Talent</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {talents.map(t => (<TalentCard key={t.id} t={t} />))}
        </div>
      </section>
    </div>
  )
}
