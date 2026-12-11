const HealthWeek = (() => {
  const moscow = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Moscow', year: 'numeric', month: '2-digit', day: '2-digit'
  });
  function today(now = new Date()) {
    const parts = Object.fromEntries(moscow.formatToParts(now).map(({type, value}) => [type, value]));
    return `${parts.year}-${parts.month}-${parts.day}`;
  }
  function add(date, offset) {
    const day = new Date(date + 'T00:00:00Z');
    day.setUTCDate(day.getUTCDate() + offset);
    return day.toISOString().slice(0, 10);
  }
  function monday(date) {
    const weekday = new Date(date + 'T00:00:00Z').getUTCDay();
    return add(date, -((weekday + 6) % 7));
  }
  return {today, add, monday, days: start => Array.from({length: 7}, (_, i) => add(start, i))};
})();
