import React from 'react';

const FaFacebookF = () => (<span>[FB]</span>); 
const FaTwitter = () => (<span>[TW]</span>); 
const FaLinkedinIn = () => (<span>[LI]</span>); 
const FaGithub = () => (<span>[GH]</span>);
const About = () => {
  return (
    <div className="flex flex-col min-h-screen">
      
      {/* About Content Area */}
      <main className="container mx-auto p-8 flex-grow">
        
        <h1 className="text-4xl font-extrabold text-gray-800 mb-6 border-b pb-2">
          Our Story
        </h1>

        <div className="space-y-6 text-lg text-gray-700">
          
          <p className="font-semibold">
            Welcome to E-shop, where convenience meets quality. We launched in 2024 with a simple mission: to make premium products accessible to everyone, everywhere. 
          </p>

          <p>
            We started with just a handful of dedicated people and a bold idea: eliminate the middlemen and deliver exceptional value directly to your doorstep. What began as a small operation has quickly grown into a thriving community of shoppers who value transparency, speed, and great customer service.
          </p>
          
          <h2 className="text-2xl font-bold text-red-500 pt-4">
            The E-shop Difference
          </h2>
          
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>
              **Curated Quality:** Every product on our site is hand-picked and tested to ensure it meets our high standards (and yours). No junk, guaranteed.
            </li>
            <li>
              **Lightning Fast Shipping:** We know you hate waiting. Our logistics are optimized to get your order from our warehouse to your hands faster than you can say "add to cart."
            </li>
            <li>
              **Customer-First Support:** Real people, real solutions. Our support team is here to help—no confusing bots or automated replies.
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-800 pt-4">
            Meet the Team (The people who make the magic happen)
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {/* Team Member 1 */}
            <div className="p-4 border rounded shadow-md">
              <div className="w-20 h-20 bg-gray-200 rounded-full mx-auto mb-2">

[Image of CEO]
</div>
              <p className="font-bold">Jane Doe</p>
              <p className="text-sm text-red-500">CEO & Founder</p>
            </div>
            {/* Team Member 2 */}
            <div className="p-4 border rounded shadow-md">
              <div className="w-20 h-20 bg-gray-200 rounded-full mx-auto mb-2">

[Image of CTO]
</div>
              <p className="font-bold">John Smith</p>
              <p className="text-sm text-red-500">CTO</p>
            </div>
            {/* ... more team members ... */}
          </div>

        </div>
      </main>

    </div>
  );
};

export default About;