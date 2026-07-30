import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';

// أيقونات مخصصة لفيسبوك وإنستجرام
const FacebookIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" />
  </svg>
);

const InstagramIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const links = [
    { label: 'قيمنا', href: '#programs' },
    { label: 'الفوائد', href: '#benefits' },
    { label: 'المكتبة الرقمية', href: '#products' },
    { label: 'الأسعار', href: '#pricing' },
    { label: 'الأسئلة', href: '#faq' },
  ];

  const socialButtons = [
    {
      icon: FacebookIcon,
      label: 'تابعنا على Facebook',
      href: 'https://www.facebook.com/csaraesawi',
    },
    {
      icon: InstagramIcon,
      label: 'تابعنا على Instagram',
      href: 'https://www.instagram.com/csara_esawii',
    },
  ];

  return (
    <footer className="bg-onyx-900 text-onyx-100 border-t border-gold-500/10" style={{ direction: 'rtl' }}>
      <div className="px-4 sm:px-6 lg:px-8 py-14">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col items-center text-center gap-8 pb-10 mb-10 border-b border-gold-500/10"
          >
            {/* Logo & name */}
            <div className="flex flex-col items-center gap-4">
              <img
                src="/logo.png"
                alt="أكاديمية سارة العيسوي"
                className="w-16 h-16 object-cover rounded-full border border-gold-500/40"
              />
              <div>
                <div className="font-display font-bold text-gold-gradient text-lg mb-1">
                  أكاديمية سارة العيسوي
                </div>
                <p className="text-onyx-100/50 text-sm max-w-md">
                  مدربة معتمدة دولياً متخصصة في الجمباز والمرونة للأطفال
                </p>
              </div>
            </div>

            {/* Social CTA Buttons */}
            <div className="w-full max-w-lg">
              <p className="text-onyx-100/60 text-sm mb-4">تابعينا على السوشيال ميديا</p>
              <div className="flex flex-col sm:flex-row justify-center items-stretch gap-3">
                {socialButtons.map((btn, index) => (
                  <motion.a
                    key={index}
                    href={btn.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-gold-300 to-gold-600 text-onyx-900 font-bold text-sm shadow-lg shadow-gold-500/10 hover:shadow-gold-500/30 transition-all duration-300 flex-1 sm:flex-initial"
                  >
                    <btn.icon className="w-4 h-4" />
                    {btn.label}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Nav links */}
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-onyx-100/60 hover:text-gold-500 transition-colors duration-300 text-sm"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Contact */}
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm">
              <a
                href="tel:+201095937515"
                className="flex items-center gap-2 text-onyx-100/60 hover:text-gold-500 transition-colors duration-300"
              >
                <Phone className="w-4 h-4" />
                +20 109 593 7515
              </a>
              <a
                href="mailto:info@saraessawy.com"
                className="flex items-center gap-2 text-onyx-100/60 hover:text-gold-500 transition-colors duration-300"
              >
                <Mail className="w-4 h-4" />
                info@saraessawy.com
              </a>
              <span className="flex items-center gap-2 text-onyx-100/60">
                <MapPin className="w-4 h-4" />
                مصر
              </span>
            </div>

            {/* Compact Social Icons */}
            <div className="flex items-center gap-3">
              {socialButtons.map((item, index) => (
                <motion.a
                  key={index}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 rounded-full border border-gold-500/30 flex items-center justify-center text-gold-400 hover:bg-gradient-to-r hover:from-gold-300 hover:to-gold-600 hover:text-onyx-900 hover:border-transparent transition-all duration-300"
                >
                  <item.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <div className="text-center text-onyx-100/40 text-xs">
            © {currentYear} Sara Al-Essawy Academy. جميع الحقوق محفوظة.
          </div>
        </div>
      </div>
    </footer>
  );
}
