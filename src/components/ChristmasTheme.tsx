'use client';

import { useEffect } from 'react';

const monthInSouthAfrica = new Intl.DateTimeFormat('en', {
  month: 'numeric',
  timeZone: 'Africa/Johannesburg',
});

export default function ChristmasTheme() {
  useEffect(() => {
    // Keep cached pages seasonal, including a tab left open over New Year.
    function refresh() {
      document.body.toggleAttribute('data-christmas', monthInSouthAfrica.format(new Date()) === '12');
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
    };
  }, []);

  return null;
}
