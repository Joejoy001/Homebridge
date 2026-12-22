import { useState, type FormEvent } from 'react';
import { Check, LogOut, Plus, Video, X } from 'lucide-react';
import { type ListingStatus, type PriceSuffix } from '../config/property';
import { usePortfolio } from '../context/PortfolioContext';

interface FormDraft {
  name: string;
  tagline: string;
  city: string;
  neighborhood: string;
  fullAddress: string;
  status: ListingStatus;
  price: string;
  priceSuffix: PriceSuffix;
  bedrooms: string;
  bathrooms: string;
  areaSqm: string;
  parking: string;
  description: string;
  highlightsText: string;
  heroImage: string;
  galleryText: string;
  walkthroughVideoUrl: string;
}

const INITIAL_DRAFT: FormDraft = {
  name: '',
  tagline: '',
  city: 'Abuja',
  neighborhood: '',
  fullAddress: '',
  status: 'Private Annual Lease',
  price: '95000000',
  priceSuffix: '/ year',
  bedrooms: '5',
  bathrooms: '5.5',
  areaSqm: '680',
  parking: '4 Cars',
  description: '',
  highlightsText: '24/7 solar hybrid power, Swimming pool, Boys’ quarters, Smart security',
  heroImage: '',
  galleryText: '',
  walkthroughVideoUrl: '',
};

