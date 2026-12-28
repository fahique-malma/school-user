import React, { useState } from 'react';
import { GraduationCap, X } from 'lucide-react';

const ANNOUNCEMENTS = [
  { id: 'admissions', text: 'Admissions Open for the Academic Year 2027–28.' },
  { id: 'motto', text: 'FAITH, TOIL, UNITY', highlighted: true },
  {
    id: 'welcome',
    text: 'Welcome to Stracey Memorial – Building Bright Futures Through Quality Education!'
  }
];

// Each half of the track repeats the group enough times to exceed wide screens,
// so the -50% translate loops without any blank gap or visible jump.
const COPIES_PER_HALF = 4;

function AnnouncementGroup({ duplicate = false }) {
  return (
    <div
      className="announcement-marquee-group flex shrink-0 items-center gap-6 whitespace-nowrap pr-6"
      aria-hidden={duplicate || undefined}
    >
      {ANNOUNCEMENTS.map((announcement) => (
        <span key={announcement.id} className="inline-flex items-center gap-1.5">
          <GraduationCap className="h-3 w-3 shrink-0 text-[#C9A66B]" aria-hidden="true" />
          <span
            className={`font-serif text-[11px] leading-tight sm:text-[12.5px] ${
              announcement.highlighted
                ? 'tracking-[0.07em] text-[#F4D28A]'
                : 'tracking-[0.015em]'
            }`}
          >
            {announcement.text}
          </span>
        </span>
      ))}
    </div>
  );
}

export default function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      role="region"
      aria-label="School announcements"
      className="relative flex min-h-[28px] items-center border-b border-white/15 bg-[#234E78] py-0.5 pl-3 pr-9 text-white sm:min-h-[30px] sm:pr-11"
    >
      <div className="announcement-marquee-window min-w-0 flex-1 overflow-hidden">
        <div className="announcement-marquee-track flex w-max" aria-live="off">
          {Array.from({ length: COPIES_PER_HALF * 2 }, (_, index) => (
            <AnnouncementGroup key={index} duplicate={index > 0} />
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss announcement"
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-white/75 transition-colors hover:bg-white/10 hover:text-white sm:right-3"
      >
        <X className="h-3 w-3" />
      </button>
    </div>
  );
}
