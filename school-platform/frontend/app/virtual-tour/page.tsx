'use client'

export default function VirtualTour() {
  return (
    <div className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-center mb-12">360° Virtual Campus Tour</h1>
        <div className="aspect-video rounded-xl shadow-2xl overflow-hidden mx-auto max-w-4xl bg-gray-200 flex items-center justify-center">
          <div className="text-center">
            <p className="text-2xl font-semibold mb-4">Virtual Tour Coming Soon!</p>
            <p className="text-lg text-gray-600">Upload 360° panorama images to public/ and configure Pannellum.</p>
            <ul className="text-left mt-4 max-w-md mx-auto space-y-2">
              <li>• School Entrance</li>
              <li>• Reception</li>
              <li>• Library</li>
              <li>• Science Labs</li>
              <li>• Sports Field</li>
            </ul>
          </div>
        </div>
        <p className="text-center mt-8 text-gray-600">
          Hotspots will enable navigation between locations.
        </p>
      </div>
    </div>
  )
}
