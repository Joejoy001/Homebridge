import { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Home, LogOut, Plus, Trash2 } from 'lucide-react';
import { formatNaira } from '../config/property';
import { usePortfolio } from '../context/PortfolioContext';
import { BrandLogo } from './BrandLogo';

interface AdminPageProps {
  onExit: () => void;
}

export function AdminPage({ onExit }: AdminPageProps) {
  const {
    properties,
    user,
    authReady,
    signInWithGoogle,
    signOutUser,
    openAddDrawer,
    deleteProperty,
    setActivePropertyId,
  } = usePortfolio();

  const [authError, setAuthError] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const abujaCount = properties.filter((p) => p.city.toLowerCase() === 'abuja').length;
  const lagosCount = properties.filter((p) => p.city.toLowerCase() === 'lagos').length;
  const customCount = properties.filter((p) => p.isCustom).length;

  const handleSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithGoogle();
    } catch {
      setAuthError('Sign-in was cancelled or blocked. Please try again.');
    }
  };

  const handlePreview = (id: string) => {
    setActivePropertyId(id);
    onExit();
    window.setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 60);
  };

  const handleDelete = async (id: string) => {
    setDeleting(true);
    try {
      await deleteProperty(id);
      setConfirmDeleteId(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="min-h-screen bg-bone text-ink">
      {/* Admin Top Bar */}
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-bone/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4 lg:px-10">
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={onExit}
              aria-label="Return to public website"
              className="shrink-0 whitespace-nowrap"
            >
              <BrandLogo tone="dark" size="sm" />
            </button>
            <span className="hidden h-5 w-px bg-ink/15 sm:block" aria-hidden="true" />
            <span className="hidden text-xs font-medium uppercase tracking-[0.2em] text-stone-500 sm:block">
              Owner Portal
            </span>
          </div>

          <div className="flex items-center gap-3">
            {user && (
              <button
                type="button"
                onClick={openAddDrawer}
                className="inline-flex whitespace-nowrap items-center gap-2 bg-ink px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-bone transition-colors hover:bg-ink-700"
              >
                <Plus size={14} />
                <span>Add Residence</span>
              </button>
            )}
            <button
              type="button"
              onClick={onExit}
              className="inline-flex whitespace-nowrap items-center gap-1.5 border border-ink/20 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:border-ink"
            >
              <ArrowLeft size={14} />
              <span className="hidden sm:inline">Public Site</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-16">
        {!authReady ? (
          <div className="flex min-h-[50vh] items-center justify-center text-sm text-stone-500">
            Checking account session…
          </div>
        ) : !user ? (
          <div className="mx-auto flex min-h-[58vh] max-w-md flex-col items-center justify-center border border-ink/10 bg-sand/40 p-10 text-center">
            <BrandLogo tone="dark" showWordmark={false} size="lg" />
            <h1 className="mt-6 font-display text-4xl font-light text-ink">
              Owner Console
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-stone-600">
              Sign in with your verified Google account to add new residences, attach optional
              walkthrough films, and manage your HOME BRIDGE portfolio.
            </p>
            {authError && (
              <p role="alert" className="mt-4 text-xs text-red-700">
                {authError}
              </p>
            )}
            <button
              type="button"
              onClick={handleSignIn}
              className="mt-8 w-full bg-ink py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-bone transition-colors hover:bg-ink-700"
            >
              Sign in with Google
            </button>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-4 border-b border-ink/10 pb-8 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.24em] text-accent">
                  Property Management
                </p>
                <h1 className="mt-2 font-display text-4xl font-light text-ink sm:text-5xl">
                  Manage Residences
                </h1>
              </div>
              <div className="flex items-center gap-4 text-xs text-stone-600">
                <span className="truncate">{user.email}</span>
                <button
                  type="button"
                  onClick={() => void signOutUser()}
                  className="inline-flex shrink-0 items-center gap-1.5 text-ink/80 transition-colors hover:text-accent"
                >
                  <LogOut size={13} />
                  <span>Sign out</span>
                </button>
              </div>
            </div>

            {/* Portfolio Counts */}
            <div className="mt-8 grid grid-cols-2 divide-x divide-y divide-ink/10 border border-ink/10 bg-sand/35 md:grid-cols-4 md:divide-y-0">
              {[
                { label: 'Total Listings', value: properties.length },
                { label: 'Abuja', value: abujaCount },
                { label: 'Lagos', value: lagosCount },
                { label: 'Published by You', value: customCount },
              ].map((stat) => (
                <div key={stat.label} className="px-6 py-6 text-center">
                  <p className="font-display text-4xl font-light text-ink tabular-nums">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-stone-500">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Management Table / List */}
            <div className="mt-10 divide-y divide-ink/10 border border-ink/10 bg-white/60">
              {properties.map((item) => {
                const isOwner = Boolean(item.isCustom && item.ownerId === user.uid);
                return (
                  <div
                    key={item.id}
                    className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      {item.hero.image ? (
                        <img
                          src={item.hero.image}
                          alt={item.name}
                          className="h-16 w-24 shrink-0 object-cover"
                        />
                      ) : (
                        <div className="flex h-16 w-24 shrink-0 items-center justify-center bg-sand text-ink">
                          <Home size={20} />
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.16em] text-stone-500">
                          <span>{item.location}</span>
                          <span aria-hidden="true" className="text-accent">·</span>
                          <span>{item.isCustom ? 'Added Listing' : 'Flagship'}</span>
                        </div>
                        <h2 className="mt-1 truncate font-display text-2xl font-light text-ink">
                          {item.name}
                        </h2>
                        <p className="mt-0.5 text-xs text-stone-600 tabular-nums">
                          {formatNaira(item.price)} {item.priceSuffix} · {item.bedrooms} Bed ·{' '}
                          {item.areaSqm.toLocaleString('en-NG')} sqm
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      {confirmDeleteId === item.id ? (
                        <div className="flex items-center gap-2 border border-red-200 bg-red-50 px-3 py-1.5 text-xs text-red-900">
                          <span>Delete?</span>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="px-1.5 text-stone-700 hover:text-ink"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            disabled={deleting}
                            onClick={() => void handleDelete(item.id)}
                            className="bg-red-700 px-2.5 py-1 font-medium text-white hover:bg-red-800 disabled:opacity-60"
                          >
                            Confirm
                          </button>
                        </div>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => handlePreview(item.id)}
                            className="inline-flex items-center gap-1.5 border border-ink/20 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:border-ink"
                          >
                            <span>View Live</span>
                            <ArrowUpRight size={13} />
                          </button>
                          {isOwner && (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(item.id)}
                              aria-label={`Delete ${item.name}`}
                              className="flex h-9 w-9 items-center justify-center border border-ink/15 text-stone-500 transition-colors hover:border-red-300 hover:text-red-700"
                            >
                              <Trash2 size={15} />
                            </button>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
