import Link from 'next/link';

export default function Custom404() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
            <h1 className="text-6xl font-extrabold text-blue-600 mb-4">404</h1>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Page Not Found</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-md" data-testid="not-found-message">
                Oops! The page you are looking for does not exist. It might have been moved or deleted.
            </p>
            <Link href="/" className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
                Go Back Home
            </Link>
        </div>
    );
}
