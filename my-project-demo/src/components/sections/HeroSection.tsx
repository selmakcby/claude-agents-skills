import BookingForm from "@/components/booking/BookingForm";

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] bg-slate-950 flex items-center">
      <div className="absolute inset-0 bg-slate-800">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 to-slate-950" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 w-full">
        <div className="max-w-3xl">
          <span className="inline-block bg-slate-700 text-amber-400 rounded-full px-3 py-1 text-xs font-medium mb-6">
            Türkiye&apos;nin En Güvenilir Araç Kiralama Hizmeti
          </span>

          <h1 className="text-white font-extrabold text-4xl lg:text-6xl text-center lg:text-left leading-tight mb-4">
            Hayalinizdeki Araca Hemen Kavuşun
          </h1>

          <p className="text-slate-300 text-lg text-center lg:text-left mb-8">
            Türkiye genelinde 50+ lokasyon, 1000+ araç seçeneği, 7/24 müşteri desteği.
          </p>
        </div>

        <div className="mt-8">
          <BookingForm />
        </div>
      </div>
    </section>
  );
}
