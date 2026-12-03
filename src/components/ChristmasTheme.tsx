'use client';

import { useEffect } from 'react';

const monthInSouthAfrica = new Intl.DateTimeFormat('en', {
  month: 'numeric',
  timeZone: 'Africa/Johannesburg',
});

// This edition runs for the first week of 2027 in Johannesburg (SAST).
const newYearStarts = Date.parse('2027-01-01T00:00:00+02:00');
const newYearEnds = Date.parse('2027-01-08T00:00:00+02:00');

export default function ChristmasTheme() {
  useEffect(() => {
    // Keep cached pages seasonal, including a tab left open over New Year.
    function refresh() {
      const now = Date.now();
      document.body.toggleAttribute('data-christmas', monthInSouthAfrica.format(now) === '12');
      document.body.toggleAttribute('data-new-year', now >= newYearStarts && now < newYearEnds);
    }

    function scheduleMidnight() {
      refresh();
      const next = new Date();
      next.setUTCHours(22, 0, 0, 0); // Midnight in South Africa.
      if (next.getTime() <= Date.now()) next.setUTCDate(next.getUTCDate() + 1);
      timer = window.setTimeout(scheduleMidnight, next.getTime() - Date.now());
    }

    let timer: number;
    scheduleMidnight();
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', refresh);
      document.body.removeAttribute('data-christmas');
      document.body.removeAttribute('data-new-year');
    };
  }, []);

  return null;
}
