import { Link } from 'react-router-dom'

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center bg-[var(--color-creamson)]">
        <div className="w-full max-w-2xl mx-auto text-center bg-white p-12 rounded-xl shadow-lg">
            <h1 className="text-7xl font-extrabold text-[var(--primary-color)] mb-4">
            404
            </h1>

            <h2 className="text-3xl font-bold text-[var(--black-200)] mb-4">
            Page Not Found
            </h2>

            <p className="text-[var(--accent-color)] mb-8">
            Sorry, the page you are looking for doesn’t exist or has been moved.
            </p>

            <Link
            to="/"
            className="inline-block bg-[var(--black-200)] text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition shadow"
            >
            Back to Home
            </Link>
        </div>
        </div>
    )
}