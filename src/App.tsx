import React from 'react';
import { Phone, Calendar, Clock, MapPin, Star, Heart, Shield, Smile, CheckCircle2, ChevronRight, Menu, X } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center">
              <Smile className="h-8 w-8 text-sky-500" />
              <span className="ml-2 text-2xl font-bold text-slate-800 tracking-tight">
                Sunny<span className="text-sky-500">Smiles</span>
              </span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-slate-600 hover:text-sky-500 font-semibold transition-colors">Services</a>
              <a href="#kids" className="text-slate-600 hover:text-sky-500 font-semibold transition-colors">Kids</a>
              <a href="#team" className="text-slate-600 hover:text-sky-500 font-semibold transition-colors">Our Team</a>
              <a href="#reviews" className="text-slate-600 hover:text-sky-500 font-semibold transition-colors">Reviews</a>
              <button className="bg-sky-500 hover:bg-sky-600 text-white px-6 py-2.5 rounded-full font-bold transition-all transform hover:scale-105 shadow-md flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                Book Visit
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center md:hidden">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-slate-600 hover:text-sky-500 focus:outline-none"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white border-t border-slate-100 px-4 pt-2 pb-4 space-y-1 shadow-lg"
          >
            <a href="#services" className="block px-3 py-2 text-base font-medium text-slate-700 hover:text-sky-500 hover:bg-sky-50 rounded-md">Services</a>
            <a href="#kids" className="block px-3 py-2 text-base font-medium text-slate-700 hover:text-sky-500 hover:bg-sky-50 rounded-md">Kids</a>
            <a href="#team" className="block px-3 py-2 text-base font-medium text-slate-700 hover:text-sky-500 hover:bg-sky-50 rounded-md">Our Team</a>
            <a href="#reviews" className="block px-3 py-2 text-base font-medium text-slate-700 hover:text-sky-500 hover:bg-sky-50 rounded-md">Reviews</a>
            <button className="w-full mt-4 bg-sky-500 text-white px-6 py-3 rounded-full font-bold flex items-center justify-center">
              <Calendar className="w-5 h-5 mr-2" />
              Book Visit
            </button>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative bg-sky-50 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-teal-50 rounded-l-full opacity-50 transform translate-x-1/3"></div>
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-yellow-100 rounded-full opacity-50"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="py-16 md:py-24 lg:py-32 flex flex-col lg:flex-row items-center">
            <div className="lg:w-1/2 lg:pr-12 text-center lg:text-left mb-12 lg:mb-0">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <span className="inline-block py-1 px-3 rounded-full bg-teal-100 text-teal-700 font-bold text-sm mb-6">
                  ✨ Welcoming New Families
                </span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-800 leading-tight mb-6">
                  Healthy Smiles for the <span className="text-sky-500">Whole Family</span>
                </h1>
                <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-2xl mx-auto lg:mx-0">
                  Gentle, compassionate dental care in a fun and relaxing environment. We make visiting the dentist a positive experience for children and adults alike.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
                  <button className="w-full sm:w-auto bg-sky-500 hover:bg-sky-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-lg flex items-center justify-center">
                    Book an Appointment
                    <ChevronRight className="w-5 h-5 ml-2" />
                  </button>
                  <button className="w-full sm:w-auto bg-white hover:bg-slate-50 text-slate-700 border-2 border-slate-200 px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center">
                    <Phone className="w-5 h-5 mr-2 text-sky-500" />
                    (555) 123-4567
                  </button>
                </div>
              </motion.div>
            </div>
            
            <div className="lg:w-1/2 relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white"
              >
                <img 
                  src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Happy family smiling" 
                  className="w-full h-auto object-cover"
                />
                {/* Floating Badge */}
                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center space-x-3 hidden md:flex">
                  <div className="bg-yellow-100 p-2 rounded-full">
                    <Star className="w-6 h-6 text-yellow-500 fill-current" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-800">5.0 Rating</p>
                    <p className="text-sm text-slate-500">From 500+ parents</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Gentle Care Messaging */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-sky-50 rounded-3xl p-8 text-center transform transition-transform hover:-translate-y-2">
              <div className="bg-sky-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-sky-500" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Gentle & Caring</h3>
              <p className="text-slate-600">We take our time to ensure every patient feels comfortable, safe, and completely at ease.</p>
            </div>
            <div className="bg-teal-50 rounded-3xl p-8 text-center transform transition-transform hover:-translate-y-2">
              <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-teal-500" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Safe Environment</h3>
              <p className="text-slate-600">State-of-the-art sterilization and a clean, welcoming space designed specifically for families.</p>
            </div>
            <div className="bg-yellow-50 rounded-3xl p-8 text-center transform transition-transform hover:-translate-y-2">
              <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Smile className="w-8 h-8 text-yellow-500" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Fear-Free Visits</h3>
              <p className="text-slate-600">From TVs on the ceiling to a prize box, we make dental visits something kids actually look forward to!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Kids Dentistry Section */}
      <section id="kids" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                <img 
                  src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                  alt="Child at dentist" 
                  className="rounded-3xl shadow-md w-full h-64 object-cover"
                />
                <img 
                  src="https://images.unsplash.com/photo-1544507888-56d73eb6046e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                  alt="Happy child showing teeth" 
                  className="rounded-3xl shadow-md w-full h-64 object-cover mt-8"
                />
              </div>
            </div>
            <div className="lg:w-1/2 order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-6">
                Dentistry Designed for <span className="text-teal-500">Little Smiles</span>
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                We know that early dental experiences shape a child's view of oral health for life. That's why our clinic is designed to be fun, engaging, and completely stress-free.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Kid-friendly waiting area with games and books",
                  "Tell-Show-Do approach to explain procedures simply",
                  "Parents are always welcome in the treatment room",
                  "Fun prizes and stickers after every successful visit"
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle2 className="w-6 h-6 text-teal-500 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <button className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-3 rounded-full font-bold transition-colors shadow-md">
                Learn About Pediatric Care
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Dentist Introduction */}
      <section id="team" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-sky-50 rounded-[3rem] p-8 md:p-12 lg:p-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full opacity-50 transform translate-x-1/2 -translate-y-1/2"></div>
            
            <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
              <div className="md:w-1/3">
                <img 
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                  alt="Dr. Sarah Jenkins" 
                  className="rounded-full w-64 h-64 object-cover border-8 border-white shadow-xl mx-auto"
                />
              </div>
              <div className="md:w-2/3 text-center md:text-left">
                <h2 className="text-3xl font-extrabold text-slate-800 mb-2">Meet Dr. Sarah</h2>
                <p className="text-sky-600 font-bold text-lg mb-6">Lead Dentist & Mom of Two</p>
                <p className="text-slate-600 text-lg mb-6 italic">
                  "As a mother myself, I treat every child who sits in my chair exactly how I would want my own children to be treated—with patience, kindness, and a lot of encouragement. My goal is for your family to actually look forward to coming to see us!"
                </p>
                <p className="text-slate-600 mb-8">
                  Dr. Sarah has over 10 years of experience specializing in family and pediatric dentistry. She loves making balloon animals and knows all the best jokes to get a real smile.
                </p>
                <button className="text-sky-600 font-bold hover:text-sky-700 flex items-center justify-center md:justify-start">
                  Read full bio <ChevronRight className="w-5 h-5 ml-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="reviews" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-4">Loved by Parents</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">Don't just take our word for it. Here's what families in our community have to say.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Emily R.",
                role: "Mom of a 4-year-old",
                text: "My son was terrified of the dentist after a bad experience elsewhere. Dr. Sarah was so patient and gentle. By the end of the visit, he was laughing and didn't want to leave!"
              },
              {
                name: "Michael T.",
                role: "Father of three",
                text: "Finally, a clinic where I can bring all three kids at once! The staff is incredibly accommodating, the waiting room is great, and the care is top-notch."
              },
              {
                name: "Jessica L.",
                role: "Patient for 5 years",
                text: "I started coming here for my kids, but now my husband and I are patients too. It's so convenient having one amazing dentist for the whole family."
              }
            ].map((review, index) => (
              <div key={index} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                </div>
                <p className="text-slate-600 mb-6 italic">"{review.text}"</p>
                <div>
                  <p className="font-bold text-slate-800">{review.name}</p>
                  <p className="text-sm text-slate-500">{review.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / Booking */}
      <section className="py-20 bg-sky-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6">Ready for a Brighter Smile?</h2>
          <p className="text-xl text-sky-100 mb-10">
            Join our dental family today. We're currently accepting new patients of all ages!
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="w-full sm:w-auto bg-white text-sky-600 hover:bg-slate-50 px-8 py-4 rounded-full font-bold text-lg transition-transform transform hover:scale-105 shadow-lg">
              Book Appointment Online
            </button>
            <span className="text-sky-200 font-medium">or call</span>
            <a href="tel:5551234567" className="text-2xl font-bold hover:text-sky-100 transition-colors">
              (555) 123-4567
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-800 text-slate-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center mb-4">
                <Smile className="h-8 w-8 text-sky-400" />
                <span className="ml-2 text-2xl font-bold text-white tracking-tight">
                  Sunny<span className="text-sky-400">Smiles</span>
                </span>
              </div>
              <p className="text-sm text-slate-400">
                Making dental visits fun, gentle, and stress-free for the whole family.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4">Contact Us</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center"><Phone className="w-4 h-4 mr-2 text-sky-400" /> (555) 123-4567</li>
                <li className="flex items-center"><MapPin className="w-4 h-4 mr-2 text-sky-400" /> 123 Family Way, Smile City</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4">Hours</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex justify-between"><span>Mon - Thu:</span> <span>8:00 AM - 5:00 PM</span></li>
                <li className="flex justify-between"><span>Friday:</span> <span>8:00 AM - 2:00 PM</span></li>
                <li className="flex justify-between"><span>Saturday:</span> <span>By Appointment</span></li>
                <li className="flex justify-between text-slate-500"><span>Sunday:</span> <span>Closed</span></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-sky-400 transition-colors">New Patients</a></li>
                <li><a href="#" className="hover:text-sky-400 transition-colors">Patient Forms</a></li>
                <li><a href="#" className="hover:text-sky-400 transition-colors">Insurance Info</a></li>
                <li><a href="#" className="hover:text-sky-400 transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-700 pt-8 text-sm text-center text-slate-500">
            &copy; {new Date().getFullYear()} SunnySmiles Family Dentistry. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
