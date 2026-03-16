'use client'

export default function Downloads() {
  return (
    <div className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-center mb-12">Downloads</h1>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <a href="/prospectus.pdf" className="block bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition text-center">
            <h3 className="font-semibold text-lg mb-2">School Prospectus</h3>
            <p>Complete school brochure</p>
          </a>
          <a href="/admission-form.pdf" className="block bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition text-center">
            <h3 className="font-semibold text-lg mb-2">Admission Form</h3>
            <p>Application form</p>
          </a>
          <a href="/calendar.pdf" className="block bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition text-center">
            <h3 className="font-semibold text-lg mb-2">Academic Calendar</h3>
            <p>Term dates</p>
          </a>
        </div>
      </div>
    </div>
  )
}
