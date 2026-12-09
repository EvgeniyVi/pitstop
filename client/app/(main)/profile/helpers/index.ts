import moment from "moment";

export function getInitials(name?: string) {
  if (!name) return '—';
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
}

export function formatDate(dateString?: string) {
  if (!dateString) return '—';
  return moment(dateString).format('DD.MM.YYYY HH:mm');
}