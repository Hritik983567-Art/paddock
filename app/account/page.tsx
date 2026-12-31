'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useAuth } from '../contexts/AuthContext';
import { AVATAR_PRESETS, getAvatarPreset } from '../lib/avatarPresets';
import { Icon } from '../components/ui/Icon';
import { Skeleton } from '../components/ui/Skeleton';
import { GlideSegmented, ProgressButton, ProgressButtonStatus, RollingCounter, SquashToggle } from '../components/ui/Motion';
import { useToast } from '../components/ui/Toast';
import { supabase, SavedTelemetryPreset } from '../lib/supabase';
import {
  getSavedItems,
  removeSavedItem,
  getRecentActivity,
  clearRecentActivity,
  getUserInterests,
  updateUserInterests,
  getAllUserPicks,
  subscribePaddockStore,
  formatRelativeTime,
  SavedContentItem,
  SavedItemType,
  ActivityEntry,
  UserInterests,
  StoredUserPick,
} from '../lib/paddockStore';

const SAVED_FILTERS: Array<{ id: 'all' | SavedItemType; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'news', label: 'News Articles' },
  { id: 'circuit', label: 'Circuits' },
  { id: 'corner', label: 'Corners' },
  { id: 'driver', label: 'Drivers' },
  { id: 'constructor', label: 'Constructors' },
  { id: 'analytics', label: 'Analytics' },
  { id: 'comparison', label: 'Comparisons' },
];

const TEAM_LABELS: Record<string, string> = {
  mclaren: 'McLaren F1',
  ferrari: 'Scuderia Ferrari',
  red_bull: 'Red Bull Racing',
  mercedes: 'Mercedes-AMG',
  aston_martin: 'Aston Martin',
  williams: 'Williams Racing',
  alpine: 'BWT Alpine',
  haas: 'Haas F1',
  rb: 'Racing Bulls',
  audi: 'Audi F1 Team',
  cadillac: 'Cadillac F1 Team',
  sauber: 'Sauber (Legacy)',
};

const CIRCUIT_LABELS: Record<string, string> = {
  spa: 'Spa-Francorchamps',
  silverstone: 'Silverstone',
  monza: 'Monza',
  monaco: 'Monaco',
  suzuka: 'Suzuka',
  albert_park: 'Albert Park',
  interlagos: 'Interlagos',
  bahrain: 'Bahrain',
  americas: 'COTA Austin',
  yas_marina: 'Yas Marina',
};

function getInitials(name?: string, username?: string): string {
  const s = (name || username || 'F1').trim();
  const parts = s.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  return s.slice(0, 2).toUpperCase();
}

