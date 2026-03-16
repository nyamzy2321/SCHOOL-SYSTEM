import Link from 'next/link'
import { Menu, School, MapPin, Users } from 'lucide-react'


export default function Header() {
  return (
    <header className="bg-primary-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link href="/" className="flex items-center space-x-2">
            <School className="w-8 h-8" />
            <span className="text-xl font-bold">School Platform</span>
          </Link>
          <nav className="hidden md:flex space-x-6">
            <Link href="/" className="hover:underline">Home</Link>
            <Link href="/about" className="hover:underline">About</Link>
            <Link href="/admissions" className="hover:underline">Admissions</Link>
            <Link href="/academics" className="hover:underline">Academics</Link>
            <Link href="/student-life" className="hover:underline">Student Life</Link>
            <Link href="/virtual-tour" className="hover:underline">Virtual Tour</Link>
            <Link href="/navigation" className="hover:underline">Navigation</Link>
            <Link href="/announcements" className="hover:underline">Announcements</Link>
            <Link href="/parent-portal/login" className="hover:underline">Parent Portal</Link>
          </nav>
        </div>
      </div>
    </header>
  )
}
