interface City {
  name: string;
  gradientFrom: string;
  gradientTo: string;
  badge: string;
}

const cities: City[] = [
  { name: "İstanbul", gradientFrom: "from-slate-800", gradientTo: "to-slate-600", badge: "50+ Araç" },
  { name: "Ankara", gradientFrom: "from-slate-700", gradientTo: "to-slate-500", badge: "30+ Araç" },
  { name: "İzmir", gradientFrom: "from-blue-800", gradientTo: "to-blue-600", badge: "25+ Araç" },
  { name: "Antalya", gradientFrom: "from-orange-800", gradientTo: "to-amber-600", badge: "20+ Araç" },
  { name: "Bodrum", gradientFrom: "from-cyan-800", gradientTo: "to-cyan-600", badge: "15+ Araç" },
  { name: "Bursa", gradientFrom: "from-emerald-800", gradientTo: "to-emerald-600", badge: "18+ Araç" },
];

export default function DestinationsSection() {
  return (
    <section className="bg-slate-50 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-slate-950 font-bold text-3xl md:text-4xl mb-3">
            Popüler Lokasyonlar
          </h2>
          <p className="text-slate-500 text-lg">
            En çok tercih edilen şehirlerimizden birini seçin
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {cities.map((city) => (
            <a
              key={city.name}
              href="#"
              className={`group relative overflow-hidden rounded-xl h-36 bg-gradient-to-br ${city.gradientFrom} ${city.gradientTo} flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2`}
            >
              <span className="absolute top-2 left-2 bg-amber-500 text-slate-950 text-xs font-bold rounded px-2 py-1 z-10">
                {city.badge}
              </span>

              <span className="text-white font-bold text-lg z-10 relative">
                {city.name}
              </span>

              <div className="absolute inset-0 bg-slate-950/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-3">
                <span className="text-white text-sm font-medium">
                  Araçları Gör →
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
