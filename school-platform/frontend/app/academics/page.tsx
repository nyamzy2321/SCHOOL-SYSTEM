'use client'

export default function Academics() {
  return (
    <div className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-center mb-12">Academics</h1>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-bold mb-4">Cambridge Curriculum</h2>
            <p>IGCSE and A-Levels...</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-4">ZIMSEC</h2>
            <p>Zimbabwe national exams...</p>
          </div>
        </div>
      </div>
    </div>
  )
}
