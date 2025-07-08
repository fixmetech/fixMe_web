import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white text-sm">
      <div className="py-6 px-4 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        
        {/* Brand Info */}
        <div>
          <div className="flex items-center mb-2">
            <div className="bg-blue-600 text-white px-2 py-1 rounded-lg mr-2 font-bold text-xl">Fix</div>
            <span className="text-2xl font-bold">Me</span>
          </div>
          <p className="text-gray-400 max-w-xs">
            Reliable repair solutions for your home and vehicle. Trusted. Fast. Easy.
          </p>
        </div>

        {/* Contact on the Right */}
        <div className="text-gray-400">
          <h4 className="text-white font-semibold mb-3">Contact</h4>
          <ul className="space-y-2">
            <li className="flex items-center">
              <Phone className="w-4 h-4 mr-2" /> (555) 123-4567
            </li>
            <li className="flex items-center">
              <Mail className="w-4 h-4 mr-2" /> support@fixme.com
            </li>
            <li className="flex items-center">
              <MapPin className="w-4 h-4 mr-2" /> Metro City, ST
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Note */}
      <div className="border-t border-gray-800 py-3 text-center text-gray-500 text-xs">
        © 2024 FixMe. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
