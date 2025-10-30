import React from 'react';
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaGithub } from 'react-icons/fa'; 
// --- Contact Page Component ---
const Contact = () => {
  return (
    <div className="flex flex-col min-h-screen">
      
      
      {/* Contact Content Area */}
      <main className="container mx-auto p-4 flex-grow">
        {/* This is where your actual contact form, map, and info would go */}
        <h1 className="text-3xl font-bold mb-6">Get In Touch</h1>
        <p className="text-gray-600 mb-8">
          We'd love to hear from you. Send us a message!
        </p>

        {/* Example Contact Form placeholder */}
        <div className="bg-white p-8 border rounded shadow-lg">
          <form className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
              <input type="text" id="name" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
              <input type="email" id="email" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
              <textarea id="message" rows="4" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"></textarea>
            </div>
            <button 
              type="submit" 
              className="px-4 py-2 bg-red-500 text-white font-medium rounded-md hover:bg-red-600 transition duration-150"
            >
              Send Message
            </button>
          </form>
        </div>
      </main>

      
    </div>
  );
};

export default Contact;