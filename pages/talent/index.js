
import talents from '@/data/talents.json'
import TalentCard from '@/components/TalentCard'

export default function TalentPage(){
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Talent Catalog</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {talents.map(t => (<TalentCard key={t.id} t={t} />))}
      </div>
    </div>
  )
}
