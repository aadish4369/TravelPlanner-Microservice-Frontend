import Container from "@/components/layouts/Container";
import Button from "@/components/ui/Button";

export const metadata = {
  title: "Contact - Tranzo UI",
  description: "Get in touch with the Tranzo UI team",
};

export default function Contact() {
  return (
    <div className="bg-zinc-50 font-sans dark:bg-black">
      <Container className="py-16">
        <div className="flex flex-col gap-8">
          <div>
            <h1 className="text-4xl font-bold mb-4 text-black dark:text-zinc-50">Contact Us</h1>
            <div className="h-1 w-24 bg-[#c14646] mb-8"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <p className="text-zinc-700 dark:text-zinc-300 mb-6">
                Have questions about Tranzo UI? Want to report an issue or suggest a feature?
                Fill out the form and we'll get back to you as soon as possible.
              </p>
              
              <div className="flex flex-col gap-3 mb-6">
                <h3 className="font-medium text-lg text-black dark:text-white">Contact Information</h3>
                <p className="text-zinc-600 dark:text-zinc-400">
                  <strong>Email:</strong> contact@tranzo-ui.com
                </p>
                <p className="text-zinc-600 dark:text-zinc-400">
                  <strong>Twitter:</strong> @tranzo_ui
                </p>
                <p className="text-zinc-600 dark:text-zinc-400">
                  <strong>GitHub:</strong> github.com/tranzo-ui
                </p>
              </div>
              
              <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg border border-zinc-200 dark:border-zinc-800">
                <h3 className="font-medium text-lg mb-3 text-black dark:text-white">Office Hours</h3>
                <p className="text-zinc-600 dark:text-zinc-400 mb-2">
                  Monday - Friday: 9AM - 5PM EST
                </p>
                <p className="text-zinc-600 dark:text-zinc-400">
                  We typically respond to inquiries within 24-48 hours.
                </p>
              </div>
            </div>
            
            <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg border border-zinc-200 dark:border-zinc-800">
              <form className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <label htmlFor="name" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    className="px-4 py-2 border border-zinc-300 dark:border-zinc-700 rounded-md bg-white dark:bg-zinc-800 text-black dark:text-white"
                    placeholder="Your name"
                  />
                </div>
                
                <div className="flex flex-col gap-1">
                  <label htmlFor="email" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    className="px-4 py-2 border border-zinc-300 dark:border-zinc-700 rounded-md bg-white dark:bg-zinc-800 text-black dark:text-white"
                    placeholder="your.email@example.com"
                  />
                </div>
                
                <div className="flex flex-col gap-1">
                  <label htmlFor="subject" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    Subject
                  </label>
                  <input
                    id="subject"
                    type="text"
                    className="px-4 py-2 border border-zinc-300 dark:border-zinc-700 rounded-md bg-white dark:bg-zinc-800 text-black dark:text-white"
                    placeholder="What's this about?"
                  />
                </div>
                
                <div className="flex flex-col gap-1">
                  <label htmlFor="message" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows="5"
                    className="px-4 py-2 border border-zinc-300 dark:border-zinc-700 rounded-md bg-white dark:bg-zinc-800 text-black dark:text-white"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>
                
                <div className="mt-2">
                  <Button>Send Message</Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
