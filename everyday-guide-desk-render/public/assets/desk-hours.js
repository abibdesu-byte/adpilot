export const EASTERN_HOURS = '11 AM–8 PM Eastern Time';
export const US_TIME_ZONES = [
  { id: 'America/New_York', label: 'Eastern', short: 'ET', example: 'New York, Miami', aliases: ['America/Detroit', 'America/Indiana/Indianapolis', 'America/Indiana/Marengo', 'America/Indiana/Petersburg', 'America/Indiana/Vevay', 'America/Indiana/Vincennes', 'America/Indiana/Winamac', 'America/Kentucky/Louisville', 'America/Kentucky/Monticello'] },
  { id: 'America/Chicago', label: 'Central', short: 'CT', example: 'Chicago, Dallas', aliases: ['America/Indiana/Knox', 'America/Indiana/Tell_City', 'America/Menominee', 'America/North_Dakota/Beulah', 'America/North_Dakota/Center', 'America/North_Dakota/New_Salem'] },
  { id: 'America/Denver', label: 'Mountain', short: 'MT', example: 'Denver, Salt Lake City', aliases: ['America/Boise'] },
  { id: 'America/Los_Angeles', label: 'Pacific', short: 'PT', example: 'Los Angeles, Seattle' },
  { id: 'America/Anchorage', label: 'Alaska', short: 'AKT', example: 'Anchorage, Juneau', aliases: ['America/Juneau', 'America/Metlakatla', 'America/Nome', 'America/Sitka', 'America/Yakutat'] },
  { id: 'Pacific/Honolulu', label: 'Hawaii', short: 'HST', example: 'Honolulu' },
  { id: 'America/Phoenix', label: 'Arizona (most areas)', short: 'MST', example: 'Phoenix, Tucson' },
  { id: 'America/Adak', label: 'Aleutian Islands', short: 'HT', example: 'Adak' },
  { id: 'America/Puerto_Rico', label: 'Atlantic', short: 'AST', example: 'Puerto Rico, U.S. Virgin Islands', aliases: ['America/St_Thomas'] },
  { id: 'Pacific/Pago_Pago', label: 'American Samoa', short: 'SST', example: 'Pago Pago' },
  { id: 'Pacific/Guam', label: 'Guam / Northern Mariana Islands', short: 'ChST', example: 'Guam, Saipan', aliases: ['Pacific/Saipan'] }
];

function dateParts(instant, timeZone, withTime = false) {
  const format = new Intl.DateTimeFormat('en-US', {
    timeZone, year: 'numeric', month: '2-digit', day: '2-digit',
    ...(withTime ? { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' } : {})
  });
  return Object.fromEntries(format.formatToParts(instant).filter(p => p.type !== 'literal').map(p => [p.type, Number(p.value)]));
}

function easternInstant(day, hour) {
  let ms = Date.UTC(day.year, day.month - 1, day.day, hour);
  const target = ms;
  for (let i = 0; i < 2; i++) {
    const parts = dateParts(new Date(ms), 'America/New_York', true);
    ms += target - Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute);
  }
  return new Date(ms);
}

function clock(instant, timeZone) {
  return new Intl.DateTimeFormat('en-US', { timeZone, hour: 'numeric', minute: '2-digit', hour12: true })
    .format(instant).replace(':00', '').replace(/[\u00a0\u202f]/g, ' ');
}

export function getDeskHours(now = new Date()) {
  const day = dateParts(now, 'America/New_York');
  const opens = easternInstant(day, 11);
  const closes = easternInstant(day, 20);
  const baseDay = Date.UTC(day.year, day.month - 1, day.day);
  const rows = US_TIME_ZONES.map(zone => {
    const localDay = dateParts(opens, zone.id);
    const dayShift = Math.round((Date.UTC(localDay.year, localDay.month - 1, localDay.day) - baseDay) / 86400000);
    const range = `${clock(opens, zone.id)}–${clock(closes, zone.id)}`;
    return { ...zone, range, dayShift, display: range + (dayShift === 1 ? ' (next day)' : dayShift === -1 ? ' (previous day)' : '') };
  });
  return {
    dateLabel: new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', month: 'long', day: 'numeric', year: 'numeric' }).format(opens),
    opens: opens.toISOString(), closes: closes.toISOString(), rows
  };
}

function canonicalZone(id) {
  try { return new Intl.DateTimeFormat('en-US', { timeZone: id }).resolvedOptions().timeZone; }
  catch { return id; }
}

export function findUSZone(id) {
  const canonical = canonicalZone(id);
  return US_TIME_ZONES.find(zone => [zone.id, ...(zone.aliases || [])].some(value => canonicalZone(value) === canonical));
}

if (typeof document !== 'undefined') {
  const section = document.querySelector('[data-desk-hours]');
  if (section) {
    const select = section.querySelector('select');
    const detected = findUSZone(Intl.DateTimeFormat().resolvedOptions().timeZone);
    select.value = detected?.id || US_TIME_ZONES[0].id;
    const refresh = () => {
      const hours = getDeskHours();
      const selected = hours.rows.find(row => row.id === select.value) || hours.rows[0];
      section.querySelector('[data-hours-date]').textContent = `Time-zone conversions for ${hours.dateLabel} (Eastern date).`;
      section.querySelector('[data-selected-hours]').textContent = `${selected.label}: ${selected.display}`;
      for (const row of hours.rows) section.querySelector(`[data-hours-zone="${row.id}"]`).textContent = row.display;
      for (const compact of document.querySelectorAll('[data-compact-hours]')) compact.textContent = `${selected.range} ${selected.short}`;
    };
    select.addEventListener('change', refresh);
    refresh();
    setInterval(refresh, 60_000);
  }
}
