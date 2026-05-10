import { useEffect, useMemo, useState } from 'react';
import { fetchNearbySpaces, fetchSpaces, createBooking } from '../services/api.js';
import { addRecentView, getFavorites, getSavedSpaces, setSavedSpaces, toggleFavorite, getSavedBookings, setSavedBookings } from '../utils/storage.js';
import { formatCurrency, getAvailabilityStatus, buildMapUrl } from '../utils/helpers.js';
import FilterPanel from '../components/FilterPanel.jsx';
import SearchBar from '../components/SearchBar.jsx';
import RentalCard from '../components/RentalCard.jsx';
import BookingModal from '../components/BookingModal.jsx';
import Loader from '../components/Loader.jsx';
import Toast from '../components/Toast.jsx';

const initialFilters = { price: 500, rating: 0, distance: 50, sort: 'closest' };

function getDistanceKm(lat1, lon1, lat2, lon2) {
  const toRad = (value) => (value * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.asin(Math.sqrt(a));
  return 6371 * c;
}

export default function NearbyPage() {
  const [spaces, setSpaces] = useState([]);
  const [currentLocation, setCurrentLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSpace, setSelectedSpace] = useState(null);
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState(initialFilters);
  const [toast, setToast] = useState(null);
  const [favorites, setFavorites] = useState(getFavorites());
  const [bookingLoading, setBookingLoading] = useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        const saved = getSavedSpaces();
        const spacesFromApi = await fetchSpaces();
        const mergedSpaces = [...spacesFromApi];
        saved.forEach((localSpace) => {
          if (!mergedSpaces.find((space) => space.id === localSpace.id)) {
            mergedSpaces.push(localSpace);
          }
        });
        setSavedSpaces(mergedSpaces);
      } catch (error) {
        console.warn('Unable to sync spaces from backend', error);
      }
    }

    loadData();
  }, []);

  useEffect(() => {
    if (!navigator.geolocation) {
      setCurrentLocation({ latitude: 17.4474, longitude: 78.3918 }); // Default: Hyderabad (near sample data)
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCurrentLocation({ latitude: position.coords.latitude, longitude: position.coords.longitude });
      },
      () => {
        // Silently fallback to default location without showing error
        setCurrentLocation({ latitude: 17.4474, longitude: 78.3918 }); // Default: Hyderabad (near sample data)
      },
      { enableHighAccuracy: false, timeout: 5000 }
    );
  }, []);

  useEffect(() => {
    async function fetchNearby() {
      if (!currentLocation) return;
      setLoading(true);
      try {
        const serverNearby = await fetchNearbySpaces(currentLocation.latitude, currentLocation.longitude, filters.distance);
        const localSpaces = getSavedSpaces().filter((space) => !serverNearby.some((item) => item.id === space.id));
        const localNearby = localSpaces
          .map((space) => ({
            ...space,
            distance: Number(getDistanceKm(currentLocation.latitude, currentLocation.longitude, space.latitude, space.longitude).toFixed(2))
          }))
          .filter((space) => space.distance <= filters.distance);

        const merged = [...serverNearby, ...localNearby].map((space) => ({...space, availableSlots: space.availableSlots ?? 0 }));
        setSpaces(merged);
      } catch (error) {
        setToast({ type: 'error', message: 'Failed to load nearby spaces' });
      } finally {
        setLoading(false);
      }
    }

    fetchNearby();
  }, [currentLocation, filters.distance]);

  const filteredSpaces = useMemo(() => {
    const queryLower = query.toLowerCase();
    return spaces
      .filter((space) => {
        const matchesQuery = [space.name, space.address, space.city, space.owner]
          .filter(Boolean)
          .some((text) => text.toLowerCase().includes(queryLower));
        const meetsPrice = space.pricePerHour <= filters.price;
        const meetsRating = space.rating >= filters.rating;
        const meetsDistance = space.distance <= filters.distance;
        return matchesQuery && meetsPrice && meetsRating && meetsDistance;
      })
      .sort((a, b) => {
        if (filters.sort === 'cheapest') return a.pricePerHour - b.pricePerHour;
        if (filters.sort === 'highestRated') return b.rating - a.rating;
        return a.distance - b.distance;
      });
  }, [filters, query, spaces]);

  async function handleBooking(values) {
    if (!selectedSpace) return;
    setBookingLoading(true);
    try {
      const bookingData = {
        spaceId: selectedSpace.id,
        spaceName: selectedSpace.name,
        ...values
      };
      const booking = await createBooking(bookingData);
      const existingBookings = getSavedBookings();
      setSavedBookings([booking, ...existingBookings]);
      const updatedSpaces = getSavedSpaces().map((space) => {
        if (space.id === selectedSpace.id) {
          return { ...space, availableSlots: Math.max(0, space.availableSlots - 1) };
        }
        return space;
      });
      setSavedSpaces(updatedSpaces);
      setSpaces((list) => list.map((space) => space.id === selectedSpace.id ? { ...space, availableSlots: Math.max(0, space.availableSlots - 1) } : space));
      setToast({ type: 'success', message: 'Booking confirmed successfully' });
      setSelectedSpace(null);
    } catch (error) {
      setToast({ type: 'error', message: 'Unable to complete booking' });
    } finally {
      setBookingLoading(false);
    }
  }

  function handleToggleFavorite(spaceId) {
    const updated = toggleFavorite(spaceId);
    setFavorites(updated);
    setToast({ type: 'success', message: updated.includes(spaceId) ? 'Added to favorites' : 'Removed from favorites' });
  }

  function handleOpenBooking(space) {
    addRecentView(space);
    setSelectedSpace(space);
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <section className="rounded-[32px] border border-slate-800/70 bg-slate-900/80 p-6 shadow-glass">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-slate-100 sm:text-4xl">Nearby Rental Spaces</h1>
            <p className="mt-3 max-w-2xl text-slate-400">
              Use your current location to view the most suitable car rental parking spaces with availability and booking support.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <span className="rounded-3xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm text-slate-300">Location status: {currentLocation ? 'Detected' : 'Waiting...'}</span>
            <span className="rounded-3xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm text-slate-300">{filteredSpaces.length} spaces found</span>
          </div>
        </div>
      </section>

      <section className="grid gap-6">
        <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
          <SearchBar query={query} onChange={setQuery} />
          <FilterPanel filters={filters} onChange={setFilters} onSortChange={(sort) => setFilters((prev) => ({ ...prev, sort }))} />
        </div>

        {currentLocation && (
          <div className="rounded-[32px] border border-slate-800/70 bg-slate-950/80 p-4 shadow-glass">
            <h2 className="text-lg font-semibold text-slate-100">Your current location</h2>
            <div className="mt-4 aspect-[3/1] overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/80">
              <iframe
                title="Nearby map"
                className="h-full w-full"
                src={buildMapUrl(currentLocation.latitude, currentLocation.longitude)}
                loading="lazy"
              />
            </div>
          </div>
        )}
      </section>

      {loading ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="animate-pulse rounded-[32px] border border-slate-800/70 bg-slate-900/80 p-5" />
          ))}
        </div>
      ) : filteredSpaces.length ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredSpaces.map((space) => (
            <RentalCard
              key={space.id}
              space={space}
              isFavorite={favorites.includes(space.id)}
              onToggleFavorite={handleToggleFavorite}
              onBook={handleOpenBooking}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-[32px] border border-slate-800/70 bg-slate-900/80 p-10 text-center text-slate-400 shadow-glass">
          <p className="text-lg text-slate-100">No spaces found with your filters.</p>
          <p className="mt-2">Try changing the radius, price limit, or rating to expand results.</p>
        </div>
      )}

      <BookingModal
        open={Boolean(selectedSpace)}
        onClose={() => setSelectedSpace(null)}
        space={selectedSpace}
        onSubmit={handleBooking}
        loading={bookingLoading}
      />

      {toast && <Toast type={toast.type} message={toast.message} />}
    </div>
  );
}
