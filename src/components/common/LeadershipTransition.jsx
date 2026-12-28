import React from 'react';

export default function LeadershipTransition({ from = '#FFFFFF', to = '#FAF8F3' }) {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-20 w-full select-none items-center justify-center overflow-hidden sm:h-24"
      style={{ background: `linear-gradient(180deg, ${from} 0%, #F7F0E4 50%, ${to} 100%)` }}
    >
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute left-1/2 top-1/2 h-32 w-[640px] max-w-[92vw] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-90 blur-2xl"
          style={{
            backgroundImage:
              'radial-gradient(ellipse at center, rgba(201,166,107,0.22) 0%, rgba(201,166,107,0.06) 45%, transparent 72%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1040px] items-center justify-center gap-3 px-6 sm:gap-4">
        <div className="relative h-px flex-1 overflow-hidden bg-gradient-to-r from-transparent via-[#C9A66B]/45 to-[#C9A66B]/85">
          <span className="leadership-beam absolute left-0 top-0 h-px w-1/3 bg-gradient-to-r from-transparent via-white to-transparent" />
        </div>

        <span className="relative flex h-4 w-4 shrink-0 items-center justify-center">
          <span className="leadership-diamond block h-2.5 w-2.5 rotate-45 border border-[#C9A66B] bg-[#FBF7EE]" />
        </span>

        <div className="relative h-px flex-1 overflow-hidden bg-gradient-to-l from-transparent via-[#C9A66B]/45 to-[#C9A66B]/85">
          <span className="leadership-beam-reverse absolute left-0 top-0 h-px w-1/3 bg-gradient-to-l from-transparent via-white to-transparent" />
        </div>
      </div>
    </div>
  );
}
