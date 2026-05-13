import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Send, MapPin, Phone, Mail } from 'lucide-react';

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <div className="bg-white min-h-screen pt-20 pb-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-20 text-center mx-auto">
          <h1 className="text-5xl font-serif font-bold mb-6 tracking-tight">Let's talk about <span className="italic text-gray-400 text-6xl">ideas</span>.</h1>
          <p className="text-lg text-gray-500">
            Have a story pitch? Want to collaborate? Or just want to say hi? 
            We're always looking for new perspectives.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Info */}
          <div>
            <div className="space-y-12">
              <div className="flex items-start gap-6">
                <div className="p-4 bg-gray-50 rounded-2xl text-black shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">Email Us</h3>
                  <p className="text-gray-500 mb-2">For general inquiries and pitches:</p>
                  <a href="mailto:hello@modernjournal.com" className="text-black font-medium hover:underline">hello@modernjournal.com</a>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="p-4 bg-gray-50 rounded-2xl text-black shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">Our Studio</h3>
                  <p className="text-gray-500">123 Creative Way, Suite 400<br />San Francisco, CA 94103</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="p-4 bg-gray-50 rounded-2xl text-black shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">Phone</h3>
                  <p className="text-gray-500 mb-2">Mon-Fri, 9am - 6pm PST</p>
                  <p className="text-black font-medium">+1 (555) 000-0000</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-gray-50/50 p-8 md:p-12 rounded-[2.5rem] border border-gray-100">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400">First Name</label>
                  <input 
                    type="text" 
                    required
                    className="w-full bg-white border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-1 focus:ring-black transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Last Name</label>
                  <input 
                    type="text" 
                    required
                    className="w-full bg-white border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-1 focus:ring-black transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Email Address</label>
                <input 
                  type="email" 
                  required
                  className="w-full bg-white border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-1 focus:ring-black transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Subject</label>
                <select className="w-full bg-white border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-1 focus:ring-black transition-all appearance-none">
                  <option>Collaboration</option>
                  <option>Story Pitch</option>
                  <option>Feedback</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Message</label>
                <textarea 
                  required
                  rows={5}
                  className="w-full bg-white border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-1 focus:ring-black transition-all resize-none"
                />
              </div>

              <button 
                type="submit"
                disabled={isSubmitted}
                className={`w-full flex items-center justify-center gap-2 py-4 rounded-xl font-bold transition-all duration-300 ${isSubmitted ? 'bg-green-500 text-white' : 'bg-black text-white hover:bg-gray-800'}`}
              >
                {isSubmitted ? 'Message Sent!' : (
                  <>
                    Send Message
                    <Send size={18} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
