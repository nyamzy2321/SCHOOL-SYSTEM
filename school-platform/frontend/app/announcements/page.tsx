'use client'

import React, { useEffect, useState } from 'react'

interface Announcement {
  id: string
  title: string
  message: string
  date: string
}

export default function Announcements() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchAnnouncements()
  }, [])

  const fetchAnnouncements = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/announcements')
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`)
      }
      const data = await res.json()
      setAnnouncements(data)
    } catch (error) {
      console.error('Error fetching announcements:', error)
      setError('Failed to load announcements. Please try again later.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-center mb-12">School Announcements</h1>
        {loading ? (
          <p className="text-center text-lg">Loading announcements...</p>
        ) : error ? (
          <p className="text-center text-lg text-red-500">{error}</p>
        ) : announcements.length === 0 ? (
          <p className="text-center text-lg text-gray-500">
            No announcements yet. Check back later!
          </p>
        ) : (
          <div className="space-y-6">
            {announcements.map((ann) => (
              <div key={ann.id} className="bg-white border border-gray-200 rounded-xl shadow-md p-8 hover:shadow-lg transition">
                <h2 className="text-2xl font-semibold mb-2">{ann.title}</h2>
                <p className="text-gray-700 mb-4">{ann.message}</p>
                <p className="text-sm text-gray-500">
                  Posted on {new Date(ann.date).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
