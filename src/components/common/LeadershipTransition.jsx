import React from 'react';
import logo from '../../assets/images/logo.webp';

function Diamond({ className = '' }) {
  return (
    <span
      className={`block h-2 w-2 shrink-0 rotate-45 border border-[#C9A66B] bg-[#FBF7EE] shadow-[0_0_10px_rgba(201,166,107,0.45)] ${className}`}
    />
  );
}

export default function LeadershipTransition({ from = '#FFFFFF', to = '#FAF8F3' }) {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-28 w-full select-none items-center justify-center overflow-hidden sm:h-32"
      style={{ background: `linear-gradient(180deg, ${from} 0%, #F7F0E4 50%, ${to} 100%)` }}
    >
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute left-1/2 top-1/2 h-44 w-[720px] max-w-[96vw] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-90 blur-2xl"
          style={{
            backgroundImage:
              'radial-gradient(ellipse at center, rgba(201,166,107,0.24) 0%, rgba(201,166,107,0.07) 45%, transparent 72%)',
          }}
        />
        <span className="leadership-pulse-ring absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#C9A66B]/25 sm:h-28 sm:w-28" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1120px] items-center justify-center px-5">
        <div className="relative flex h-px flex-1 items-center overflow-hidden">
          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-[#C9A66B]/45 to-[#C9A66B]/90" />
          <span className="leadership-shimmer absolute left-0 top-0 h-px w-1/4 bg-gradient-to-r from-transparent via-white to-transparent" />
        </div>
        <Diamond className="mx-2.5 sm:mx-3" />

        <div className="relative mx-1 flex h-16 w-16 shrink-0 items-center justify-center sm:h-20 sm:w-20">
          <svg
            viewBox="0 0 100 100"
            className="leadership-orbit absolute inset-0 h-full w-full text-[#C9A66B]"
            fill="none"
          >
            <circle
              cx="50"
              cy="50"
              r="46"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeDasharray="3 7"
              strokeLinecap="round"
            />
            <circle cx="50" cy="50" r="38" stroke="currentColor" strokeOpacity="0.35" strokeWidth="0.8" />
          </svg>
          <span className="leadership-pulse-ring absolute inset-2 rounded-full bg-[#C9A66B]/15" />
          <div className="leadership-float relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border-2 border-[#C9A66B] bg-white shadow-[0_8px_22px_rgba(23,52,78,0.22)] sm:h-14 sm:w-14">
            <img
              src={logo}
              alt=""
              loading="lazy"
              decoding="async"
              className="h-full w-full object-contain p-1"
            />
          </div>
        </div>

        <Diamond className="mx-2.5 sm:mx-3" />
        <div className="relative flex h-px flex-1 items-center overflow-hidden">
          <span className="absolute inset-0 bg-gradient-to-l from-transparent via-[#C9A66B]/45 to-[#C9A66B]/90" />
          <span className="leadership-shimmer-reverse absolute left-0 top-0 h-px w-1/4 bg-gradient-to-l from-transparent via-white to-transparent" />
        </div>
      </div>
    </div>
  );
}
