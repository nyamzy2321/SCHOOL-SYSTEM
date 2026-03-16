'use client'

export default function Navigation() {
  return (
    <div className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-center mb-12">Live Navigation</h1>
        <div className="aspect-video bg-gray-200 rounded-xl shadow-2xl overflow-hidden mx-auto max-w-4xl flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Google Maps Integration</h2>
            <p>Add your NEXT_PUBLIC_GOOGLE_MAPS_API_KEY to .env.local</p>
            <p className="mt-4">School location marker, directions from your location, ETA.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