function isHttpsUrl(url: string): boolean {
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function AddPropertyDrawer() {
  const {
    addDrawerOpen,
    closeAddDrawer,
    user,
    signInWithGoogle,
    signOutUser,
    addProperty,
  } = usePortfolio();

  const [draft, setDraft] = useState<FormDraft>(INITIAL_DRAFT);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [successName, setSuccessName] = useState<string | null>(null);

  if (!addDrawerOpen) return null;

  const update =
    (key: keyof FormDraft) =>
    (e: { target: { value: string } }) => {
      setDraft((d) => ({ ...d, [key]: e.target.value }));
      if (error) setError(null);
    };

  const handleSignIn = async () => {
    setError(null);
    try {
      await signInWithGoogle();
    } catch {
      setError('Sign-in was cancelled or blocked. Please try again.');
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (draft.name.trim().length < 2) return setError('Please enter a residence name.');
    if (draft.tagline.trim().length < 5)
      return setError('Please add a short tagline (at least 5 characters).');
    if (draft.city.trim().length < 2 || draft.neighborhood.trim().length < 2)
      return setError('Please enter both city and neighborhood.');
    if (draft.fullAddress.trim().length < 5) return setError('Please enter the street address.');

    const priceNum = Number(draft.price);
    if (!Number.isFinite(priceNum) || priceNum <= 0 || priceNum > 50_000_000_000)
      return setError('Please enter a valid Naira price.');

    const beds = Number(draft.bedrooms);
    const baths = Number(draft.bathrooms);
    const area = Number(draft.areaSqm);
    if (!Number.isFinite(beds) || beds < 0 || beds > 30)
      return setError('Bedrooms must be between 0 and 30.');
    if (!Number.isFinite(baths) || baths < 0 || baths > 40)
      return setError('Bathrooms must be between 0 and 40.');
    if (!Number.isFinite(area) || area < 20 || area > 25000)
      return setError('Interior area must be between 20 and 25,000 sqm.');

    if (!isHttpsUrl(draft.heroImage))
      return setError('Please provide a valid HTTPS cover image URL.');

    const galleryUrls = draft.galleryText
      .split('\n')
      .map((u) => u.trim())
      .filter(Boolean);
    if (galleryUrls.length > 8) return setError('Please provide at most 8 additional photo URLs.');
    if (galleryUrls.some((u) => !isHttpsUrl(u)))
      return setError('Every gallery photo URL must start with https://');

    const videoUrl = draft.walkthroughVideoUrl.trim();
    if (videoUrl && !isHttpsUrl(videoUrl))
      return setError('Walkthrough video URL must start with https://');

    const highlights = draft.highlightsText
      .split(',')
      .map((h) => h.trim())
      .filter(Boolean)
      .slice(0, 8);

    setSaving(true);
    try {
      await addProperty({
        name: draft.name,
        tagline: draft.tagline,
        city: draft.city,
        neighborhood: draft.neighborhood,
        fullAddress: draft.fullAddress,
        status: draft.status,
        price: priceNum,
        priceSuffix: draft.priceSuffix,
        bedrooms: beds,
        bathrooms: baths,
        areaSqm: area,
        parking: draft.parking || '2 Cars',
        description: draft.description || draft.tagline,
        highlights,
        heroImage: draft.heroImage,
        galleryUrls,
        walkthroughVideoUrl: videoUrl,
      });
      setSuccessName(draft.name.trim());
      setDraft(INITIAL_DRAFT);
    } catch {
      setError(
        'Could not save this residence. Please verify your signed-in account and field values.'
      );
    } finally {
      setSaving(false);
    }
  };

  const fieldCls =
    'mt-1.5 w-full border border-ink/15 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-stone-400 focus:border-ink focus:outline-none transition-colors';
  const labelCls = 'block text-xs font-medium uppercase tracking-[0.16em] text-stone-600';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Add a residence"
      className="fixed inset-0 z-[75] flex justify-end bg-ink/70 backdrop-blur-sm animate-[lightbox-in_200ms_ease-out_forwards]"
      onClick={closeAddDrawer}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-xl flex-col bg-bone text-ink shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5 sm:px-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent">
              HOME BRIDGE Portfolio
            </p>
            <h2 className="mt-1 font-display text-3xl font-light text-ink">
              Add a Residence
            </h2>
          </div>
          <button
            type="button"
            onClick={closeAddDrawer}
            aria-label="Close add residence panel"
            className="flex h-10 w-10 items-center justify-center border border-ink/15 text-ink/75 transition-colors hover:border-ink hover:text-ink"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
          {!user ? (
            <div className="flex h-full min-h-[340px] flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center border border-accent/40 text-accent">
                <Plus size={26} strokeWidth={1.3} />
              </div>
              <h3 className="mt-6 font-display text-3xl font-light text-ink">
                Agent sign-in required
              </h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-stone-600">
                Sign in with your verified Google account to publish new residences and walkthrough
                videos to the live HOME BRIDGE portfolio.
              </p>
              {error && <p className="mt-4 text-xs text-red-700">{error}</p>}
              <button
                type="button"
                onClick={handleSignIn}
                className="mt-8 bg-ink px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-bone transition-colors hover:bg-ink-700"
              >
                Continue with Google
              </button>
            </div>
          ) : successName ? (
            <div className="flex h-full min-h-[340px] flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center border border-accent text-accent">
                <Check size={28} />
              </div>
              <h3 className="mt-6 font-display text-3xl font-light text-ink">
                Residence published
              </h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-stone-600">
                <strong className="font-medium text-ink">{successName}</strong> is now live in the
                HOME BRIDGE portfolio and ready for walkthroughs and enquiries.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setSuccessName(null)}
                  className="border border-ink/25 px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-ink transition-colors hover:border-ink"
                >
                  Add Another
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSuccessName(null);
                    closeAddDrawer();
                  }}
                  className="bg-ink px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-bone transition-colors hover:bg-ink-700"
                >
                  View Portfolio
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="flex items-center justify-between border-b border-ink/10 pb-4 text-xs text-stone-600">
                <span className="truncate">Signed in as {user.email}</span>
                <button
                  type="button"
                  onClick={() => void signOutUser()}
                  className="inline-flex shrink-0 items-center gap-1.5 text-ink/75 transition-colors hover:text-accent"
                >
                  <LogOut size={13} />
                  <span>Sign out</span>
                </button>
              </div>

              {error && (
                <div
                  role="alert"
                  className="border border-red-300 bg-red-50 px-4 py-3 text-xs text-red-800"
                >
                  {error}
                </div>
              )}

              <div>
                <label htmlFor="add-name" className={labelCls}>
                  Residence Name *
                </label>
                <input
                  id="add-name"
                  required
                  placeholder="e.g. The Katampe Terrace"
                  value={draft.name}
                  onChange={update('name')}
                  className={fieldCls}
                />
              </div>

              <div>
                <label htmlFor="add-tagline" className={labelCls}>
                  Short Tagline *
                </label>
                <input
                  id="add-tagline"
                  required
                  placeholder="A crisp architectural summary shown on the hero and walkthrough"
                  value={draft.tagline}
                  onChange={update('tagline')}
                  className={fieldCls}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="add-city" className={labelCls}>
                    City *
                  </label>
                  <input
                    id="add-city"
                    required
                    placeholder="Abuja"
                    value={draft.city}
                    onChange={update('city')}
                    className={fieldCls}
                  />
                </div>
                <div>
                  <label htmlFor="add-neighborhood" className={labelCls}>
                    Neighborhood *
                  </label>
                  <input
                    id="add-neighborhood"
                    required
                    placeholder="e.g. Maitama"
                    value={draft.neighborhood}
                    onChange={update('neighborhood')}
                    className={fieldCls}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="add-address" className={labelCls}>
                  Full Street Address *
                </label>
                <input
                  id="add-address"
                  required
                  placeholder="e.g. 12 Nile Street, Maitama, Abuja, FCT"
                  value={draft.fullAddress}
                  onChange={update('fullAddress')}
                  className={fieldCls}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="sm:col-span-1">
                  <label htmlFor="add-status" className={labelCls}>
                    Status
                  </label>
                  <select
                    id="add-status"
                    value={draft.status}
                    onChange={update('status')}
                    className={fieldCls}
                  >
                    <option value="Private Annual Lease">Private Annual Lease</option>
                    <option value="Now Leasing">Now Leasing</option>
                    <option value="For Sale">For Sale</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="add-price" className={labelCls}>
                    Price (₦) *
                  </label>
                  <input
                    id="add-price"
                    required
                    type="number"
                    min={1}
                    value={draft.price}
                    onChange={update('price')}
                    className={`${fieldCls} tabular-nums`}
                  />
                </div>
                <div>
                  <label htmlFor="add-suffix" className={labelCls}>
                    Term
                  </label>
                  <select
                    id="add-suffix"
                    value={draft.priceSuffix}
                    onChange={update('priceSuffix')}
                    className={fieldCls}
                  >
                    <option value="/ year">/ year</option>
                    <option value="/ month">/ month</option>
                    <option value="total">total</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div>
                  <label htmlFor="add-beds" className={labelCls}>
                    Beds
                  </label>
                  <input
                    id="add-beds"
                    type="number"
                    min={0}
                    max={30}
                    value={draft.bedrooms}
                    onChange={update('bedrooms')}
                    className={`${fieldCls} tabular-nums`}
                  />
                </div>
                <div>
                  <label htmlFor="add-baths" className={labelCls}>
                    Baths
                  </label>
                  <input
                    id="add-baths"
                    type="number"
                    step="0.5"
                    min={0}
                    max={40}
                    value={draft.bathrooms}
                    onChange={update('bathrooms')}
                    className={`${fieldCls} tabular-nums`}
                  />
                </div>
                <div>
                  <label htmlFor="add-sqm" className={labelCls}>
                    Area (sqm)
                  </label>
                  <input
                    id="add-sqm"
                    type="number"
                    min={20}
                    max={25000}
                    value={draft.areaSqm}
                    onChange={update('areaSqm')}
                    className={`${fieldCls} tabular-nums`}
                  />
                </div>
                <div>
                  <label htmlFor="add-parking" className={labelCls}>
                    Parking
                  </label>
                  <input
                    id="add-parking"
                    value={draft.parking}
                    onChange={update('parking')}
                    className={fieldCls}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="add-hero" className={labelCls}>
                  Cover Photograph URL (HTTPS) *
                </label>
                <input
                  id="add-hero"
                  required
                  type="url"
                  placeholder="https://..."
                  value={draft.heroImage}
                  onChange={update('heroImage')}
                  className={fieldCls}
                />
              </div>

              <div>
                <label htmlFor="add-video" className={labelCls}>
                  <span className="inline-flex items-center gap-1.5">
                    <Video size={13} className="text-accent" />
                    Walkthrough Video URL (Optional)
                  </span>
                </label>
                <input
                  id="add-video"
                  type="url"
                  placeholder="https://youtube.com/... or https://.../tour.mp4"
                  value={draft.walkthroughVideoUrl}
                  onChange={update('walkthroughVideoUrl')}
                  className={fieldCls}
                />
                <p className="mt-1 text-xs text-stone-500">
                  Leave blank to automatically generate a cinematic guided room tour from the photos.
                </p>
              </div>

              <div>
                <label htmlFor="add-gallery" className={labelCls}>
                  Additional Gallery Photo URLs (One per line)
                </label>
                <textarea
                  id="add-gallery"
                  rows={3}
                  placeholder="https://..."
                  value={draft.galleryText}
                  onChange={update('galleryText')}
                  className={`${fieldCls} resize-none`}
                />
              </div>

              <div>
                <label htmlFor="add-description" className={labelCls}>
                  Residence Narrative
                </label>
                <textarea
                  id="add-description"
                  rows={3}
                  placeholder="Describe the light, materials, neighborhood feel, and craftsmanship..."
                  value={draft.description}
                  onChange={update('description')}
                  className={`${fieldCls} resize-none`}
                />
              </div>

              <div>
                <label htmlFor="add-highlights" className={labelCls}>
                  Key Highlights (Comma-separated)
                </label>
                <input
                  id="add-highlights"
                  value={draft.highlightsText}
                  onChange={update('highlightsText')}
                  className={fieldCls}
                />
              </div>

              <button
                type="submit"
                disabled={saving}
                className="mt-2 w-full bg-ink py-4 text-xs font-semibold uppercase tracking-[0.2em] text-bone transition-colors hover:bg-ink-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? 'Publishing Residence...' : 'Publish to Portfolio'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
