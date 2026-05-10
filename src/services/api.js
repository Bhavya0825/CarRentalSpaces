import axios from 'axios';

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:5000/api';

const api = axios.create({
  baseURL: apiBaseUrl,
  headers: {
    'Content-Type': 'application/json'
  }
});

export async function fetchSpaces() {
  const response = await api.get('/spaces');
  return response.data.spaces || [];
}

export async function fetchNearbySpaces(latitude, longitude, radius = 50) {
  const response = await api.get('/spaces/nearby', {
    params: { latitude, longitude, radius }
  });
  return response.data.nearby || [];
}

export async function addSpace(spaceData) {
  const response = await api.post('/spaces', spaceData);
  return response.data.space;
}

export async function createBooking(bookingData) {
  const response = await api.post('/bookings', bookingData);
  return response.data.booking;
}

export async function fetchBookings() {
  const response = await api.get('/bookings');
  return response.data.bookings || [];
}

export async function cancelBooking(id) {
  const response = await api.delete(`/bookings/${id}`);
  return response.data;
}
