'use client'

export default function About() {
  return (
    <div className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-center mb-12">About Our School</h1>
        <div className="prose prose-lg max-w-none">
          <h2>Our History</h2>
          <p>Founded in 1980, our school has been a pillar of academic excellence...</p>
          
          <h2>Mission & Vision</h2>
          <p><strong>Mission:</strong> To provide holistic education...</p>
          
          <h2>Accreditation</h2>
          <p>Recognized by Cambridge Assessment and ZIMSEC...</p>
          
          <h2>Facilities</h2>
          <ul>
            <li>Modern classrooms</li>
            <li>Science laboratories</li>
            <li>Library and computer labs</li>
            <li>Sports facilities</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
