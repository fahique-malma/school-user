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

function AnnouncementGroup({ duplicate = false }) {
  return (
    <div
      className="announcement-marquee-group flex shrink-0 items-center gap-8 whitespace-nowrap pr-8"
      aria-hidden={duplicate || undefined}
    >
      {ANNOUNCEMENTS.map((announcement) => (
        <span key={announcement.id} className="inline-flex items-center gap-2">
          <GraduationCap className="h-4 w-4 shrink-0 text-[#C9A66B]" aria-hidden="true" />
          <span
            className={
              announcement.highlighted
                ? 'font-extrabold tracking-[0.14em] text-[#F4D28A]'
                : 'font-medium tracking-wide'
            }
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
      className="relative flex min-h-[38px] items-center border-b border-white/15 bg-[#234E78] py-1.5 pl-3 pr-10 text-white sm:pr-12"
    >
      <div className="announcement-marquee-window min-w-0 flex-1 overflow-hidden">
        <div className="announcement-marquee-track flex w-max" aria-live="off">
          <AnnouncementGroup />
          <AnnouncementGroup duplicate />
        </div>
      </div>

      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss announcement"
        className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-white/75 transition-colors hover:bg-white/10 hover:text-white sm:right-4"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
