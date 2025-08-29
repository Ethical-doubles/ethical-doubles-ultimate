import talents from '../data/talents.json'
import TalentCard from '../components/TalentCard'

export default function Talent() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Our Talent</h1>
      <p className="mb-6">Browse our diverse selection of ethical, consent-first voices.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {talents.map((t) => (
          <TalentCard key={t.id} t={t} />
        ))}
      </div>
    </div>
  )
}
