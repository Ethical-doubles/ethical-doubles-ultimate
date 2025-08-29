
export default function Contact() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Contact Us</h1>
      <p className="mb-4">We’d love to hear from you. Reach out with any questions or collaboration ideas!</p>
      <form className="space-y-4 max-w-xl">
        <input type="text" placeholder="Your Name" className="w-full px-4 py-2 rounded text-black" />
        <input type="email" placeholder="Your Email" className="w-full px-4 py-2 rounded text-black" />
        <textarea placeholder="Message" rows="5" className="w-full px-4 py-2 rounded text-black"></textarea>
        <button className="bg-violet-500 hover:bg-violet-600 px-6 py-2 rounded text-white font-semibold">
          Send Message
        </button>
      </form>
    </div>
  )
}