export default function MyPaddockPage() {
  const { user, logout, updateProfile } = useAuth();

  const [section, setSection] = useState<'dashboard' | 'settings'>('dashboard');
  const [displayName, setDisplayName] = useState(user?.name || user?.username || '');
  const [selectedAvatarId, setSelectedAvatarId] = useState(() => {
    if (typeof window !== 'undefined') return localStorage.getItem('paddock_avatar_preset') || 'paddock_engineer';
    return 'paddock_engineer';
  });
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [profileSaveStatus, setProfileSaveStatus] = useState<ProgressButtonStatus>('idle');
  const [compactSavedView, setCompactSavedView] = useState(() => {
    if (typeof window !== 'undefined') return localStorage.getItem('paddock_pref_compact') === 'true';
    return false;
  });
  const { showToast } = useToast();

  const [savedItems, setSavedItems] = useState<SavedContentItem[]>([]);
  const [activity, setActivity] = useState<ActivityEntry[]>([]);
  const [interests, setInterests] = useState<UserInterests>({ followedDrivers: [] });
  const [userPicks, setUserPicks] = useState<StoredUserPick[]>([]);
  const [snapshotCount, setSnapshotCount] = useState<number | null>(null);
  const [presets, setPresets] = useState<SavedTelemetryPreset[]>([]);
  const [loadingCloudStats, setLoadingCloudStats] = useState(false);
  const [supabaseUserId, setSupabaseUserId] = useState<string | null>(null);
  const [presetFormOpen, setPresetFormOpen] = useState(false);
  const [editingPresetId, setEditingPresetId] = useState<string | null>(null);
  const [presetName, setPresetName] = useState('');
  const [presetCircuitId, setPresetCircuitId] = useState('monza');
  const [presetDriver1, setPresetDriver1] = useState('VER');
  const [presetDriver2, setPresetDriver2] = useState('NOR');
  const [presetNotes, setPresetNotes] = useState('');
  const [presetBusy, setPresetBusy] = useState(false);
  const [presetError, setPresetError] = useState('');
  const [presetSaveStatus, setPresetSaveStatus] = useState<ProgressButtonStatus>('idle');
  const [interestsSaveStatus, setInterestsSaveStatus] = useState<ProgressButtonStatus>('idle');
  const [deleteStatus, setDeleteStatus] = useState<ProgressButtonStatus>('idle');
  const [savedNoticeText, setSavedNoticeText] = useState('Preferences saved to this browser (localStorage).');
  const [savedFilter, setSavedFilter] = useState<'all' | SavedItemType>('all');
  const [savedSearch, setSavedSearch] = useState('');

  const [editingInterests, setEditingInterests] = useState(false);
  const [draftFavDriver, setDraftFavDriver] = useState('');
  const [draftFavTeam, setDraftFavTeam] = useState('');
  const [draftFavCircuit, setDraftFavCircuit] = useState('');

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteReason, setDeleteReason] = useState('');
  const [deletionSubmitting, setDeletionSubmitting] = useState(false);
  const [deletionSubmitted, setDeletionSubmitted] = useState(false);
  const [deletionError, setDeletionError] = useState('');

  useEffect(() => {
    if (user?.name || user?.username) setDisplayName(user.name || user.username || '');
  }, [user?.name, user?.username]);

  const syncStore = () => {
    setSavedItems(getSavedItems());
    setActivity(getRecentActivity());
    setInterests(getUserInterests());
    setUserPicks(getAllUserPicks());
  };

  useEffect(() => {
    syncStore();
    return subscribePaddockStore(syncStore);
  }, []);

  // Load real Supabase read-only counts & owner telemetry presets when configured
  useEffect(() => {
    const sbUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (!sbUrl || sbUrl.includes('placeholder')) return;
    let active = true;
    async function loadSupabaseWorkspace() {
      setLoadingCloudStats(true);
      try {
        const { count } = await supabase
          .from('race_prediction_snapshots')
          .select('*', { count: 'exact', head: true });
        if (active && typeof count === 'number') setSnapshotCount(count);
      } catch {
        // table unreachable or offline
      }
      try {
        const { data: sess } = await supabase.auth.getSession();
        const uid = sess?.session?.user?.id || null;
        if (active) setSupabaseUserId(uid);
        if (uid) {
          const { data } = await supabase
            .from('telemetry_presets')
            .select('*')
            .order('created_at', { ascending: false })
            .limit(20);
          if (active && Array.isArray(data)) setPresets(data as SavedTelemetryPreset[]);
        }
      } catch {
        // ignore
      } finally {
        if (active) setLoadingCloudStats(false);
      }
    }
    loadSupabaseWorkspace();
    return () => { active = false; };
  }, []);

  const filteredSaved = useMemo(() => {
    const q = savedSearch.toLowerCase().trim();
    return savedItems.filter((item) => {
      if (savedFilter !== 'all' && item.type !== savedFilter) return false;
      if (q && !item.title.toLowerCase().includes(q) && !(item.subtitle || '').toLowerCase().includes(q)) return false;
      return true;
    });
  }, [savedItems, savedFilter, savedSearch]);

  const activePreset = getAvatarPreset(selectedAvatarId);
  const initials = getInitials(displayName || user?.name, user?.username);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileSaveStatus('loading');
    try {
      if (updateProfile) await updateProfile({ name: displayName });
      setProfileSaveStatus('success');
      setSavedNoticeText('Profile update submitted. Display name is saved locally and synced to Supabase metadata when connected.');
      setSavedSuccess(true);
      showToast({ tone: 'success', title: 'Profile Updated', message: `Display name set to ${displayName || 'your account'}.` });
      setTimeout(() => {
        setSavedSuccess(false);
        setProfileSaveStatus('idle');
      }, 2400);
    } catch {
      setProfileSaveStatus('error');
      showToast({ tone: 'error', title: 'Update Failed', message: 'Unable to save profile changes.' });
      setTimeout(() => setProfileSaveStatus('idle'), 2400);
    }
  };

  const handleSelectAvatar = (presetId: string) => {
    setSelectedAvatarId(presetId);
    if (typeof window !== 'undefined') {
      localStorage.setItem('paddock_avatar_preset', presetId);
      window.dispatchEvent(new Event('paddock_avatar_changed'));
    }
    const presetName = getAvatarPreset(presetId).name;
    setSavedNoticeText(`Avatar set to ${presetName} (saved locally in this browser).`);
    setSavedSuccess(true);
    showToast({ tone: 'info', title: 'Avatar Updated', message: `${presetName} · stored in this browser.` });
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const openInterestsEditor = () => {
    setDraftFavDriver(interests.favouriteDriver || '');
    setDraftFavTeam(interests.favouriteTeam || '');
    setDraftFavCircuit(interests.favouriteCircuit || '');
    setEditingInterests(true);
  };

  const resetPresetForm = () => {
    setEditingPresetId(null);
    setPresetName('');
    setPresetCircuitId('monza');
    setPresetDriver1('VER');
    setPresetDriver2('NOR');
    setPresetNotes('');
    setPresetError('');
    setPresetFormOpen(false);
  };

  const handleSavePreset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabaseUserId) {
      setPresetError('Sign in with a verified Supabase account to save presets to the cloud.');
      setPresetSaveStatus('error');
      showToast({ tone: 'error', title: 'Cloud Auth Required', message: 'Sign in with a Supabase account to save presets.' });
      setTimeout(() => setPresetSaveStatus('idle'), 2200);
      return;
    }
    const cleanName = presetName.trim();
    if (!cleanName) {
      setPresetError('Preset name is required.');
      setPresetSaveStatus('error');
      showToast({ tone: 'error', title: 'Validation Error', message: 'Preset name is required.' });
      setTimeout(() => setPresetSaveStatus('idle'), 2200);
      return;
    }
    setPresetBusy(true);
    setPresetSaveStatus('loading');
    setPresetError('');
    try {
      const payload = {
        preset_name: cleanName,
        circuit_id: presetCircuitId.trim().toLowerCase(),
        driver_1: presetDriver1.trim().toUpperCase(),
        driver_2: presetDriver2.trim().toUpperCase(),
        notes: presetNotes.trim() || null,
      };
      if (editingPresetId) {
        const { data, error } = await supabase
          .from('telemetry_presets')
          .update(payload)
          .eq('id', editingPresetId)
          .select('*')
          .single();
        if (error) throw error;
        setPresets((prev) => prev.map((p) => (p.id === editingPresetId ? (data as SavedTelemetryPreset) : p)));
        showToast({ tone: 'success', title: 'Preset Updated', message: `${cleanName} synced to Supabase.` });
      } else {
        const { data, error } = await supabase
          .from('telemetry_presets')
          .insert({ ...payload, user_id: supabaseUserId })
          .select('*')
          .single();
        if (error) throw error;
        setPresets((prev) => [data as SavedTelemetryPreset, ...prev]);
        showToast({ tone: 'success', title: 'Preset Saved', message: `${cleanName} synced to Supabase.` });
      }
      setPresetSaveStatus('success');
      setTimeout(() => {
        setPresetSaveStatus('idle');
        resetPresetForm();
      }, 650);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unable to save telemetry preset.';
      setPresetError(msg);
      setPresetSaveStatus('error');
      showToast({ tone: 'error', title: 'Preset Save Failed', message: msg });
      setTimeout(() => setPresetSaveStatus('idle'), 2400);
    } finally {
      setPresetBusy(false);
    }
  };

  const handleEditPreset = (p: SavedTelemetryPreset) => {
    setEditingPresetId(p.id || null);
    setPresetName(p.preset_name);
    setPresetCircuitId(p.circuit_id);
    setPresetDriver1(p.driver_1);
    setPresetDriver2(p.driver_2);
    setPresetNotes(p.notes || '');
    setPresetError('');
    setPresetFormOpen(true);
  };

  const handleDeletePreset = async (id?: string) => {
    if (!id || !supabaseUserId) return;
    setPresetBusy(true);
    setPresetError('');
    try {
      const { error } = await supabase.from('telemetry_presets').delete().eq('id', id);
      if (error) throw error;
      setPresets((prev) => prev.filter((p) => p.id !== id));
      showToast({ tone: 'info', title: 'Preset Deleted', message: 'Removed from Supabase telemetry_presets.' });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unable to delete preset.';
      setPresetError(msg);
      showToast({ tone: 'error', title: 'Delete Failed', message: msg });
    } finally {
      setPresetBusy(false);
    }
  };

  const handleSaveInterests = (e: React.FormEvent) => {
    e.preventDefault();
    setInterestsSaveStatus('loading');
    const followed = draftFavDriver
      ? Array.from(new Set([draftFavDriver, ...interests.followedDrivers]))
      : interests.followedDrivers;
    updateUserInterests({
      favouriteDriver: draftFavDriver || undefined,
      favouriteTeam: draftFavTeam || undefined,
      favouriteCircuit: draftFavCircuit || undefined,
      followedDrivers: followed,
    });
    setInterestsSaveStatus('success');
    setSavedNoticeText('F1 interests saved locally in this browser (not cloud-synchronized).');
    setSavedSuccess(true);
    showToast({ tone: 'success', title: 'Interests Saved', message: 'Stored locally in this browser.' });
    setTimeout(() => {
      setInterestsSaveStatus('idle');
      setEditingInterests(false);
    }, 550);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* HEADER + SECTION SWITCH */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="block font-telemetry text-[11px] font-bold uppercase tracking-wider text-[#00F0FF]">
            Personal F1 Workspace
          </span>
          <h1 className="font-display text-[28px] sm:text-[34px] font-bold text-white leading-tight uppercase">
            My Paddock
          </h1>
        </div>

        <GlideSegmented
          ariaLabel="My Paddock Sections"
          value={section}
          onChange={(next) => setSection(next)}
          options={[
            { id: 'dashboard', label: 'Main Dashboard' },
            { id: 'settings', label: 'Settings & Information' },
          ]}
        />
      </div>

      {savedSuccess && (
        <div className="pk-spring-toast p-3.5 rounded-[6px] bg-[#00FF9C]/10 border border-[#00FF9C]/40 text-[#00FF9C] text-xs font-label font-semibold flex items-center gap-2">
          <Icon name="check_circle" size={16} />
          <span>{savedNoticeText}</span>
        </div>
      )}

      {/* PROFILE BANNER CARD */}
      <section className="pk-stagger bg-[#0C1017] border border-[#2E3746] rounded-[6px] p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4" style={{ '--pk-stagger-idx': 0 } as React.CSSProperties}>
        <div className="flex items-center gap-4 min-w-0">
          <div className="w-16 h-16 rounded-[6px] bg-[#141923] border border-[#00F0FF]/50 flex items-center justify-center overflow-hidden shrink-0">
            {activePreset.photoUrl ? (
              <img src={activePreset.photoUrl} alt={activePreset.name} className="w-full h-full object-cover object-top" />
            ) : (
              <span className="font-telemetry text-xl font-bold text-[#00F0FF]">{initials}</span>
            )}
          </div>
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-display text-xl font-bold text-white truncate">
                {displayName || user?.username || 'Paddock Member'}
              </h2>
              <span className="font-telemetry text-[10px] font-bold uppercase px-2 py-0.5 rounded-[4px] bg-[#141923] border border-[#00FF9C]/40 text-[#00FF9C]">
                Verified Member
              </span>
            </div>
            <p className="font-body text-xs text-[#94A3B8] truncate">
              {user?.email || user?.role || 'Paddock Telemetry Workspace'}
            </p>
            <div className="flex flex-wrap items-center gap-1.5 pt-0.5 text-[10px] font-telemetry font-bold uppercase">
              <span className="px-2 py-0.5 rounded-[3px] bg-[#141923] border border-[#2E3746] text-white">
                Driver: <span className="text-[#00F0FF]">{interests.favouriteDriver || 'Not set'}</span>
              </span>
              <span className="px-2 py-0.5 rounded-[3px] bg-[#141923] border border-[#2E3746] text-white">
                Team: <span className="text-[#FFB800]">{TEAM_LABELS[interests.favouriteTeam || ''] || interests.favouriteTeam || 'Not set'}</span>
              </span>
              <span className="px-2 py-0.5 rounded-[3px] bg-[#141923] border border-[#2E3746] text-white">
                Circuit: <span className="text-[#00FF9C]">{CIRCUIT_LABELS[interests.favouriteCircuit || ''] || interests.favouriteCircuit || 'Not set'}</span>
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => setSection('settings')}
            className="flex-1 sm:flex-initial px-4 py-2 rounded-[6px] bg-[#00F0FF] text-[#05070A] font-label text-xs font-semibold hover:opacity-90 cursor-pointer"
          >
            Edit Profile
          </button>
          <button
            type="button"
            onClick={openInterestsEditor}
            className="flex-1 sm:flex-initial px-4 py-2 rounded-[6px] bg-[#141923] border border-[#2E3746] hover:border-[#00F0FF] text-white font-label text-xs font-semibold cursor-pointer"
          >
            Edit Interests
          </button>
        </div>
      </section>

      {/* Interests Editor Modal/Panel */}
      {editingInterests && (
        <form onSubmit={handleSaveInterests} className="pk-modal-panel bg-[#0C1017] border border-[#00F0FF]/50 rounded-[6px] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-white">Edit My F1 Interests</h3>
            <button type="button" onClick={() => setEditingInterests(false)} className="text-[#94A3B8] hover:text-white cursor-pointer">
              <Icon name="close" size={18} />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label htmlFor="favDriverInput" className="block font-label text-xs font-semibold text-white">Favourite Driver ID</label>
              <input
                id="favDriverInput"
                type="text"
                value={draftFavDriver}
                onChange={(e) => setDraftFavDriver(e.target.value)}
                placeholder="e.g. piastri, leclerc, verstappen"
                className="w-full h-10 px-3 bg-[#05070A] border border-[#2E3746] rounded-[6px] text-xs text-white focus:outline-none focus:border-[#00F0FF]"
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="favTeamSelect" className="block font-label text-xs font-semibold text-white">Favourite Team</label>
              <select
                id="favTeamSelect"
                value={draftFavTeam}
                onChange={(e) => setDraftFavTeam(e.target.value)}
                className="w-full h-10 px-3 bg-[#05070A] border border-[#2E3746] rounded-[6px] text-xs text-white focus:outline-none focus:border-[#00F0FF]"
              >
                <option value="">Not selected</option>
                {Object.entries(TEAM_LABELS).map(([k, label]) => (
                  <option key={k} value={k}>{label}</option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label htmlFor="favCircuitSelect" className="block font-label text-xs font-semibold text-white">Favourite Circuit</label>
              <select
                id="favCircuitSelect"
                value={draftFavCircuit}
                onChange={(e) => setDraftFavCircuit(e.target.value)}
                className="w-full h-10 px-3 bg-[#05070A] border border-[#2E3746] rounded-[6px] text-xs text-white focus:outline-none focus:border-[#00F0FF]"
              >
                <option value="">Not selected</option>
                {Object.entries(CIRCUIT_LABELS).map(([k, label]) => (
                  <option key={k} value={k}>{label}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-telemetry text-[10px] uppercase text-[#94A3B8]">
              Stored in browser localStorage · not cloud-synced
            </span>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setEditingInterests(false)} className="px-4 py-2 rounded-[6px] bg-[#141923] border border-[#2E3746] text-xs font-label text-[#94A3B8] hover:text-white cursor-pointer pk-press-squash">
                Cancel
              </button>
              <ProgressButton
                type="submit"
                status={interestsSaveStatus}
                idleLabel="Save Interests"
                loadingLabel="Saving…"
                successLabel="Saved"
                errorLabel="Failed"
                className="px-4 py-2 rounded-[6px] bg-[#00F0FF] text-[#05070A] text-xs font-label font-semibold"
              />
            </div>
          </div>
        </form>
      )}

      {section === 'dashboard' ? (
        <div key="dashboard" className="pk-page-enter flex flex-col gap-6">
          {/* MY F1 INTERESTS */}
          <section className="bg-[#0C1017] border border-[#2E3746] rounded-[6px] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-white">My F1 Interests</h2>
              <span className="font-telemetry text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                Browser-local (<span className="text-[#00F0FF]">localStorage</span>)
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { label: 'Favourite Driver', value: interests.favouriteDriver || 'Select in Edit Interests', accent: 'text-[#00F0FF]', href: '/drivers', count: null as number | null },
                { label: 'Followed Drivers', value: interests.followedDrivers.length ? null : 'Pin in Race Centre', accent: 'text-white', href: '/standings', count: interests.followedDrivers.length || null },
                { label: 'Favourite Team', value: TEAM_LABELS[interests.favouriteTeam || ''] || 'Select in Edit Interests', accent: 'text-[#FFB800]', href: '/teammates', count: null as number | null },
                { label: 'Favourite Circuit', value: CIRCUIT_LABELS[interests.favouriteCircuit || ''] || 'Select in Edit Interests', accent: 'text-[#00FF9C]', href: interests.favouriteCircuit ? `/gallery?circuit=${interests.favouriteCircuit}` : '/gallery', count: null as number | null },
              ].map((tile, idx) => (
                <Link
                  key={tile.label}
                  href={tile.href}
                  style={{ '--pk-stagger-idx': idx } as React.CSSProperties}
                  className="pk-stagger pk-card-hover bg-[#141923] border border-[#2E3746] hover:border-[#00F0FF] rounded-[6px] p-4 transition-colors"
                >
                  <span className={`block font-telemetry text-[10px] font-bold uppercase tracking-wider ${tile.accent}`}>
                    {tile.label}
                  </span>
                  <span className="block font-display text-sm font-bold text-white mt-1 truncate capitalize">
                    {tile.count !== null ? <RollingCounter value={tile.count} suffix=" pinned" /> : tile.value}
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* PREDICTIONS SUMMARY + RECENT ACTIVITY */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <section className="lg:col-span-7 bg-[#0C1017] border border-[#2E3746] rounded-[6px] p-5 flex flex-col justify-between gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-display text-lg font-bold text-white">My Predictions</h2>
                  <p className="font-body text-xs text-[#94A3B8]">Post-qualifying AI forecasts &amp; verified audit ledger</p>
                </div>
                <Link href="/predictor" className="font-label text-xs font-semibold text-[#00F0FF] hover:underline">
                  Open Predictor →
                </Link>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-[#141923] border border-[#2E3746] rounded-[4px] p-3">
                  <span className="block font-label text-[10px] text-[#94A3B8] uppercase">My Submitted Picks</span>
                  <span className="font-telemetry text-sm font-bold text-white mt-0.5 block tabular-nums">
                    <RollingCounter value={userPicks.length} suffix=" RACES" />
                  </span>
                </div>
                <div className="bg-[#141923] border border-[#2E3746] rounded-[4px] p-3">
                  <span className="block font-label text-[10px] text-[#94A3B8] uppercase">Verified Snapshots</span>
                  {loadingCloudStats && snapshotCount === null ? (
                    <Skeleton className="h-4 w-16 mt-1" />
                  ) : (
                    <span className="font-telemetry text-sm font-bold text-[#00FF9C] mt-0.5 block tabular-nums">
                      {snapshotCount !== null ? <RollingCounter value={snapshotCount} suffix=" DB" /> : 'SHA-256'}
                    </span>
                  )}
                </div>
                <div className="bg-[#141923] border border-[#2E3746] rounded-[4px] p-3">
                  <span className="block font-label text-[10px] text-[#94A3B8] uppercase">Strategy Presets</span>
                  {loadingCloudStats && presets.length === 0 ? (
                    <Skeleton className="h-4 w-16 mt-1" />
                  ) : (
                    <span className="font-telemetry text-sm font-bold text-[#00F0FF] mt-0.5 block tabular-nums">
                      <RollingCounter value={presets.length} suffix=" SAVED" />
                    </span>
                  )}
                </div>
              </div>
              {userPicks.length > 0 ? (
                <div className="overflow-x-auto border border-[#2E3746] rounded-[4px]">
                  <table className="w-full text-left text-xs font-telemetry tabular-nums">
                    <thead className="bg-[#141923] text-[#94A3B8] text-[10px] uppercase">
                      <tr>
                        <th className="py-1.5 px-3">Round</th>
                        <th className="py-1.5 px-3">My Pick (P1 · P2 · P3)</th>
                        <th className="py-1.5 px-3 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {userPicks.slice(0, 4).map((pk, idx) => (
                        <tr
                          key={`${pk.season}_${pk.round}`}
                          style={{ '--pk-row-idx': idx } as React.CSSProperties}
                          className="pk-row-enter border-t border-[#2E3746]/70"
                        >
                          <td className="py-2 px-3 text-white font-bold">{pk.season} · R{pk.round}</td>
                          <td className="py-2 px-3 text-[#00F0FF]">P1 {pk.p1} · P2 {pk.p2} · P3 {pk.p3}</td>
                          <td className="py-2 px-3 text-right text-[#FFB800]">BROWSER-LOCAL</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="font-body text-xs text-[#94A3B8]">
                  Submit your podium pick in <Link href="/predictor" className="text-[#00F0FF] hover:underline">Predictor → My Prediction</Link> to track it here.
                </p>
              )}
            </section>

            <section className="lg:col-span-5 bg-[#0C1017] border border-[#2E3746] rounded-[6px] p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-white">Recent Activity</h2>
                {activity.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      clearRecentActivity();
                      showToast({ tone: 'info', title: 'Activity Cleared', message: 'Local browser activity history removed.' });
                    }}
                    className="font-telemetry text-[10px] font-bold uppercase text-[#94A3B8] hover:text-[#FF1801] cursor-pointer pk-press-squash"
                  >
                    Clear History
                  </button>
                )}
              </div>

              {activity.length === 0 ? (
                <p className="text-xs text-[#94A3B8] py-8 text-center">
                  Articles you open and corners you inspect will appear here (browser-local).
                </p>
              ) : (
                <div className="space-y-2">
                  {activity.slice(0, 5).map((entry, idx) => {
                    const isExt = entry.href.startsWith('http');
                    const content = (
                      <>
                        <div className="min-w-0">
                          <span className="block font-telemetry text-[9px] font-bold uppercase text-[#00F0FF]">
                            {entry.category}
                          </span>
                          <span className="block font-body text-xs text-white truncate">{entry.title}</span>
                        </div>
                        <span className="font-telemetry text-[10px] text-[#94A3B8] shrink-0 tabular-nums">
                          {formatRelativeTime(entry.timestamp)}
                        </span>
                      </>
                    );
                    return isExt ? (
                      <a key={entry.id} href={entry.href} target="_blank" rel="noopener noreferrer" style={{ '--pk-row-idx': idx } as React.CSSProperties} className="pk-row-enter bg-[#141923] border border-[#2E3746] hover:border-[#00F0FF] rounded-[4px] p-3 flex items-center justify-between gap-2 transition-colors">
                        {content}
                      </a>
                    ) : (
                      <Link key={entry.id} href={entry.href} style={{ '--pk-row-idx': idx } as React.CSSProperties} className="pk-row-enter bg-[#141923] border border-[#2E3746] hover:border-[#00F0FF] rounded-[4px] p-3 flex items-center justify-between gap-2 transition-colors">
                        {content}
                      </Link>
                    );
                  })}
                </div>
              )}
            </section>
          </div>

          {/* SAVED CONTENT */}
          <section className="bg-[#0C1017] border border-[#2E3746] rounded-[6px] p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-display text-lg font-bold text-white">Saved Content</h2>
                  <span className="font-telemetry text-[10px] font-bold uppercase px-2 py-0.5 rounded-[4px] bg-[#141923] border border-[#2E3746] text-[#94A3B8]">
                    <RollingCounter value={filteredSaved.length} /> / <RollingCounter value={savedItems.length} /> · Browser-local
                  </span>
                </div>
                <p className="font-body text-xs text-[#94A3B8]">
                  Bookmarks stored in this browser (<code className="font-telemetry text-[#00F0FF]">localStorage</code>) — not cloud-synchronized.
                </p>
              </div>
              <input
                type="search"
                value={savedSearch}
                onChange={(e) => setSavedSearch(e.target.value)}
                placeholder="Search saved items…"
                className="h-9 w-full sm:w-56 px-3 bg-[#05070A] border border-[#2E3746] rounded-[6px] text-xs text-white placeholder-[#94A3B8]/60 focus:outline-none focus:border-[#00F0FF]"
              />
            </div>

            <div className="max-w-full overflow-x-auto scrollbar-none pb-0.5">
              <GlideSegmented
                ariaLabel="Saved content category filter"
                value={savedFilter}
                onChange={(next) => setSavedFilter(next)}
                options={SAVED_FILTERS}
              />
            </div>

            {filteredSaved.length === 0 ? (
              <div className="py-10 text-center space-y-2 border border-dashed border-[#2E3746] rounded-[6px]">
                <p className="font-display text-sm font-bold text-white">No saved items yet</p>
                <p className="font-body text-xs text-[#94A3B8]">
                  Use the bookmark icon on any story in <Link href="/news" className="text-[#00F0FF] hover:underline">News</Link> to save it here.
                </p>
              </div>
            ) : (
              <div className={`grid gap-3 ${compactSavedView ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'}`}>
                {filteredSaved.map((item, idx) => {
                  const isExt = item.href.startsWith('http');
                  return (
                    <div
                      key={`${savedFilter}_${item.id}`}
                      style={{ '--pk-stagger-idx': Math.min(idx, 10) } as React.CSSProperties}
                      className="pk-stagger pk-card-hover bg-[#141923] border border-[#2E3746] rounded-[6px] overflow-hidden flex flex-col"
                    >
                      <div className={`${compactSavedView ? 'h-20' : 'h-28'} bg-[#05070A] overflow-hidden relative`}>
                        <img
                          src={item.image || '/images/stitch/wet-sprint-cars.png'}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            removeSavedItem(item.id);
                            showToast({ tone: 'info', title: 'Item Removed', message: item.title });
                          }}
                          aria-label="Remove saved item"
                          className="absolute top-2 right-2 w-7 h-7 rounded-[4px] bg-[#05070A]/85 border border-[#2E3746] text-[#94A3B8] hover:text-[#FF1801] flex items-center justify-center cursor-pointer pk-press-squash"
                        >
                          <Icon name="close" size={14} />
                        </button>
                      </div>
                      <div className={`${compactSavedView ? 'p-2' : 'p-3'} flex flex-col gap-1 flex-1`}>
                        <span className="font-telemetry text-[9px] font-bold uppercase text-[#00F0FF]">
                          {item.subtitle || item.type}
                        </span>
                        {isExt ? (
                          <a href={item.href} target="_blank" rel="noopener noreferrer" className="font-display text-xs font-bold text-white line-clamp-2 hover:text-[#00F0FF]">
                            {item.title}
                          </a>
                        ) : (
                          <Link href={item.href} className="font-display text-xs font-bold text-white line-clamp-2 hover:text-[#00F0FF]">
                            {item.title}
                          </Link>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* TELEMETRY PRESETS (SUPABASE CRUD) */}
          <section className="bg-[#0C1017] border border-[#2E3746] rounded-[6px] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-white">Telemetry Strategy Presets</h2>
                <p className="font-body text-xs text-[#94A3B8]">
                  Cloud-synced driver &amp; circuit comparison presets stored in Supabase (<code className="font-telemetry text-[#00F0FF]">telemetry_presets</code>).
                </p>
              </div>
              {supabaseUserId && (
                <button
                  type="button"
                  onClick={() => (presetFormOpen ? resetPresetForm() : setPresetFormOpen(true))}
                  className="bg-[#141923] border border-[#2E3746] hover:border-[#00F0FF] text-white font-label text-xs font-semibold px-3 py-1.5 rounded-[4px] cursor-pointer"
                >
                  {presetFormOpen ? 'Cancel' : 'New Preset'}
                </button>
              )}
            </div>

            {presetError && (
              <div className="p-2.5 rounded-[4px] bg-[#FF1801]/10 border border-[#FF1801]/50 text-xs text-red-300">
                {presetError}
              </div>
            )}

            {!supabaseUserId ? (
              <p className="text-xs text-[#94A3B8]">
                Sign in with an active Supabase Auth session to create, edit, or delete cloud telemetry presets.
              </p>
            ) : (
              <>
                {presetFormOpen && (
                  <form onSubmit={handleSavePreset} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 p-3 bg-[#141923] border border-[#2E3746] rounded-[4px]">
                    <input
                      type="text"
                      value={presetName}
                      onChange={(e) => setPresetName(e.target.value)}
                      placeholder="Preset name"
                      required
                      className="h-9 px-2.5 bg-[#05070A] border border-[#2E3746] rounded-[4px] text-xs text-white focus:outline-none focus:border-[#00F0FF]"
                    />
                    <input
                      type="text"
                      value={presetCircuitId}
                      onChange={(e) => setPresetCircuitId(e.target.value)}
                      placeholder="Circuit ID (e.g. monza)"
                      required
                      className="h-9 px-2.5 bg-[#05070A] border border-[#2E3746] rounded-[4px] text-xs text-white focus:outline-none focus:border-[#00F0FF]"
                    />
                    <input
                      type="text"
                      value={presetDriver1}
                      onChange={(e) => setPresetDriver1(e.target.value)}
                      placeholder="Driver 1 (e.g. VER)"
                      required
                      className="h-9 px-2.5 bg-[#05070A] border border-[#2E3746] rounded-[4px] text-xs text-white focus:outline-none focus:border-[#00F0FF]"
                    />
                    <input
                      type="text"
                      value={presetDriver2}
                      onChange={(e) => setPresetDriver2(e.target.value)}
                      placeholder="Driver 2 (e.g. NOR)"
                      required
                      className="h-9 px-2.5 bg-[#05070A] border border-[#2E3746] rounded-[4px] text-xs text-white focus:outline-none focus:border-[#00F0FF]"
                    />
                    <ProgressButton
                      type="submit"
                      status={presetSaveStatus}
                      disabled={presetBusy}
                      idleLabel={editingPresetId ? 'Update' : 'Save Preset'}
                      loadingLabel="Saving…"
                      successLabel={editingPresetId ? 'Updated' : 'Saved'}
                      errorLabel="Failed"
                      className="h-9 px-3 bg-[#00F0FF] text-[#05070A] font-label text-xs font-bold rounded-[4px]"
                    />
                    <input
                      type="text"
                      value={presetNotes}
                      onChange={(e) => setPresetNotes(e.target.value)}
                      placeholder="Optional notes (e.g. low-downforce setup check)"
                      className="sm:col-span-2 lg:col-span-5 h-9 px-2.5 bg-[#05070A] border border-[#2E3746] rounded-[4px] text-xs text-white focus:outline-none focus:border-[#00F0FF]"
                    />
                  </form>
                )}

                {presets.length === 0 ? (
                  <p className="text-xs text-[#94A3B8] py-4 text-center">
                    No cloud telemetry presets saved yet.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {presets.map((p, idx) => (
                      <div
                        key={p.id || p.preset_name}
                        style={{ '--pk-stagger-idx': Math.min(idx, 10) } as React.CSSProperties}
                        className="pk-stagger pk-card-hover bg-[#141923] border border-[#2E3746] rounded-[4px] p-3 flex flex-col gap-2"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <span className="block font-display text-sm font-bold text-white truncate">{p.preset_name}</span>
                            <span className="block font-telemetry text-[10px] text-[#00F0FF] uppercase">
                              {p.circuit_id} · {p.driver_1} vs {p.driver_2}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              disabled={presetBusy}
                              onClick={() => handleEditPreset(p)}
                              className="text-[10px] font-label text-[#94A3B8] hover:text-white cursor-pointer"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              disabled={presetBusy}
                              onClick={() => handleDeletePreset(p.id)}
                              className="text-[10px] font-label text-[#94A3B8] hover:text-[#FF1801] cursor-pointer"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                        {p.notes && <p className="text-[11px] text-[#94A3B8] line-clamp-2">{p.notes}</p>}
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </section>
        </div>
      ) : (
        /* SETTINGS & INFORMATION */
        <div key="settings" className="pk-page-enter grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-8 space-y-5">
            {/* Profile Form */}
            <form onSubmit={handleSaveProfile} className="bg-[#0C1017] border border-[#2E3746] rounded-[6px] p-5 space-y-4">
              <h2 className="font-display text-lg font-bold text-white">Profile Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label htmlFor="profileDisplayName" className="block font-label text-xs font-semibold text-white">
                    Display Name
                  </label>
                  <input
                    id="profileDisplayName"
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    className="w-full h-10 px-3 bg-[#05070A] border border-[#2E3746] rounded-[6px] text-sm text-white focus:outline-none focus:border-[#00F0FF]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block font-label text-xs font-semibold text-[#94A3B8]">Email Address</label>
                  <input
                    type="text"
                    value={user?.email || user?.username || ''}
                    disabled
                    className="w-full h-10 px-3 bg-[#141923] border border-[#2E3746] rounded-[6px] text-sm text-[#94A3B8] cursor-not-allowed"
                  />
                </div>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-[#2E3746]/70">
                <SquashToggle
                  checked={compactSavedView}
                  onChange={(next) => {
                    setCompactSavedView(next);
                    if (typeof window !== 'undefined') localStorage.setItem('paddock_pref_compact', String(next));
                    showToast({ tone: 'info', title: next ? 'Compact Layout Enabled' : 'Standard Layout Restored' });
                  }}
                  label="Compact Saved Content Density"
                  description="Applies locally in your Paddock workspace."
                />
                <ProgressButton
                  type="submit"
                  status={profileSaveStatus}
                  idleLabel="Save Changes"
                  loadingLabel="Saving…"
                  successLabel="Saved"
                  errorLabel="Failed"
                  icon="save"
                  className="px-4 py-2 rounded-[6px] bg-[#00F0FF] text-[#05070A] font-label text-xs font-semibold hover:opacity-90 shrink-0"
                />
              </div>
            </form>

            {/* Avatar Presets */}
            <section className="bg-[#0C1017] border border-[#2E3746] rounded-[6px] p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-white">Avatar Preset</h2>
                <span className="font-telemetry text-[10px] uppercase text-[#94A3B8]">
                  Browser-local (<span className="text-[#00F0FF]">localStorage</span>)
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {AVATAR_PRESETS.map((preset, idx) => {
                  const selected = preset.id === selectedAvatarId;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleSelectAvatar(preset.id)}
                      style={{ '--pk-stagger-idx': Math.min(idx, 10) } as React.CSSProperties}
                      className={`pk-stagger pk-press-squash p-2.5 rounded-[6px] border flex flex-col items-center gap-1.5 transition-colors cursor-pointer ${selected
                          ? 'bg-[#141923] border-[#00F0FF]'
                          : 'bg-[#05070A] border-[#2E3746] hover:border-[#94A3B8]'
                        }`}
                    >
                      <div className={`w-11 h-11 rounded-[4px] ${preset.bgGradient} ${preset.borderColor} border overflow-hidden flex items-center justify-center`}>
                        {preset.photoUrl ? (
                          <img src={preset.photoUrl} alt={preset.name} className="w-full h-full object-cover object-top" />
                        ) : (
                          <span className="font-telemetry text-xs font-bold text-white">{preset.badgeText}</span>
                        )}
                      </div>
                      <span className="text-[10px] font-label font-semibold text-white truncate w-full text-center">
                        {preset.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Right Column: Security & Deletion */}
          <div className="lg:col-span-4 space-y-5">
            <section className="bg-[#0C1017] border border-[#2E3746] rounded-[6px] p-5 space-y-3">
              <h2 className="font-display text-base font-bold text-white">Session &amp; Security</h2>
              <p className="font-body text-xs text-[#94A3B8]">
                Role: <span className="text-white font-semibold">{user?.role || 'Paddock Verified Engineer'}</span>
              </p>
              <Link href="/update-password" className="w-full flex items-center justify-center gap-2 py-2 rounded-[6px] bg-[#141923] border border-[#2E3746] hover:border-[#00F0FF] text-xs font-label font-semibold text-white transition-colors">
                Update Password
              </Link>
              <button
                type="button"
                onClick={logout}
                className="w-full flex items-center justify-center gap-2 py-2 rounded-[6px] bg-[#FF1801]/10 border border-[#FF1801]/50 text-[#FF1801] text-xs font-label font-semibold cursor-pointer hover:bg-[#FF1801]/20 transition-colors"
              >
                <Icon name="logout" size={16} />
                Sign Out of Session
              </button>
            </section>

            <section className="bg-[#0C1017] border border-[#FF1801]/40 rounded-[6px] p-5 space-y-3">
              <h2 className="font-display text-base font-bold text-white">Danger Zone</h2>
              <p className="font-body text-xs text-[#94A3B8]">
                Permanently delete your Paddock account and Supabase profile records.
              </p>
              {deletionError && (
                <div className="p-3 rounded-[4px] bg-[#FF1801]/10 border border-[#FF1801]/50 text-xs text-red-300">
                  {deletionError}
                </div>
              )}
              {deletionSubmitted ? (
                <div className="p-3 rounded-[4px] bg-[#00FF9C]/10 border border-[#00FF9C]/40 text-xs text-[#00FF9C]">
                  Your account has been permanently deleted from Supabase Auth.
                </div>
              ) : !showDeleteConfirm ? (
                <button
                  type="button"
                  onClick={() => {
                    setDeletionError('');
                    setShowDeleteConfirm(true);
                  }}
                  className="w-full py-2 rounded-[6px] border border-[#FF1801]/60 text-[#FF1801] font-label text-xs font-semibold hover:bg-[#FF1801]/10 cursor-pointer"
                >
                  Delete Account
                </button>
              ) : (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    setDeletionError('');
                    setDeletionSubmitting(true);
                    setDeleteStatus('loading');
                    try {
                      const res = await fetch('/api/account', { method: 'DELETE' });
                      const data = await res.json().catch(() => ({}));
                      if (!res.ok || !data.success) {
                        const msg = data.message || `Account deletion failed (${res.status}).`;
                        setDeletionError(msg);
                        setDeleteStatus('error');
                        showToast({ tone: 'error', title: 'Deletion Failed', message: msg });
                        setTimeout(() => setDeleteStatus('idle'), 2400);
                        return;
                      }
                      setDeleteStatus('success');
                      setDeletionSubmitted(true);
                      showToast({ tone: 'success', title: 'Account Deleted', message: 'Signing out…' });
                      setTimeout(() => logout(), 1200);
                    } catch {
                      setDeletionError('Network error while contacting /api/account.');
                      setDeleteStatus('error');
                      showToast({ tone: 'error', title: 'Network Error', message: 'Unable to contact /api/account.' });
                      setTimeout(() => setDeleteStatus('idle'), 2400);
                    } finally {
                      setDeletionSubmitting(false);
                    }
                  }}
                  className="space-y-2.5"
                >
                  <textarea
                    value={deleteReason}
                    onChange={(e) => setDeleteReason(e.target.value)}
                    placeholder="Optional reason for leaving…"
                    className="w-full p-2.5 bg-[#05070A] border border-[#2E3746] rounded-[4px] text-xs text-white focus:outline-none focus:border-[#FF1801]"
                    rows={3}
                  />
                  <div className="flex gap-2">
                    <button type="button" disabled={deletionSubmitting} onClick={() => setShowDeleteConfirm(false)} className="flex-1 py-2 rounded-[4px] bg-[#141923] text-xs text-[#94A3B8] cursor-pointer disabled:opacity-50 pk-press-squash">
                      Cancel
                    </button>
                    <ProgressButton
                      type="submit"
                      status={deleteStatus}
                      disabled={deletionSubmitting}
                      idleLabel="Confirm Delete"
                      loadingLabel="Deleting…"
                      successLabel="Deleted"
                      errorLabel="Failed"
                      className="flex-1 py-2 rounded-[4px] bg-[#FF1801] text-[#05070A] text-xs font-bold"
                    />
                  </div>
                </form>
              )}
            </section>
          </div>
        </div>
      )}
    </div>
  );
}
