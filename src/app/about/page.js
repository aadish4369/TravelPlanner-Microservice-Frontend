import Container from "@/components/layouts/Container";

export const metadata = {
  title: "About - Tranzo UI",
  description: "Learn more about Tranzo UI",
};

export default function About() {
  return (
    <div className="bg-zinc-50 font-sans dark:bg-black">
      <Container className="py-16">
        <div className="flex flex-col gap-8">
          <div>
            <h1 className="text-4xl font-bold mb-4 text-black dark:text-zinc-50">About Tranzo UI</h1>
            <div className="h-1 w-24 bg-[#c14646] mb-8"></div>
          </div>
          
          <div className="prose dark:prose-invert max-w-none">
            <p>
              Tranzo UI is a Next.js starter template built with a component-based architecture 
              and modern best practices. It provides a solid foundation for creating 
              responsive, accessible, and beautiful web applications.
            </p>
            
            <h2>Key Features</h2>
            <ul>
              <li>Component-based architecture for better code organization</li>
              <li>Responsive layout with Tailwind CSS</li>
              <li>Dark mode support</li>
              <li>Optimized for performance</li>
              <li>Accessibility built-in</li>
              <li>Modern JavaScript with Next.js</li>
            </ul>
            
            <h2>Our Mission</h2>
            <p>
              Our mission is to provide developers with a clean, well-structured starting point 
              for their Next.js projects. By focusing on component organization, code quality, 
              and modern best practices, we aim to help teams build better web applications 
              faster and with less technical debt.
            </p>
            
            <h2>Getting Started</h2>
            <p>
              To get started with Tranzo UI, check out our documentation and examples. 
              You can customize the components, layouts, and styles to match your project's needs.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}
