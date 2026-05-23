export function todayKey(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function formatInterval(minutes) {
  if (minutes < 60) return `every ${minutes} min`;
  const h = minutes / 60;
  return h === 1 ? 'every 1 hour' : `every ${h} hours`;
}
