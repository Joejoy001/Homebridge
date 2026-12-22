import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../firebase';
import {
  buildStats,
  defaultAgent,
  defaultAmenities,
  flagshipProperties,
  type ListingStatus,
  type PriceSuffix,
  type PropertyConfig,
} from '../config/property';

export interface NewPropertyInput {
  name: string;
  tagline: string;
  city: string;
  neighborhood: string;
  fullAddress: string;
  status: ListingStatus;
  price: number;
  priceSuffix: PriceSuffix;
  bedrooms: number;
  bathrooms: number;
  areaSqm: number;
  parking: string;
  description: string;
  highlights: string[];
  heroImage: string;
  galleryUrls: string[];
  walkthroughVideoUrl: string;
}

interface PortfolioContextValue {
  properties: PropertyConfig[];
  filteredProperties: PropertyConfig[];
  activeProperty: PropertyConfig;
  activePropertyId: string;
  setActivePropertyId: (id: string) => void;
  cityFilter: string;
  setCityFilter: (city: string) => void;
  availableCities: string[];
  walkthroughProperty: PropertyConfig | null;
  openWalkthrough: (id: string) => void;
  closeWalkthrough: () => void;
  addDrawerOpen: boolean;
  openAddDrawer: () => void;
  closeAddDrawer: () => void;
  user: User | null;
  authReady: boolean;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  addProperty: (input: NewPropertyInput) => Promise<string>;
  deleteProperty: (id: string) => Promise<void>;
  loadingCloud: boolean;
  cloudError: string | null;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

function makeSlugId(name: string): string {
  const base = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  const rand = Math.random().toString(36).slice(2, 8);
  return `${base || 'residence'}-${rand}`;
}

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [cloudProperties, setCloudProperties] = useState<PropertyConfig[]>([]);
  const [loadingCloud, setLoadingCloud] = useState(true);
  const [cloudError, setCloudError] = useState<string | null>(null);
  const [activePropertyId, setActivePropertyIdState] = useState<string>(flagshipProperties[0].id);
  const [cityFilter, setCityFilter] = useState<string>('All');
  const [walkthroughId, setWalkthroughId] = useState<string | null>(null);
  const [addDrawerOpen, setAddDrawerOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);

