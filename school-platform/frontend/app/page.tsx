'use client'

import { School, Calendar, FileText, Users } from 'lucide-react'


export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Welcome to Our School
          </h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Excellence in Education for Cambridge, ZIMSEC, and Local Curricula. Explore our campus virtually, get directions, and access parent portal.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/virtual-tour" className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:shadow-lg transition">
              Virtual Tour
            </a>
            <a href="/navigation" className="bg-transparent border-2 border-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition">
              Get Directions
            </a>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Quick Access</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center p-8 rounded-xl bg-white shadow-lg hover:shadow-xl transition">
              <Calendar className="w-12 h-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Events</h3>
              <p>Upcoming school events and calendar</p>
            </div>
            <div className="text-center p-8 rounded-xl bg-white shadow-lg hover:shadow-xl transition">
              <FileText className="w-12 h-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Downloads</h3>
              <p>Prospectus, forms, policies</p>
            </div>
            <div className="text-center p-8 rounded-xl bg-white shadow-lg hover:shadow-xl transition">
              <School className="w-12 h-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Academics</h3>
              <p>Curriculum and programs</p>
            </div>
            <div className="text-center p-8 rounded-xl bg-white shadow-lg hover:shadow-xl transition">
              <Users className="w-12 h-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Parent Portal</h3>
              <p>Grades, attendance, communication</p>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Announcements */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Latest Announcements</h2>
          <div className="text-center">
            <p className="text-gray-500 text-lg">
              Fetching latest school news from backend API...
            </p>
            <a href="/announcements" className="mt-4 inline-block bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700 transition">
              View All
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
