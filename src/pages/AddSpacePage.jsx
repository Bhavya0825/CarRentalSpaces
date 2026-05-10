import { useState } from 'react';
import { addSpace } from '../services/api.js';
import { getSavedSpaces, setSavedSpaces } from '../utils/storage.js';
import Toast from '../components/Toast.jsx';
import { useNavigate } from 'react-router-dom';

const initialState = {
  name: '',
  owner: '',
  address: '',
  latitude: '',
  longitude: '',
  pricePerHour: '',
  totalSlots: '',
  availableSlots: '',
  imageUrl: '',
  description: ''
};

export default function AddSpacePage() {
  const [formData, setFormData] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();

  const handleChange = (field) => (event) => {
    setFormData({ ...formData, [field]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const missing = Object.entries(formData).filter(([_, value]) => !value.trim());
    if (missing.length > 0) {
      setToast({ type: 'error', message: 'Please fill in all required fields.' });
      return;
    }

    setLoading(true);
    try {
      const newSpace = await addSpace({
        ...formData,
        pricePerHour: Number(formData.pricePerHour),
        totalSlots: Number(formData.totalSlots),
        availableSlots: Number(formData.availableSlots),
        latitude: Number(formData.latitude),
        longitude: Number(formData.longitude),
        rating: 4.5,
        city: formData.address.split(',').slice(-2).join(', ').trim() || 'Unknown'
      });
      const saved = getSavedSpaces();
      setSavedSpaces([newSpace, ...saved]);
      setToast({ type: 'success', message: 'Space added successfully!' });
      setFormData(initialState);
      setTimeout(() => navigate('/nearby'), 1200);
    } catch (error) {
      setToast({ type: 'error', message: 'Failed to add the rental space.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <section className="rounded-[32px] border border-slate-800/70 bg-slate-900/80 p-8 shadow-glass">
        <h1 className="text-3xl font-semibold text-slate-100">Add Rental Space</h1>
        <p className="mt-3 text-slate-400">Add a new parking or rental space and make it available to nearby users instantly.</p>
      </section>

      <form onSubmit={handleSubmit} className="grid gap-6 rounded-[32px] border border-slate-800/70 bg-slate-900/80 p-8 shadow-glass">
        <div className="grid gap-6 lg:grid-cols-2">
          {[
            { label: 'Space Name', field: 'name' },
            { label: 'Owner Name', field: 'owner' },
            { label: 'Address', field: 'address' },
            { label: 'Latitude', field: 'latitude', type: 'number' },
            { label: 'Longitude', field: 'longitude', type: 'number' },
            { label: 'Price per hour', field: 'pricePerHour', type: 'number' },
            { label: 'Total parking slots', field: 'totalSlots', type: 'number' },
            { label: 'Available slots', field: 'availableSlots', type: 'number' },
            { label: 'Upload image URL', field: 'imageUrl' }
          ].map((input) => (
            <label key={input.field} className="space-y-2 text-sm text-slate-300">
              <span>{input.label}</span>
              <input
                type={input.type || 'text'}
                value={formData[input.field]}
                onChange={handleChange(input.field)}
                required
                className="w-full rounded-3xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-100 focus:outline-none"
              />
            </label>
          ))}
        </div>
        <label className="space-y-2 text-sm text-slate-300">
          <span>Description</span>
          <textarea
            value={formData.description}
            onChange={handleChange('description')}
            rows="5"
            required
            className="w-full rounded-3xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-100 focus:outline-none"
          />
        </label>
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="submit"
            disabled={loading}
            className="rounded-3xl bg-sky-500 px-6 py-4 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Saving...' : 'Save Space'}
          </button>
          <span className="text-sm text-slate-400">You will be redirected to Nearby Spaces after success.</span>
        </div>
      </form>
      {toast && <Toast type={toast.type} message={toast.message} />}
    </div>
  );
}
