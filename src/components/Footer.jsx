import React from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Emergency Banner */}
      <div className="bg-red-600 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center mb-2 md:mb-0">
              <Phone className="h-5 w-5 mr-2" />
              <span className="font-semibold">Emergency 24/7 Hotline:</span>
            </div>
            <div className="flex items-center space-x-6">
              <a href="tel:555-911-4357" className="text-xl font-bold hover:underline">
                (555) 911-HELP
              </a>
              <button className="bg-white text-red-600 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                Live Chat
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-1">
              <div className="flex items-center mb-6">
                <div className="bg-blue-600 text-white p-2 rounded-lg mr-3">
                  <span className="font-bold text-xl">Fix</span>
                </div>
                <span className="font-bold text-2xl text-white">FixMe</span>
              </div>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Professional repair services for your vehicle and home. Licensed, insured, and available 24/7 
                throughout the metropolitan area.
              </p>
              <div className="flex space-x-4">
                <button className="bg-blue-600 hover:bg-blue-700 p-2 rounded-lg transition-colors">
                  <MessageCircle className="h-5 w-5" />
                </button>
                <button className="bg-green-600 hover:bg-green-700 p-2 rounded-lg transition-colors">
                  <Phone className="h-5 w-5" />
                </button>
                <button className="bg-purple-600 hover:bg-purple-700 p-2 rounded-lg transition-colors">
                  <Mail className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-lg font-semibold mb-6">Services</h3>
              <ul className="space-y-3 text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">Roadside Assistance</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Vehicle Repairs</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Plumbing Services</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Electrical Work</a></li>
                <li><a href="#" className="hover:text-white transition-colors">HVAC Services</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Appliance Repair</a></li>
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
              <ul className="space-y-3 text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">How It Works</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Coverage Areas</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Become a Technician</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Support Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms & Conditions</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-semibold mb-6">Contact</h3>
              <div className="space-y-4 text-gray-300">
                <div className="flex items-start">
                  <Phone className="h-5 w-5 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-medium text-white">Emergency: (555) 911-HELP</div>
                    <div>General: (555) 123-4567</div>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Mail className="h-5 w-5 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <div>support@fixme.com</div>
                    <div>emergency@fixme.com</div>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <MapPin className="h-5 w-5 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    123 Service Center Blvd<br />
                    Metro City, ST 12345
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Clock className="h-5 w-5 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-medium text-white">Emergency: 24/7</div>
                    <div>Office: Mon-Fri 8AM-6PM</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-gray-400 mb-4 md:mb-0">
              © 2024 FixMe. All rights reserved. Licensed, Bonded & Insured.
            </div>
            <div className="flex space-x-6 text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;