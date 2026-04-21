import { Globe, Share2, Rss } from "lucide-react";

const quickLinks = ["Araçlar", "Lokasyonlar", "Rezervasyonlarım", "Fiyatlandırma"] as const;
const corporateLinks = ["Hakkımızda", "Kariyer", "Basın", "Blog"] as const;
const supportLinks = ["SSS", "İletişim", "Gizlilik Politikası", "Kullanım Koşulları"] as const;

const linkClass =
  "text-slate-400 hover:text-amber-400 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded";

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <p className="text-amber-500 font-bold text-xl mb-3">DriveEasy</p>
            <p className="text-slate-400 text-sm mb-4">
              Türkiye&apos;nin en güvenilir araç kiralama platformu.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#"
                aria-label="Sosyal medya"
                className="text-slate-400 hover:text-amber-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded"
              >
                <Globe className="w-5 h-5" />
              </a>
              <a
                href="#"
                aria-label="Paylaş"
                className="text-slate-400 hover:text-amber-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded"
              >
                <Share2 className="w-5 h-5" />
              </a>
              <a
                href="#"
                aria-label="Blog RSS"
                className="text-slate-400 hover:text-amber-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded"
              >
                <Rss className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <p className="text-white font-semibold text-sm mb-4">Hızlı Erişim</p>
            <ul className="flex flex-col gap-2" role="list">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a href="#" className={linkClass}>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-white font-semibold text-sm mb-4">Kurumsal</p>
            <ul className="flex flex-col gap-2" role="list">
              {corporateLinks.map((link) => (
                <li key={link}>
                  <a href="#" className={linkClass}>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-white font-semibold text-sm mb-4">Destek</p>
            <ul className="flex flex-col gap-2" role="list">
              {supportLinks.map((link) => (
                <li key={link}>
                  <a href="#" className={linkClass}>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-sm">
            © 2026 DriveEasy. Tüm hakları saklıdır.
          </p>
          <p className="text-slate-400 text-sm">Güvenli ödeme</p>
        </div>
      </div>
    </footer>
  );
}
