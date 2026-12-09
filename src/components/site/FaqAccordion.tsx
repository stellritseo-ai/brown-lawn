import { ChevronDown } from "lucide-react";

export interface FaqItem {
  q: string;
  a: string;
}

export function FaqAccordion({
  faqs,
  groupName,
  cardClassName = "bg-white border border-slate-200",
}: {
  faqs: FaqItem[];
  groupName?: string;
  cardClassName?: string;
}) {
  return (
    <div className="space-y-3">
      {faqs.map((faq, idx) => (
        <details
          key={faq.q}
          name={groupName}
          open={idx === 0}
          className={`group rounded-2xl overflow-hidden transition shadow-2xs ${cardClassName}`}
        >
          <summary className="list-none [&::-webkit-details-marker]:hidden w-full text-left p-5 flex items-center justify-between gap-4 font-black text-sm sm:text-base text-[#111111] hover:text-[#2E7D32] transition-colors cursor-pointer select-none">
            <span>{faq.q}</span>
            <ChevronDown
              aria-hidden="true"
              className="w-5 h-5 text-[#D4AF37] shrink-0 transition-transform duration-300 group-open:rotate-180"
            />
          </summary>
          <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 font-medium leading-relaxed border-t border-slate-200/70 pt-3">
            {faq.a}
          </div>
        </details>
      ))}
    </div>
  );
}
