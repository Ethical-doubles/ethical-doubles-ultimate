
import fs from 'fs'
import path from 'path'
import AudioPlayer from '@/components/AudioPlayer'

export default function Profile({ talent }){
  if(!talent) return <div className="card">Not found</div>
  return (
    <div className="card">
      <div className="md:flex gap-6 items-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={talent.image} alt={talent.name} className="w-40 h-40 rounded-xl object-cover" />
        <div>
          <h1 className="text-2xl font-bold">{talent.name} · {talent.role}</h1>
          <p className="text-white/90 mt-2">{talent.description}</p>
          <p className="text-white/80 mt-1"><strong>Country:</strong> {talent.country} · <strong>Accent:</strong> {talent.accent}</p>
          <div className="mt-4 max-w-md"><AudioPlayer src={talent.demo} /></div>
          <a href="/hire" className="btn mt-4">Request this talent</a>
        </div>
      </div>
    </div>
  )
}

export async function getStaticPaths(){
  const dataPath = path.join(process.cwd(), 'data', 'talents.json')
  const talents = JSON.parse(fs.readFileSync(dataPath, 'utf8'))
  return { paths: talents.map(t => ({ params: { id: t.id } })), fallback: false }
}

export async function getStaticProps({ params }){
  const dataPath = path.join(process.cwd(), 'data', 'talents.json')
  const talents = JSON.parse(fs.readFileSync(dataPath, 'utf8'))
  const talent = talents.find(t => t.id === params.id) || null
  return { props: { talent } }
}
