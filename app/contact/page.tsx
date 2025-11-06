import Link from 'next/link';
import AcmeLogo from '../ui/acme-logo';
import { neon } from '@neondatabase/serverless';

async function submitContact(formData: FormData) {
  'use server';
  
  try {
    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');
    
    // Basic validation
    if (!name || !email || !subject || !message) {
      console.log('Missing required fields');
      return;
    }
    
    // Check if DATABASE_URL is available
    if (!process.env.DATABASE_URL) {
      console.log('DATABASE_URL not found, logging contact form submission');
      console.log('Contact Form Submission:', { name, email, subject, message });
      return;
    }
    
    // Connect to the Neon database
    const sql = neon(`${process.env.DATABASE_URL}`);
    
    // Insert contact form submission into database
    // Note: You may need to create a contacts table first
    await sql`
      INSERT INTO contacts (name, email, subject, message, created_at) 
      VALUES (${name.toString()}, ${email.toString()}, ${subject.toString()}, ${message.toString()}, NOW())
    `;
    
    console.log('Contact form submitted successfully:', { name, email, subject });
  } catch (error) {
    console.error('Error submitting contact form:', error);
    // Log error but don't throw to prevent server crash
  }
}

export default function ContactPage() {
  return (
    <main className="flex min-h-screen flex-col p-6">
      {/* Navigation Bar */}
      <nav className="flex items-center mb-6 px-4 bg-blue-50">
        <Link href="/" className="hover:opacity-80 transition-opacity">
          <AcmeLogo /> 
        </Link>
        <div className="hidden md:flex items-center space-x-10 ml-8">
          <Link href="/services" className="text-gray-700 font-bold hover:text-blue-600 transition-colors">
            Services
          </Link>
          <Link href="/about" className="text-gray-700 font-bold hover:text-blue-600 transition-colors">
            About
          </Link>
          <Link href="/contact" className="text-gray-700 font-bold hover:text-blue-600 transition-colors">
            Contact
          </Link>
        </div>
      </nav>

      {/* Contact Form Section */}
      <section className="mt-12 mb-8">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Contact Us</h2>
          <div className="bg-white rounded-lg shadow-md p-6">
            <form action={submitContact} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Your full name"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="your.email@example.com"
                />
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                  Subject <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="What is this regarding?"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Tell us more about your inquiry..."
                />
              </div>
              
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

