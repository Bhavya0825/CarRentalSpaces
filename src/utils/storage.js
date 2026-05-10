const SPACE_KEY = 'car-rental-spaces';
const BOOKING_KEY = 'car-rental-bookings';
const FAVORITE_KEY = 'car-rental-favorites';
const RECENT_KEY = 'car-rental-recent';
const PREF_KEY = 'car-rental-preferences';

export function getSavedSpaces() {
  return JSON.parse(localStorage.getItem(SPACE_KEY) || 'null') || [];
}

export function setSavedSpaces(spaces) {
  localStorage.setItem(SPACE_KEY, JSON.stringify(spaces));
}

export function getSavedBookings() {
  return JSON.parse(localStorage.getItem(BOOKING_KEY) || 'null') || [];
}

export function setSavedBookings(bookings) {
  localStorage.setItem(BOOKING_KEY, JSON.stringify(bookings));
}

export function getFavorites() {
  return JSON.parse(localStorage.getItem(FAVORITE_KEY) || 'null') || [];
}

export function toggleFavorite(spaceId) {
  const favorites = getFavorites();
  const updated = favorites.includes(spaceId)
    ? favorites.filter((id) => id !== spaceId)
    : [...favorites, spaceId];
  localStorage.setItem(FAVORITE_KEY, JSON.stringify(updated));
  return updated;
}

export function getRecentViews() {
  return JSON.parse(localStorage.getItem(RECENT_KEY) || 'null') || [];
}

export function addRecentView(space) {
  const recent = getRecentViews();
  const filtered = recent.filter((item) => item.id !== space.id);
  const updated = [space, ...filtered].slice(0, 6);
  localStorage.setItem(RECENT_KEY, JSON.stringify(updated));
  return updated;
}

export function getPreferences() {
  return JSON.parse(localStorage.getItem(PREF_KEY) || 'null') || {};
}

export function setPreferences(prefs) {
  localStorage.setItem(PREF_KEY, JSON.stringify(prefs));
}
