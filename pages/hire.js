export default function Hire() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Hire Talent</h1>
      <p className="mb-4">Looking to bring unique voices to your project? We’ve got you covered.</p>
      <form className="space-y-4 max-w-xl">
        <input type="text" placeholder="Your Name" className="w-full px-4 py-2 rounded text-black" />
        <input type="email" placeholder="Your Email" className="w-full px-4 py-2 rounded text-black" />
        <textarea placeholder="Project Details" rows="5" className="w-full px-4 py-2 rounded text-black"></textarea>
        <button className="bg-emerald-500 hover:bg-emerald-600 px-6 py-2 rounded text-white font-semibold">
          Submit Request
        </button>
      </form>
    </div>
  )
}

