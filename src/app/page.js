import Image from "next/image";
import Container from "@/components/layouts/Container";
import Button from "@/components/ui/Button";

export default function Home() {
  return (
    <div className="bg-zinc-50 font-sans dark:bg-black">
      <Container className="py-16 md:py-24">
        <div className="flex flex-col gap-16">
          <div className="flex flex-col items-center gap-8 text-center sm:items-start sm:text-left">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight text-black dark:text-zinc-50">
              Welcome to Tranzo UI
            </h1>
            <p className="max-w-2xl text-lg md:text-xl leading-relaxed text-zinc-600 dark:text-zinc-400">
              A modern Next.js application with component-based architecture. This starter template includes custom UI components, layout structures, and best practices.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button>
                Get Started
              </Button>
              <Button variant="secondary">
                Learn More
              </Button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-8">
            <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg shadow-sm border border-zinc-200 dark:border-zinc-800">
              <h2 className="text-xl font-semibold mb-4 text-black dark:text-zinc-50">Component Architecture</h2>
              <p className="text-zinc-600 dark:text-zinc-400">Built with reusable components organized in a logical directory structure.</p>
            </div>
            
            <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg shadow-sm border border-zinc-200 dark:border-zinc-800">
              <h2 className="text-xl font-semibold mb-4 text-black dark:text-zinc-50">Responsive Design</h2>
              <p className="text-zinc-600 dark:text-zinc-400">Fully responsive layouts that work beautifully on any device.</p>
            </div>
            
            <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg shadow-sm border border-zinc-200 dark:border-zinc-800">
              <h2 className="text-xl font-semibold mb-4 text-black dark:text-zinc-50">Dark Mode</h2>
              <p className="text-zinc-600 dark:text-zinc-400">Built-in dark mode support using Tailwind CSS.</p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <a 
              href="https://nextjs.org/docs" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-zinc-700 hover:text-black dark:text-zinc-300 dark:hover:text-white"
            >
              <span>Documentation</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6.66669 3.33331L12 3.33331L12 8.66665" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 3.33331L4 11.3333" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a 
              href="https://github.com" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-zinc-700 hover:text-black dark:text-zinc-300 dark:hover:text-white"
            >
              <span>GitHub Repository</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6.66669 3.33331L12 3.33331L12 8.66665" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 3.33331L4 11.3333" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </div>
      </Container>
    </div>
  );
}
