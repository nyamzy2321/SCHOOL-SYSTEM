'use client'

export default function Admissions() {
  return (
    <div className="py-20">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-center mb-12">Admissions</h1>
        <form className="space-y-6 bg-white p-8 rounded-xl shadow-lg">
          <input placeholder="Student Name" className="w-full p-3 border rounded-lg" />
          <input placeholder="Grade" className="w-full p-3 border rounded-lg" />
          <input type="email" placeholder="Email" className="w-full p-3 border rounded-lg" />
          <button type="submit" className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold">
            Submit Application
          </button>
        </form>
      </div>
    </div>
  )
}
