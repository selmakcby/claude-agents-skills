import { Car, Truck, Star, Zap, Package, Users, Briefcase } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface CarCategory {
  name: string;
  price: string;
  passengers: number;
  luggage: number;
  Icon: LucideIcon;
}

const categories: CarCategory[] = [
  { name: "Ekonomik", price: "₺450/gün", passengers: 5, luggage: 2, Icon: Car },
  { name: "Kompakt", price: "₺550/gün", passengers: 5, luggage: 3, Icon: Car },
  { name: "SUV", price: "₺850/gün", passengers: 7, luggage: 4, Icon: Truck },
  { name: "Lüks", price: "₺1.400/gün", passengers: 5, luggage: 3, Icon: Star },
  { name: "Elektrikli", price: "₺750/gün", passengers: 5, luggage: 2, Icon: Zap },
  { name: "Ticari", price: "₺950/gün", passengers: 2, luggage: 8, Icon: Package },
];

export default function CarCategoryGrid() {
  return (
    <section className="bg-slate-50 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-slate-900 font-bold text-3xl md:text-4xl mb-3">
            Araç Kategorileri
          </h2>
          <p className="text-slate-500 text-lg">
            İhtiyacınıza en uygun aracı seçin
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <a
              key={cat.name}
              href="#"
              className="group flex flex-col items-center text-center gap-3 bg-white rounded-xl p-5 border border-slate-200 hover:border-amber-400 hover:shadow-lg motion-safe:hover:scale-105 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
            >
              <div className="w-16 h-16 rounded-full bg-amber-50 flex items-center justify-center">
                <cat.Icon className="w-7 h-7 text-amber-500" />
              </div>

              <p className="text-base font-semibold text-slate-900">{cat.name}</p>

              <div>
                <p className="text-xs text-slate-500">başlangıç</p>
                <p className="text-xl font-bold text-amber-600">{cat.price}</p>
              </div>

              <div className="flex items-center justify-center gap-3 text-slate-500 text-xs">
                <span className="flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" />
                  {cat.passengers}
                </span>
                <span className="flex items-center gap-1">
                  <Briefcase className="w-3.5 h-3.5" />
                  {cat.luggage}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
