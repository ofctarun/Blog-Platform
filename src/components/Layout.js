import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout({ children }) {
    return (
        <div className="flex flex-col min-h-screen bg-background text-foreground transition-colors duration-300">
            <Navbar />
            <main className="flex-grow pt-20 pb-8 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
                {children}
            </main>
            <Footer />
        </div>
    );
}
