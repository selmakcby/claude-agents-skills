import { Headphones, RotateCcw, Gauge, Shield } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Tile {
  Icon: LucideIcon;
  title: string;
  description: string;
}

const tiles: Tile[] = [
  {
    Icon: Headphones,
    title: "7/24 Destek",
    description: "Gün içinde veya gece yarısı, her an yanınızdayız.",
  },
  {
    Icon: RotateCcw,
    title: "Ücretsiz İptal",
    description: "48 saat öncesine kadar ücretsiz iptal garantisi.",
  },
  {
    Icon: Gauge,
    title: "Sınırsız Kilometre",
    description: "Seçili araçlarda kilometre kısıtı olmadan özgürce sürün.",
  },
  {
    Icon: Shield,
    title: "Tam Sigorta",
    description: "Her araç tam kasko ve trafik sigortası ile teslim edilir.",
  },
];

export default function WhyUsSection() {
  return (
    <section className="bg-slate-950 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-white font-bold text-3xl md:text-4xl mb-3">
            Neden DriveEasy?
          </h2>
          <p className="text-slate-400 text-lg">
            Güvenilir, hızlı ve uygun fiyatlı araç kiralama deneyimi
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tiles.map((tile) => (
            <div
              key={tile.title}
              className="bg-slate-800 hover:bg-slate-700 rounded-lg p-6 flex flex-col items-center text-center gap-3 transition-colors"
            >
              <div className="w-14 h-14 rounded-full bg-amber-500/10 flex items-center justify-center">
                <tile.Icon className="w-6 h-6 text-amber-400" />
              </div>
              <p className="text-white font-semibold">{tile.title}</p>
              <p className="text-slate-400 text-sm">{tile.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