  // Auth listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  // Live public catalog listener (bounded to 50 listings for quota efficiency)
  useEffect(() => {
    const path = 'properties';
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(50));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const items: PropertyConfig[] = snapshot.docs.map((docSnap) => {
          const d = docSnap.data();
          const heroUrl = String(d.heroImage ?? '');
          const extraUrls: string[] = Array.isArray(d.galleryUrls)
            ? d.galleryUrls.map((u) => String(u)).filter(Boolean)
            : [];
          const allUrls = [heroUrl, ...extraUrls.filter((u) => u !== heroUrl)];
          const name = String(d.name ?? 'Untitled Residence');
          const city = String(d.city ?? 'Abuja');
          const neighborhood = String(d.neighborhood ?? '');
          const bedrooms = Number(d.bedrooms ?? 4);
          const bathrooms = Number(d.bathrooms ?? 4);
          const areaSqm = Number(d.areaSqm ?? 450);
          const parking = String(d.parking ?? '2 Cars');

          return {
            id: docSnap.id,
            brand: 'HOME BRIDGE',
            agency: 'HOME BRIDGE',
            status: (d.status as ListingStatus) ?? 'Private Annual Lease',
            name,
            tagline: String(d.tagline ?? ''),
            city,
            neighborhood,
            location: neighborhood ? `${neighborhood}, ${city}` : city,
            fullAddress: String(d.fullAddress ?? ''),
            price: Number(d.price ?? 0),
            priceSuffix: (d.priceSuffix as PriceSuffix) ?? '/ year',
            bedrooms,
            bathrooms,
            areaSqm,
            parking,
            description: Array.isArray(d.description) ? d.description.map(String) : [''],
            hero: { image: heroUrl },
            stats: buildStats(bedrooms, bathrooms, areaSqm, parking),
            highlights: Array.isArray(d.highlights) ? d.highlights.map(String) : [],
            gallery: allUrls.map((src, idx) => ({
              src,
              alt: `${name} — view ${idx + 1}`,
              caption: idx === 0 ? 'Residence Arrival' : `Interior View ${idx}`,
              narration:
                idx === 0
                  ? String(d.tagline ?? `${name} in ${city}.`)
                  : `Explore the light, materials, and proportions of ${name}.`,
              span: idx === 0 || idx === allUrls.length - 1 ? 'wide' : 'normal',
            })),
            amenities: defaultAmenities,
            walkthroughVideoUrl: String(d.walkthroughVideoUrl ?? ''),
            agent: defaultAgent,
            isCustom: true,
            ownerId: String(d.ownerId ?? ''),
          };
        });
        setCloudProperties(items);
        setCloudError(null);
        setLoadingCloud(false);
      },
      (error) => {
        console.error('Failed to load cloud listings:', error);
        setCloudError('Additional cloud listings could not be loaded right now.');
        setLoadingCloud(false);
      }
    );

    return unsubscribe;
  }, []);

  const properties = useMemo(
    () => [...cloudProperties, ...flagshipProperties],
    [cloudProperties]
  );

  const availableCities = useMemo(() => {
    const cities = new Set<string>(['All']);
    properties.forEach((p) => cities.add(p.city));
    return Array.from(cities);
  }, [properties]);

  const filteredProperties = useMemo(
    () =>
      cityFilter === 'All'
        ? properties
        : properties.filter((p) => p.city.toLowerCase() === cityFilter.toLowerCase()),
    [properties, cityFilter]
  );

  const activeProperty = useMemo(
    () => properties.find((p) => p.id === activePropertyId) ?? properties[0],
    [properties, activePropertyId]
  );

  const walkthroughProperty = useMemo(
    () => (walkthroughId ? properties.find((p) => p.id === walkthroughId) ?? null : null),
    [properties, walkthroughId]
  );

  const setActivePropertyId = useCallback((id: string) => {
    setActivePropertyIdState(id);
  }, []);

  const openWalkthrough = useCallback((id: string) => setWalkthroughId(id), []);
  const closeWalkthrough = useCallback(() => setWalkthroughId(null), []);
  const openAddDrawer = useCallback(() => setAddDrawerOpen(true), []);
  const closeAddDrawer = useCallback(() => setAddDrawerOpen(false), []);

  const signInWithGoogle = useCallback(async () => {
    await signInWithPopup(auth, googleProvider);
  }, []);

  const signOutUser = useCallback(async () => {
    await signOut(auth);
  }, []);

  const addProperty = useCallback(
    async (input: NewPropertyInput): Promise<string> => {
      const currentUser = auth.currentUser;
      if (!currentUser) {
        throw new Error('Please sign in with Google to add a residence.');
      }

      const id = makeSlugId(input.name);
      const path = `properties/${id}`;

      const paragraphs = input.description
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean)
        .slice(0, 4)
        .map((p) => p.slice(0, 800));

      const payload = {
        name: input.name.trim().slice(0, 100),
        tagline: input.tagline.trim().slice(0, 220),
        city: input.city.trim().slice(0, 40),
        neighborhood: input.neighborhood.trim().slice(0, 80),
        fullAddress: input.fullAddress.trim().slice(0, 180),
        status: input.status,
        price: Number(input.price),
        priceSuffix: input.priceSuffix,
        bedrooms: Math.round(Number(input.bedrooms)),
        bathrooms: Number(input.bathrooms),
        areaSqm: Math.round(Number(input.areaSqm)),
        parking: input.parking.trim().slice(0, 40),
        description: paragraphs.length > 0 ? paragraphs : [input.tagline.trim().slice(0, 800)],
        highlights: input.highlights
          .map((h) => h.trim().slice(0, 80))
          .filter(Boolean)
          .slice(0, 8),
        heroImage: input.heroImage.trim().slice(0, 500),
        galleryUrls: input.galleryUrls
          .map((u) => u.trim().slice(0, 500))
          .filter(Boolean)
          .slice(0, 8),
        walkthroughVideoUrl: input.walkthroughVideoUrl.trim().slice(0, 500),
        ownerId: currentUser.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      try {
        await setDoc(doc(db, 'properties', id), payload);
        setActivePropertyIdState(id);
        return id;
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, path);
      }
    },
    []
  );

  const deleteProperty = useCallback(async (id: string) => {
    const path = `properties/${id}`;
    try {
      await deleteDoc(doc(db, 'properties', id));
      setActivePropertyIdState((prev) => (prev === id ? flagshipProperties[0].id : prev));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  }, []);

  const value = useMemo(
    () => ({
      properties,
      filteredProperties,
      activeProperty,
      activePropertyId,
      setActivePropertyId,
      cityFilter,
      setCityFilter,
      availableCities,
      walkthroughProperty,
      openWalkthrough,
      closeWalkthrough,
      addDrawerOpen,
      openAddDrawer,
      closeAddDrawer,
      user,
      authReady,
      signInWithGoogle,
      signOutUser,
      addProperty,
      deleteProperty,
      loadingCloud,
      cloudError,
    }),
    [
      properties,
      filteredProperties,
      activeProperty,
      activePropertyId,
      setActivePropertyId,
      cityFilter,
      availableCities,
      walkthroughProperty,
      openWalkthrough,
      closeWalkthrough,
      addDrawerOpen,
      openAddDrawer,
      closeAddDrawer,
      user,
      authReady,
      signInWithGoogle,
      signOutUser,
      addProperty,
      deleteProperty,
      loadingCloud,
      cloudError,
    ]
  );

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error('usePortfolio must be used within PortfolioProvider');
  return ctx;
}
