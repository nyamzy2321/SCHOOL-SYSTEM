export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-8 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-sm">
          &amp;copy; 2024 School Information Platform. All rights reserved. | 
          <a href="/privacy" className="ml-2 hover:underline">Privacy</a> | 
          <a href="/terms" className="ml-2 hover:underline">Terms</a>
        </p>
      </div>
    </footer>
  )
}
