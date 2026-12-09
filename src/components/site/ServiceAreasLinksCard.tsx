import { Link } from "@tanstack/react-router";
import { MapPin, ArrowRight } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";

const MS_HUBS = [
  { name: "Horn Lake, MS (HQ)", slug: "horn-lake-ms" },
  { name: "Southaven, MS", slug: "southaven-ms" },
  { name: "Olive Branch, MS", slug: "olive-branch-ms" },
  { name: "Hernando, MS", slug: "hernando-ms" },
  { name: "Walls, MS", slug: "walls-ms" },
  { name: "Nesbit, MS", slug: "nesbit-ms" },
];

const TN_HUBS = [
  { name: "Memphis, TN", slug: "memphis-tn" },
  { name: "Collierville, TN", slug: "collierville-tn" },
  { name: "Germantown, TN", slug: "germantown-tn" },
  { name: "Cordova, TN", slug: "cordova-tn" },
];

const AR_HUBS = [{ name: "West Memphis, AR", slug: "west-memphis-ar" }];

export function ServiceAreasLinksCard({
  heading,
  description,
}: {
  heading: string;
  description: string;
}) {
  const { t } = useLanguage();

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#111111] text-white p-8 sm:p-12 border border-[#D4AF37]/30 shadow-2xl relative overflow-hidden">
          <div aria-hidden className="absolute -right-20 -top-20 w-80 h-80 bg-[#2E7D32]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="text-center max-w-3xl mx-auto relative z-10">
            <span className="text-xs font-black uppercase tracking-widest text-[#FFD54F] bg-white/10 px-3.5 py-1 rounded-full border border-white/20">
              {t("Local Service Areas", "Áreas de Servicio Locales")}
            </span>
            <h2 className="mt-4 text-2xl sm:text-3xl font-black text-white tracking-tight">
              {heading}
            </h2>
            <p className="mt-2 text-slate-300 text-xs sm:text-sm font-medium">
              {description}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-left relative z-10">
            <div className="p-5 rounded-2xl bg-white/10 border border-white/15">
              <div className="flex items-center gap-2 mb-3 pb-2 border-b border-white/15">
                <MapPin className="w-4 h-4 text-[#FFD54F]" />
                <h3 className="text-sm font-black text-[#FFD54F]">Mississippi (DeSoto County)</h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {MS_HUBS.map((city) => (
                  <Link
                    key={city.slug}
                    to={`/service-areas/${city.slug}` as any}
                    className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-[#2E7D32] text-[11px] font-bold text-slate-100 hover:text-[#FFD54F] transition-colors"
                  >
                    {city.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white/10 border border-white/15">
              <div className="flex items-center gap-2 mb-3 pb-2 border-b border-white/15">
                <MapPin className="w-4 h-4 text-[#FFD54F]" />
                <h3 className="text-sm font-black text-[#FFD54F]">Tennessee (Shelby County)</h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {TN_HUBS.map((city) => (
                  <Link
                    key={city.slug}
                    to={`/service-areas/${city.slug}` as any}
                    className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-[#2E7D32] text-[11px] font-bold text-slate-100 hover:text-[#FFD54F] transition-colors"
                  >
                    {city.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white/10 border border-white/15">
              <div className="flex items-center gap-2 mb-3 pb-2 border-b border-white/15">
                <MapPin className="w-4 h-4 text-[#FFD54F]" />
                <h3 className="text-sm font-black text-[#FFD54F]">Arkansas (Crittenden County)</h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {AR_HUBS.map((city) => (
                  <Link
                    key={city.slug}
                    to={`/service-areas/${city.slug}` as any}
                    className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-[#2E7D32] text-[11px] font-bold text-slate-100 hover:text-[#FFD54F] transition-colors"
                  >
                    {city.name}
                  </Link>
                ))}
              </div>
              <div className="mt-4 pt-3 border-t border-white/10">
                <Link
                  to="/service-areas"
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#FFD54F] hover:underline"
                >
                  <span>{t("Explore All Service Areas", "Ver Todas las Áreas de Servicio")}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
