
export default function Apply() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Apply as Talent</h1>
      <p className="mb-4">Join our platform and share your voice with the world!</p>
      <form className="space-y-4 max-w-xl">
        <input type="text" placeholder="Full Name" className="w-full px-4 py-2 rounded text-black" />
        <input type="email" placeholder="Email" className="w-full px-4 py-2 rounded text-black" />
        <input type="url" placeholder="Portfolio or Demo Link" className="w-full px-4 py-2 rounded text-black" />
        <button className="bg-indigo-500 hover:bg-indigo-600 px-6 py-2 rounded text-white font-semibold">
          Apply Now
        </button>
      </form>
    </div>
  )
}
