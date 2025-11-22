import React from 'react';
import { Phone, Mail, MapPin, Clock, ArrowRight } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="bg-white">
      {/* CTA Banner */}
      <div className="bg-brand-800 relative overflow-hidden py-24">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
        <div className="container mx-auto px-6 text-center text-white relative z-10">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">Ready to Partner with Weeks?</h2>
          <p className="text-xl md:text-2xl opacity-90 mb-10 max-w-3xl mx-auto font-light leading-relaxed">
            Experience the difference that dedication, quality, and exceptional service make for your business.
          </p>
          <a href="tel:5867273535" className="inline-flex items-center gap-3 bg-white text-brand-900 px-12 py-5 font-bold text-lg rounded-full hover:bg-brand-50 transition-all shadow-brand-hard transform hover:-translate-y-1 hover:shadow-brand-glow">
            <span>Contact Us Today</span>
            <ArrowRight size={20} />
          </a>
        </div>
      </div>

      {/* Contact Info Grid */}
      <div className="container mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Info */}
          <div>
            <div className="mb-12">
                <span className="text-brand-600 font-bold tracking-[0.2em] uppercase text-sm">Get In Touch</span>
                <h3 className="text-4xl font-serif font-bold text-brand-950 mt-2">We'd Love to Hear from You</h3>
            </div>
            
            <div className="space-y-10">
              <div className="flex items-start gap-6 group">
                <div className="bg-brand-50 p-5 rounded-xl text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-colors duration-300 shadow-sm">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-900 text-lg mb-1">Phone</h4>
                  <p className="text-gray-600 mb-1 hover:text-brand-600 transition-colors"><a href="tel:5867273535">Office: (586) 727-3535</a></p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="bg-brand-50 p-5 rounded-xl text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-colors duration-300 shadow-sm">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-900 text-lg mb-1">Email</h4>
                  <p className="text-gray-600 mb-1 hover:text-brand-600 transition-colors"><a href="mailto:jobs@weeksfood.com">jobs@weeksfood.com</a></p>
                  <p className="text-gray-600 hover:text-brand-600 transition-colors"><a href="mailto:info@weeksfood.com">info@weeksfood.com</a></p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="bg-brand-50 p-5 rounded-xl text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-colors duration-300 shadow-sm">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-900 text-lg mb-1">Location</h4>
                  <p className="text-gray-600 leading-relaxed">
                    36901 Division Road<br />
                    Richmond, MI 48062
                  </p>
                </div>
              </div>

               <div className="flex items-start gap-6 group">
                <div className="bg-brand-50 p-5 rounded-xl text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-colors duration-300 shadow-sm">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-900 text-lg mb-1">Receiving Hours</h4>
                  <p className="text-gray-600 text-sm">
                    Monday: 2:00am to 4:00pm<br />
                    Tuesday-Friday: 3:00am to 4:00pm<br />
                    Saturday: 4:00am to 8:00am
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Map Visual */}
          <div className="h-full min-h-[500px] bg-gray-200 rounded-2xl overflow-hidden relative shadow-brand-hard border-4 border-white">
             <iframe 
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2931.667347891159!2d-82.7569!3d42.8059!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8824e1d8a8a8a8a9%3A0xabcdef1234567890!2sRichmond%2C%20MI!5e0!3m2!1sen!2sus!4v1600000000000!5m2!1sen!2sus" 
               width="100%" 
               height="100%" 
               style={{ border: 0 }} 
               allowFullScreen={false} 
               loading="lazy"
               title="Weeks Food Corp Location"
               className="absolute inset-0 w-full h-full grayscale-[30%] hover:grayscale-0 transition-all duration-700"
             ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;