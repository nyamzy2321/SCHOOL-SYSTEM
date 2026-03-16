'use client'

export default function StudentLife() {
  return (
    <div className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-center mb-12">Student Life</h1>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Sports</h2>
            <p>Soccer, cricket, athletics...</p>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Clubs</h2>
            <p>Debate, music, drama...</p>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Boarding</h2>
            <p>Modern boarding facilities...</p>
          </div>
        </div>
      </div>
    </div>
  )
}
