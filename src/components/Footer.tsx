import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Phone, MapPin } from 'lucide-react';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer id="contact" className="bg-[#2A1B14] text-[#F5EFE6] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start">
            <a href="#" className="mb-4">
              <Logo className="w-24 h-24" />
            </a>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-xl font-bold text-[#98B548] mb-6">{t.footer.contact}</h3>
            <ul className="space-y-4">
              <li className="flex items-center space-x-3 rtl:space-x-reverse text-[#D9C5B2] hover:text-[#F5EFE6] transition-colors">
                <Phone className="w-5 h-5 text-[#98B548]" />
                <a href={`tel:${t.footer.phone}`} dir="ltr">{t.footer.phone}</a>
              </li>
              <li className="flex items-center space-x-3 rtl:space-x-reverse text-[#D9C5B2] hover:text-[#F5EFE6] transition-colors">
                <MapPin className="w-5 h-5 text-[#98B548]" />
                <a href="https://maps.app.goo.gl/LrqwPmhzRzCMt1UT9" target="_blank" rel="noopener noreferrer">
                  {t.footer.address}
                </a>
              </li>
            </ul>
          </div>

          {/* Map */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-xl font-bold text-[#98B548] mb-6">{t.footer.location || 'موقعنا / Location'}</h3>
            <div className="w-full h-48 rounded-lg overflow-hidden">
              <iframe
                src="https://maps.google.com/maps?q=21.5583,39.1578&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Forever Young Clinics Location"
              ></iframe>
            </div>
          </div>
        </div>

        <div className="border-t border-[#4A3B32] pt-8 text-center text-[#D9C5B2] text-sm">
          <p>{t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
};
