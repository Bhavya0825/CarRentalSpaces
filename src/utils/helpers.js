export function formatCurrency(value) {
  return `₹${Number(value).toFixed(0)}`;
}

export function getAvailabilityStatus(availableSlots) {
  if (availableSlots === 0) return 'Full';
  if (availableSlots <= 4) return 'Limited';
  return 'Available';
}

export function buildMapUrl(latitude, longitude) {
  return `https://maps.google.com/maps?q=${latitude},${longitude}&z=15&output=embed`;
}
