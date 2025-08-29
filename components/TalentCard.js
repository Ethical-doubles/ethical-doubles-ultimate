
import AudioPlayer from '@/components/AudioPlayer';

export default function TalentCard({ t }){
  return (
    <div className="card text-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={t.image} alt={t.name} className="w-28 h-28 rounded-full object-cover mx-auto mb-4" />
      <h3 className="text-lg font-semibold">{t.name} <span className="text-white/70 text-sm">· {t.role}</span></h3>
      <p className="text-white/90 mt-2">{t.description}</p>
      <div className="mt-4">
        <AudioPlayer src={t.demo} />
      </div>
      <a href={`/talent/${t.id}`} className="mt-4 inline-block text-indigo-200 hover:underline">View profile →</a>
    </div>
  )
}
