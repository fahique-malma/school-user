import React from 'react';
import { Phone } from 'lucide-react';

const PHONE_NUMBER = '9448599689';
const WHATSAPP_NUMBER = '9880943425';

const buttonBaseClass =
  'group relative inline-flex h-12 w-12 items-center justify-center rounded-lg border shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAF7] sm:h-14 sm:w-14';

function Tooltip({ children }) {
  return (
    <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-md bg-[#17344E] px-2.5 py-1.5 text-[11px] font-semibold tracking-wide text-white opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 sm:block">
      {children}
    </span>
  );
}

function WhatsAppIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function FloatingContactButtons() {
  return (
    <div
      className="fixed right-4 bottom-4 z-40 flex flex-col gap-2.5 sm:right-6 sm:bottom-6"
      aria-label="Quick contact"
    >
      <a
        href={`tel:+91${PHONE_NUMBER}`}
        aria-label={`Call Stracey Memorial at ${PHONE_NUMBER}`}
        className={`${buttonBaseClass} border-[#C9A66B]/70 bg-gradient-to-br from-[#17344E] to-[#234E78] text-[#E8BC70] shadow-[0_8px_20px_rgba(23,52,78,0.28)] hover:from-[#234E78] hover:to-[#2F6593] focus-visible:ring-[#C9A66B]`}
      >
        <Tooltip>Call {PHONE_NUMBER}</Tooltip>
        <Phone className="h-5 w-5 sm:h-[22px] sm:w-[22px]" strokeWidth={2.2} aria-hidden="true" />
      </a>

      <a
        href={`https://wa.me/91${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with Stracey Memorial on WhatsApp at ${WHATSAPP_NUMBER}`}
        className={`${buttonBaseClass} border-[#C9A66B]/60 bg-gradient-to-br from-[#128C7E] to-[#1FA855] text-white shadow-[0_8px_20px_rgba(18,140,126,0.28)] hover:from-[#0F7A6E] hover:to-[#189547] focus-visible:ring-[#128C7E]`}
      >
        <Tooltip>WhatsApp {WHATSAPP_NUMBER}</Tooltip>
        <WhatsAppIcon className="h-6 w-6 sm:h-7 sm:w-7" />
      </a>
    </div>
  );
}
