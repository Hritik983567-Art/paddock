'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useSeason } from '../contexts/SeasonContext';
import { getJSON, API_BASE, fetchCircuitWeather, WeatherData } from '../utils/api';
import { RacePredictionResponse } from '../lib/racePredictorService';
import { getOfficialRaceResults } from '../lib/raceResultsService';
import { getDriverMediaProfile } from '../lib/driverMediaService';
import { OFFICIAL_2027_TEAMS } from '../lib/teammateDataService';
import { Icon } from '../components/ui/Icon';
import { GlideSegmented, InteractiveCard, ProgressButton, ProgressButtonStatus, ProgressRing, RollingCounter, SquashToggle } from '../components/ui/Motion';
import { useToast } from '../components/ui/Toast';

import PredictorHeader, { CalendarRaceInfo } from './components/PredictorHeader';
import PredictedWinnerBanner from './components/PredictedWinnerBanner';
import ProbabilityTable from './components/ProbabilityTable';
import ExplanationsPanel from './components/ExplanationsPanel';
import PredictionHistoryComparison from './components/PredictionHistoryComparison';
import PredictionHistoryLedger from './components/PredictionHistoryLedger';
import {
  QualifyingNotCompletedState,
  PredictorLoadingSkeleton,
  PredictorErrorState,
  ProvisionalDataNotice
} from './components/PredictorStatusStates';

interface CalendarRace {
  round: string;
  raceName: string;
  date: string;
  Circuit: {
    circuitId: string;
    circuitName: string;
    Location: {
      locality: string;
      country: string;
      lat?: string;
      long?: string;
    };
  };
}

const DEFAULT_CALENDAR_RACES: CalendarRace[] = [
  {
    round: '1',
    raceName: 'Australian Grand Prix',
    date: '2026-03-08',
    Circuit: {
      circuitId: 'albert_park',
      circuitName: 'Albert Park Grand Prix Circuit',
      Location: { locality: 'Melbourne', country: 'Australia' }
    }
  },
  {
    round: '2',
    raceName: 'Chinese Grand Prix',
    date: '2026-03-15',
    Circuit: {
      circuitId: 'shanghai',
      circuitName: 'Shanghai International Circuit',
      Location: { locality: 'Shanghai', country: 'China' }
    }
  },
  {
    round: '3',
    raceName: 'Japanese Grand Prix',
    date: '2026-03-29',
    Circuit: {
      circuitId: 'suzuka',
      circuitName: 'Suzuka Circuit',
      Location: { locality: 'Suzuka', country: 'Japan' }
    }
  },
  {
    round: '4',
    raceName: 'Miami Grand Prix',
    date: '2026-05-03',
    Circuit: {
      circuitId: 'miami',
      circuitName: 'Miami International Autodrome',
      Location: { locality: 'Miami', country: 'USA' }
    }
  },
  {
    round: '5',
    raceName: 'Canadian Grand Prix',
    date: '2026-05-24',
    Circuit: {
      circuitId: 'villeneuve',
      circuitName: 'Circuit Gilles Villeneuve',
      Location: { locality: 'Montreal', country: 'Canada' }
    }
  },
  {
    round: '6',
    raceName: 'Monaco Grand Prix',
    date: '2026-06-07',
    Circuit: {
      circuitId: 'monaco',
      circuitName: 'Circuit de Monaco',
      Location: { locality: 'Monte Carlo', country: 'Monaco' }
    }
  },
  {
    round: '7',
    raceName: 'Barcelona Grand Prix',
    date: '2026-06-14',
    Circuit: {
      circuitId: 'catalunya',
      circuitName: 'Circuit de Barcelona-Catalunya',
      Location: { locality: 'Barcelona', country: 'Spain' }
    }
  },
  {
    round: '8',
    raceName: 'Austrian Grand Prix',
    date: '2026-06-28',
    Circuit: {
      circuitId: 'red_bull_ring',
      circuitName: 'Red Bull Ring',
      Location: { locality: 'Spielberg', country: 'Austria' }
    }
  },
  {
    round: '9',
    raceName: 'British Grand Prix',
    date: '2026-07-05',
    Circuit: {
      circuitId: 'silverstone',
      circuitName: 'Silverstone Circuit',
      Location: { locality: 'Silverstone', country: 'UK' }
    }
  },
  {
    round: '10',
    raceName: 'Belgian Grand Prix',
    date: '2026-07-19',
    Circuit: {
      circuitId: 'spa',
      circuitName: 'Circuit de Spa-Francorchamps',
      Location: { locality: 'Spa', country: 'Belgium' }
    }
  },
  {
    round: '11',
    raceName: 'Hungarian Grand Prix',
    date: '2026-07-26',
    Circuit: {
      circuitId: 'hungaroring',
      circuitName: 'Hungaroring',
      Location: { locality: 'Budapest', country: 'Hungary' }
    }
  },
  {
    round: '12',
    raceName: 'Dutch Grand Prix',
    date: '2026-08-23',
    Circuit: {
      circuitId: 'zandvoort',
      circuitName: 'Circuit Park Zandvoort',
      Location: { locality: 'Zandvoort', country: 'Netherlands' }
    }
  },
  {
    round: '13',
    raceName: 'Italian Grand Prix',
    date: '2026-09-06',
    Circuit: {
      circuitId: 'monza',
      circuitName: 'Autodromo Nazionale di Monza',
      Location: { locality: 'Monza', country: 'Italy' }
    }
  },
  {
    round: '14',
    raceName: 'Spanish Grand Prix',
    date: '2026-09-13',
    Circuit: {
      circuitId: 'madring',
      circuitName: 'Madring',
      Location: { locality: 'Madrid', country: 'Spain' }
    }
  },
  {
    round: '15',
    raceName: 'Azerbaijan Grand Prix',
    date: '2026-09-26',
    Circuit: {
      circuitId: 'baku',
      circuitName: 'Baku City Circuit',
      Location: { locality: 'Baku', country: 'Azerbaijan' }
    }
  },
  {
    round: '16',
    raceName: 'Sepang Grand Prix',
    date: '2026-10-04',
    Circuit: {
      circuitId: 'sepang',
      circuitName: 'Sepang International Circuit',
      Location: { locality: 'Kuala Lumpur', country: 'Malaysia' }
    }
  },
  {
    round: '17',
    raceName: 'Singapore Grand Prix',
    date: '2026-10-11',
    Circuit: {
      circuitId: 'marina_bay',
      circuitName: 'Marina Bay Street Circuit',
      Location: { locality: 'Marina Bay', country: 'Singapore' }
    }
  },
  {
    round: '18',
    raceName: 'United States Grand Prix',
    date: '2026-10-25',
    Circuit: {
      circuitId: 'americas',
      circuitName: 'Circuit of the Americas',
      Location: { locality: 'Austin', country: 'USA' }
    }
  },
  {
    round: '19',
    raceName: 'Mexico City Grand Prix',
    date: '2026-11-01',
    Circuit: {
      circuitId: 'rodriguez',
      circuitName: 'Autódromo Hermanos Rodríguez',
      Location: { locality: 'Mexico City', country: 'Mexico' }
    }
  },
  {
    round: '20',
    raceName: 'Brazilian Grand Prix',
    date: '2026-11-08',
    Circuit: {
      circuitId: 'interlagos',
      circuitName: 'Autódromo José Carlos Pace',
      Location: { locality: 'São Paulo', country: 'Brazil' }
    }
  },
  {
    round: '21',
    raceName: 'Las Vegas Grand Prix',
    date: '2026-11-22',
    Circuit: {
      circuitId: 'vegas',
      circuitName: 'Las Vegas Strip Street Circuit',
      Location: { locality: 'Las Vegas', country: 'USA' }
    }
  },
  {
    round: '22',
    raceName: 'Qatar Grand Prix',
    date: '2026-11-29',
    Circuit: {
      circuitId: 'losail',
      circuitName: 'Lusail International Circuit',
      Location: { locality: 'Lusail', country: 'Qatar' }
    }
  },
  {
    round: '23',
    raceName: 'Abu Dhabi Grand Prix',
    date: '2026-12-06',
    Circuit: {
      circuitId: 'yas_marina',
      circuitName: 'Yas Marina Circuit',
      Location: { locality: 'Abu Dhabi', country: 'UAE' }
    }
  }
];

function isRaceDateCompleted(dateStr?: string): boolean {
  if (!dateStr) return false;
  const raceDate = new Date(dateStr + 'T23:59:59Z');
  return !isNaN(raceDate.getTime()) && raceDate.getTime() <= Date.now();
}

function getNextUpcomingRaceRound(races: CalendarRace[]): string {
  const now = Date.now();
  const upcoming = races.find(r => {
    const raceEndTime = new Date(r.date + 'T23:59:59Z').getTime();
    return !isNaN(raceEndTime) && raceEndTime > now;
  });
  if (upcoming) {
    return upcoming.round;
  }
  return races[0]?.round || '1';
}

const DEFAULT_UPCOMING_INFO: CalendarRaceInfo = {
  round: '20',
  raceName: 'Brazilian Grand Prix',
  circuitId: 'interlagos',
  circuitName: 'Autódromo José Carlos Pace',
  country: 'Brazil',
  date: '2026-11-08'
};

export default function RacePredictorPage() {
  const { selectedSeason } = useSeason();
  const activeSeason = selectedSeason || '2026';

  // Active Upcoming Race Focus: Automatically points to the next upcoming race (e.g. Round 21 São Paulo Grand Prix)
  const [selectedRound, setSelectedRound] = useState<string>(() => getNextUpcomingRaceRound(DEFAULT_CALENDAR_RACES));
  const [calendarRaces, setCalendarRaces] = useState<CalendarRace[]>(DEFAULT_CALENDAR_RACES);
  
  // Historical Records & Accuracy Audit State
  const [isViewingHistory, setIsViewingHistory] = useState<boolean>(false);
  const [historySeason, setHistorySeason] = useState<string>('2026');
  const [historyRound, setHistoryRound] = useState<string>('20');
  const [actualResults, setActualResults] = useState<Record<string, number>>({});
  const [actualWinnerCode, setActualWinnerCode] = useState<string | undefined>(undefined);
  const [showResultsComparison, setShowResultsComparison] = useState<boolean>(true);

  // Prediction API State
  const [predictionData, setPredictionData] = useState<RacePredictionResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [_isSimulationMode, setIsSimulationMode] = useState<boolean>(false);

  // 1. Fetch Calendar Races for Active Season
  useEffect(() => {
    let isCancelled = false;

    async function loadCalendar() {
      try {
        if (activeSeason === '2027' || activeSeason === '2026') {
          try {
            const localRes = await fetch(`/data/circuits/${activeSeason}/calendar.json`);
            if (localRes.ok) {
              const localData = await localRes.json();
              const races: CalendarRace[] = (localData.races || []).map((r: any) => ({
                round: r.round,
                raceName: r.raceName,
                date: r.date,
                Circuit: {
                  circuitId: r.circuitId,
                  circuitName: r.circuitName,
                  Location: {
                    locality: r.locality || '',
                    country: r.country || ''
                  }
                }
              }));
              if (!isCancelled && races.length > 0) {
                setCalendarRaces(races);
                if (!isViewingHistory) {
                  setSelectedRound(getNextUpcomingRaceRound(races));
                }
                return;
              }
            }
          } catch {
            // fallback to DEFAULT_CALENDAR_RACES below
          }
          if (!isCancelled) {
            setCalendarRaces(DEFAULT_CALENDAR_RACES);
            if (!isViewingHistory) {
              setSelectedRound(getNextUpcomingRaceRound(DEFAULT_CALENDAR_RACES));
            }
          }
          return;
        }
        const data = await getJSON<{ MRData?: { RaceTable?: { Races?: CalendarRace[] } } }>(
          `${API_BASE}/${activeSeason}.json`
        );
        const races = data?.MRData?.RaceTable?.Races || [];

        if (!isCancelled && races.length > 0) {
          setCalendarRaces(races);
          if (!isViewingHistory) {
            setSelectedRound(getNextUpcomingRaceRound(races));
          }
        } else if (!isCancelled) {
          setCalendarRaces(DEFAULT_CALENDAR_RACES);
          if (!isViewingHistory) {
            setSelectedRound(getNextUpcomingRaceRound(DEFAULT_CALENDAR_RACES));
          }
        }
      } catch {
        if (!isCancelled) {
          setCalendarRaces(DEFAULT_CALENDAR_RACES);
          if (!isViewingHistory) {
            setSelectedRound(getNextUpcomingRaceRound(DEFAULT_CALENDAR_RACES));
          }
        }
      }
    }

    loadCalendar();
    return () => { isCancelled = true; };
  }, [activeSeason, isViewingHistory]);

  // 2. Fetch Prediction for Selected Race (Active Upcoming or Historical)
  const fetchPrediction = useCallback(async (
    seasonToFetch: string, 
    roundToFetch: string, 
    forceRefresh = false, 
    simulate = false
  ): Promise<RacePredictionResponse | null> => {
    setIsLoading(true);
    setErrorMsg(null);

    const raceId = `${seasonToFetch}_${roundToFetch}`;
    const queryParams: string[] = [];
    if (forceRefresh) queryParams.push('refresh=true');
    if (simulate) queryParams.push('simulate=true');
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';

    let lastError: any = null;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const res = await fetch(`/api/predictions/race/${raceId}${query}`);
        let data: RacePredictionResponse;
        try {
          data = await res.json();
        } catch {
          throw new Error(`Invalid response received from race prediction service (Status: ${res.status}).`);
        }

        if (!res.ok && res.status !== 200 && data.status !== 'unavailable') {
          throw new Error(data.message || `Prediction service returned status ${res.status}`);
        }

        setPredictionData(data);
        setIsLoading(false);
        return data;
      } catch (err: any) {
        lastError = err;
        if (attempt === 0) {
          await new Promise(r => setTimeout(r, 800));
        }
      }
    }

    setErrorMsg(lastError?.message || 'Unable to connect to the Paddock Race Predictor service.');
    setPredictionData(null);
    setIsLoading(false);
    return null;
  }, []);

  // Fetch prediction and official results whenever active season or selected round changes
  useEffect(() => {
    if (isViewingHistory) return;

    let isCancelled = false;

    async function loadUpcomingData() {
      await fetchPrediction(activeSeason, selectedRound);
      if (isCancelled) return;

      const currentRaceObj = calendarRaces.find(r => r.round === selectedRound);
      // Strictly prevent unheld 2026 races from evaluating as completed
      const isCompleted = activeSeason !== '2026' && isRaceDateCompleted(currentRaceObj?.date);

      if (isCompleted) {
        const { actualWinnerCode: winner, actualResults: results } = await getOfficialRaceResults(activeSeason, selectedRound);
        if (isCancelled) return;

        setActualResults(results);
        setActualWinnerCode(winner);
      } else {
        setActualResults({});
        setActualWinnerCode(undefined);
      }
    }

    loadUpcomingData();

    return () => {
      isCancelled = true;
    };
  }, [activeSeason, selectedRound, isViewingHistory, fetchPrediction]);

  // Handle selecting a historical completed race from the accuracy ledger
  const handleSelectHistoricalRound = async (season: string, round: string) => {
    setIsViewingHistory(true);
    setHistorySeason(season);
    setHistoryRound(round);

    // 1. Fetch official race finishing results
    const { actualWinnerCode: winner, actualResults: results } = await getOfficialRaceResults(season, round);
    setActualResults(results);
    setActualWinnerCode(winner);

    // 2. Fetch calibrated post-qualifying predictions for this completed race
    await fetchPrediction(season, round, false);
  };

  // Return to active upcoming race focus
  const handleReturnToUpcoming = () => {
    const nextUpcoming = getNextUpcomingRaceRound(calendarRaces);
    setSelectedRound(nextUpcoming);
    setActualResults({});
    setActualWinnerCode(undefined);
    setIsViewingHistory(false);
  };

  // Resolve Active & Next Grand Prix Info
  const currentRaceIndex = calendarRaces.findIndex(r => r.round === selectedRound);
  const currentRaw = currentRaceIndex !== -1 ? calendarRaces[currentRaceIndex] : null;

  const currentRace: CalendarRaceInfo = isViewingHistory ? {
    round: historyRound,
    raceName: predictionData?.circuitName ? `${predictionData.circuitName} Grand Prix` : `Round ${historyRound} Grand Prix`,
    circuitId: predictionData?.circuitId || 'interlagos',
    circuitName: predictionData?.circuitName || 'Autódromo José Carlos Pace',
    country: predictionData?.country || 'Brazil',
    date: predictionData?.generatedAtUtc?.split('T')[0] || `${historySeason}`
  } : currentRaw ? {
    round: currentRaw.round,
    raceName: currentRaw.raceName,
    circuitId: currentRaw.Circuit?.circuitId || 'interlagos',
    circuitName: currentRaw.Circuit?.circuitName || 'Autódromo José Carlos Pace',
    country: currentRaw.Circuit?.Location?.country || 'Brazil',
    date: currentRaw.date
  } : DEFAULT_UPCOMING_INFO;

  const nextRaw = currentRaceIndex !== -1 && currentRaceIndex < calendarRaces.length - 1 
    ? calendarRaces[currentRaceIndex + 1] 
    : undefined;

  const nextRace = nextRaw ? {
    round: nextRaw.round,
    raceName: nextRaw.raceName,
    circuitId: nextRaw.Circuit?.circuitId || 'vegas',
    circuitName: nextRaw.Circuit?.circuitName || 'Las Vegas Strip Circuit',
    country: nextRaw.Circuit?.Location?.country || 'USA',
    date: nextRaw.date
  } : undefined;

  const isCurrentRaceDateCompleted = activeSeason !== '2026' && isRaceDateCompleted(currentRace.date);
  const isCompletedRace = isViewingHistory || isCurrentRaceDateCompleted || (predictionData?.status === 'success' && Object.keys(actualResults).length > 0 && actualWinnerCode !== undefined);

  const [predictorTab, setPredictorTab] = useState<'paddock' | 'mine' | 'accuracy'>('paddock');
  const [myPick, setMyPick] = useState<{ p1: string; p2: string; p3: string }>({ p1: '', p2: '', p3: '' });
  const [myPickSaved, setMyPickSaved] = useState(false);
  const [trackWeather, setTrackWeather] = useState<WeatherData | null>(null);

  useEffect(() => {
    const lat = currentRaw?.Circuit?.Location?.lat;
    const lon = currentRaw?.Circuit?.Location?.long;
    if (!lat || !lon) {
      setTrackWeather(null);
      return;
    }
    let active = true;
    fetchCircuitWeather(lat, lon)
      .then((w) => { if (active) setTrackWeather(w); })
      .catch(() => { if (active) setTrackWeather(null); });
    return () => { active = false; };
  }, [currentRaw]);

  const pickKey = `paddock_user_pick_${activeSeason}_${selectedRound}`;
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const raw = localStorage.getItem(pickKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        setMyPick({ p1: parsed?.p1 || '', p2: parsed?.p2 || '', p3: parsed?.p3 || '' });
      } else {
        setMyPick({ p1: '', p2: '', p3: '' });
      }
    } catch {
      setMyPick({ p1: '', p2: '', p3: '' });
    }
    setMyPickSaved(false);
    setMyPickStatus('idle');
  }, [pickKey]);

  const [myPickStatus, setMyPickStatus] = useState<ProgressButtonStatus>('idle');
  const [savedPickList, setSavedPickList] = useState<Array<{ key: string; season: string; round: string; p1: string; p2: string; p3: string; savedAt: string }>>([]);
  const { showToast } = useToast();

  const refreshSavedPickList = useCallback(() => {
    if (typeof window === 'undefined') return;
    const entries: Array<{ key: string; season: string; round: string; p1: string; p2: string; p3: string; savedAt: string }> = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k || !k.startsWith('paddock_user_pick_')) continue;
      const match = k.match(/^paddock_user_pick_(\d+)_(\d+)$/);
      if (!match) continue;
      try {
        const parsed = JSON.parse(localStorage.getItem(k) || '{}');
        if (parsed?.p1 && parsed?.p2 && parsed?.p3) {
          entries.push({
            key: k,
            season: match[1],
            round: match[2],
            p1: parsed.p1,
            p2: parsed.p2,
            p3: parsed.p3,
            savedAt: parsed.savedAt || '',
          });
        }
      } catch {
        // skip corrupted item
      }
    }
    entries.sort((a, b) => (b.savedAt || '').localeCompare(a.savedAt || ''));
    setSavedPickList(entries);
  }, []);

  useEffect(() => {
    refreshSavedPickList();
  }, [refreshSavedPickList, activeSeason, selectedRound]);

  const handleDeleteSavedPick = (key: string) => {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(key);
    refreshSavedPickList();
    if (key === pickKey) {
      setMyPick({ p1: '', p2: '', p3: '' });
      setMyPickSaved(false);
    }
    showToast({ tone: 'info', title: 'Pick Removed', message: 'Deleted from local Paddock workspace.' });
  };

  const pickDriverOptions = (predictionData?.predictions && predictionData.predictions.length > 0)
    ? predictionData.predictions.map((d) => ({
        code: d.driverCode,
        label: `${d.driverCode} · ${getDriverMediaProfile(d.driverId, String(activeSeason)).name} (${d.constructorName})`,
      }))
    : OFFICIAL_2027_TEAMS.flatMap((team) =>
        team.drivers.map((d) => ({
          code: d.code,
          label: `${d.code} · #${d.permanentNumber} ${d.name} (${team.constructorName})`,
        }))
      );

  const handleSaveMyPick = (e: React.FormEvent) => {
    e.preventDefault();
    if (!myPick.p1 || !myPick.p2 || !myPick.p3) {
      setMyPickStatus('error');
      showToast({ tone: 'warning', title: 'Incomplete Podium', message: 'Select P1, P2, and P3 before saving.' });
      setTimeout(() => setMyPickStatus('idle'), 2000);
      return;
    }
    if (new Set([myPick.p1, myPick.p2, myPick.p3]).size < 3) {
      setMyPickStatus('error');
      showToast({ tone: 'warning', title: 'Duplicate Driver', message: 'Choose three different drivers for P1, P2, and P3.' });
      setTimeout(() => setMyPickStatus('idle'), 2200);
      return;
    }
    setMyPickStatus('loading');
    try {
      if (typeof window !== 'undefined') {
        localStorage.setItem(pickKey, JSON.stringify({ ...myPick, savedAt: new Date().toISOString() }));
      }
      refreshSavedPickList();
      setMyPickSaved(true);
      setMyPickStatus('success');
      showToast({
        tone: 'success',
        title: `Saved for ${activeSeason} Round ${currentRace.round}`,
        message: `P1 ${myPick.p1} · P2 ${myPick.p2} · P3 ${myPick.p3} (stored locally)`,
      });
      setTimeout(() => {
        setMyPickStatus('idle');
      }, 2400);
    } catch {
      setMyPickStatus('error');
      showToast({ tone: 'error', title: 'Save Failed', message: 'Unable to save pick to local storage.' });
      setTimeout(() => setMyPickStatus('idle'), 2400);
    }
  };

  const podiumTop3 = (predictionData?.predictions || []).slice(0, 3);
  const hasSavedPick = Boolean(myPick.p1 && myPick.p2 && myPick.p3);

  return (
    <div className="relative z-10 max-w-[1440px] mx-auto flex flex-col gap-5 text-white font-body">
      {/* 1. Grand Prix Spotlight Header */}
      <PredictorHeader
        currentRace={currentRace}
        nextRace={nextRace}
        predictionData={predictionData}
        isLoading={isLoading}
        onRefresh={async () => {
          const targetSeason = isViewingHistory ? historySeason : activeSeason;
          const targetRound = isViewingHistory ? historyRound : selectedRound;
          const result = await fetchPrediction(targetSeason, targetRound, true);
          if (result && result.status !== 'unavailable') {
            showToast({ tone: 'success', title: 'Prediction Refreshed', message: `${targetSeason} R${targetRound} forecast updated.` });
          } else if (result?.status === 'unavailable') {
            showToast({ tone: 'info', title: 'Pre-Qualifying', message: 'Official forecast unlocks after qualifying.' });
          } else {
            showToast({ tone: 'error', title: 'Refresh Failed', message: 'Prediction service could not be reached.' });
          }
        }}
        isQualifyingCompleted={predictionData?.qualifyingStatus?.isCompleted}
        isCompletedRace={isCompletedRace}
        onToggleHistoryLedger={() => setIsViewingHistory(prev => !prev)}
        isViewingHistory={isViewingHistory}
        onReturnToUpcoming={handleReturnToUpcoming}
        calendarRaces={calendarRaces.map(r => ({
          round: r.round,
          raceName: r.raceName,
          circuitId: r.Circuit?.circuitId || '',
          circuitName: r.Circuit?.circuitName || '',
          country: r.Circuit?.Location?.country || '',
          date: r.date
        }))}
        onSelectRound={(round) => {
          setSelectedRound(round);
        }}
      />

      {/* STITCH 3-TAB SEGMENTED NAVIGATION (Tap Pill Glide) */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <GlideSegmented
          ariaLabel="Predictor Sections"
          value={predictorTab}
          onChange={(next) => setPredictorTab(next as 'paddock' | 'mine' | 'accuracy')}
          options={[
            { id: 'paddock', label: 'PADDOCK PREDICTION' },
            { id: 'mine', label: 'MY PREDICTION' },
            { id: 'accuracy', label: 'RESULTS & ACCURACY' },
          ]}
        />

        <div className="flex items-center gap-2 font-telemetry text-[11px] font-bold">
          <span className="px-2.5 py-1 rounded-[4px] bg-[#0C1017] border border-[#2E3746] text-[#94A3B8]">
            YOUR ENTRY: <span className={hasSavedPick ? 'text-[#00FF9C]' : 'text-[#FFB800]'}>{hasSavedPick ? 'SUBMITTED' : 'DRAFT'}</span>
          </span>
          <span className="px-2.5 py-1 rounded-[4px] bg-[#0C1017] border border-[#2E3746] text-[#00F0FF]">
            {predictionData?.predictions?.length || 22} DRIVERS
          </span>
        </div>
      </div>

      {/* TAB: MY PREDICTION (Personal Podium Pick saved cleanly in localStorage) */}
      {predictorTab === 'mine' && (
        <div className="flex flex-col gap-5">
        <form onSubmit={handleSaveMyPick} className="bg-[#0C1017] border border-[#2E3746] rounded-[6px] p-5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2E3746] pb-3">
            <div>
              <h2 className="font-display text-xl font-bold text-white uppercase">My Podium Prediction — {currentRace.raceName}</h2>
              <p className="font-body text-xs text-[#94A3B8]">Pick your top three finishers for {activeSeason} Round {currentRace.round}. Stored locally in this browser (not yet cloud-synced).</p>
            </div>
            {(myPickSaved || hasSavedPick) && (
              <span className="font-telemetry text-xs font-bold text-[#00FF9C] inline-flex items-center gap-1">
                <Icon name="check_circle" size={16} /> SAVED LOCALLY
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {(['p1', 'p2', 'p3'] as const).map((slot, i) => (
              <InteractiveCard
                key={slot}
                tilt
                spotlight
                maxTiltDeg={3}
                style={{ '--pk-stagger-idx': i } as React.CSSProperties}
                className="pk-stagger bg-[#141923] border border-[#2E3746] rounded-[6px] p-4 space-y-2"
              >
                <label htmlFor={`pick-${slot}`} className={`relative z-10 block font-telemetry text-xs font-bold uppercase ${i === 0 ? 'text-[#00F0FF]' : 'text-[#94A3B8]'}`}>
                  P{i + 1} · {i === 0 ? 'Race Winner' : i === 1 ? 'Second Place' : 'Third Place'}
                </label>
                <select
                  id={`pick-${slot}`}
                  value={myPick[slot]}
                  onChange={(e) => {
                    setMyPickSaved(false);
                    setMyPick((prev) => ({ ...prev, [slot]: e.target.value }));
                  }}
                  className="relative z-10 w-full h-10 px-3 bg-[#05070A] border border-[#2E3746] rounded-[4px] text-xs font-telemetry font-bold text-white focus:outline-none focus:border-[#00F0FF]"
                >
                  <option value="">Select driver…</option>
                  {pickDriverOptions.map((opt) => (
                    <option key={opt.code} value={opt.code}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </InteractiveCard>
            ))}
          </div>

          <div className="flex items-center justify-between flex-wrap gap-3">
            <SquashToggle
              checked={showResultsComparison}
              onChange={(next) => setShowResultsComparison(next)}
              label="Compare Against Actual Results"
              description="Toggle overlay comparison when official classifications are available."
            />
            <ProgressButton
              type="submit"
              status={myPickStatus}
              idleLabel="Save My Prediction"
              loadingLabel="Saving…"
              successLabel="Saved"
              errorLabel="Check Selection"
              icon="save"
              className="px-5 py-2.5 rounded-[6px] bg-[#00F0FF] text-[#05070A] font-label text-xs font-bold uppercase tracking-wider hover:opacity-90"
            />
          </div>
        </form>

        {/* Saved Local Picks List */}
        <div className="bg-[#0C1017] border border-[#2E3746] rounded-[6px] p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2E3746] pb-2.5">
            <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider">
              Saved Podium Picks ({savedPickList.length})
            </h3>
            <span className="font-telemetry text-[10px] text-[#94A3B8] uppercase">
              Local browser storage
            </span>
          </div>
          {savedPickList.length === 0 ? (
            <p className="text-xs text-[#94A3B8]">
              No picks saved yet. Select P1, P2, and P3 above and click <strong className="text-white">Save My Prediction</strong>.
            </p>
          ) : (
            <div className="space-y-2">
              {savedPickList.map((entry) => (
                <div
                  key={entry.key}
                  className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-[4px] bg-[#141923] border border-[#2E3746]"
                >
                  <div className="flex flex-wrap items-center gap-3 font-telemetry text-xs">
                    <span className="px-2 py-0.5 rounded bg-[#05070A] border border-[#00F0FF]/40 text-[#00F0FF] font-bold">
                      {entry.season} R{entry.round}
                    </span>
                    <span className="text-white font-bold">
                      P1 <span className="text-[#00FF9C]">{entry.p1}</span>
                      {' · '}P2 <span className="text-white">{entry.p2}</span>
                      {' · '}P3 <span className="text-[#FFB800]">{entry.p3}</span>
                    </span>
                    {entry.savedAt && (
                      <span className="text-[10px] text-[#94A3B8]">
                        {new Date(entry.savedAt).toLocaleString()}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteSavedPick(entry.key)}
                    className="px-2.5 py-1 rounded text-[11px] font-telemetry font-bold text-red-300 border border-red-500/40 hover:bg-red-950/50 cursor-pointer transition-colors"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
        </div>
      )}

      {/* TAB: RESULTS & ACCURACY */}
      {predictorTab === 'accuracy' && (
        <div className="flex flex-col gap-5">
          {isCompletedRace && Object.keys(actualResults).length > 0 && (
            <PredictionHistoryComparison
              predictions={predictionData?.predictions || []}
              actualResults={actualResults}
              actualWinnerCode={actualWinnerCode}
              isCompletedRace={true}
              showComparison={showResultsComparison}
              onToggleCompare={() => setShowResultsComparison(prev => !prev)}
            />
          )}
          <PredictionHistoryLedger
            onSelectRound={(r, s) => {
              handleSelectHistoricalRound(r, s);
              setPredictorTab('paddock');
            }}
            selectedRound={historyRound}
            selectedSeason={isViewingHistory ? historySeason : activeSeason}
            onReturnToActive={handleReturnToUpcoming}
            isViewingHistory={isViewingHistory}
          />
        </div>
      )}

      {/* 2. Loading State */}
      {predictorTab === 'paddock' && isLoading && <PredictorLoadingSkeleton />}

      {/* 3. Error State */}
      {predictorTab === 'paddock' && !isLoading && errorMsg && (
        <PredictorErrorState 
          message={errorMsg} 
          onRetry={() => {
            if (isViewingHistory) {
              fetchPrediction(historySeason, historyRound, true);
            } else {
              fetchPrediction(activeSeason, selectedRound, true);
            }
          }} 
        />
      )}

      {/* 4. Strict Pre-Qualifying State (Upcoming Race Focus) */}
      {predictorTab === 'paddock' && !isLoading && !errorMsg && !isViewingHistory && !isCompletedRace && predictionData?.status === 'unavailable' && (
        <>
          <QualifyingNotCompletedState
            raceName={currentRace.raceName}
            season={activeSeason}
            round={selectedRound}
            onRunSimulation={() => {
              setIsSimulationMode(true);
              fetchPrediction(activeSeason, selectedRound, false, true);
            }}
          />

          {/* Historical Accuracy Ledger displayed below holding card so user can browse past data records */}
          <PredictionHistoryLedger
            onSelectRound={handleSelectHistoricalRound}
            selectedRound={historyRound}
            selectedSeason={isViewingHistory ? historySeason : activeSeason}
            onReturnToActive={handleReturnToUpcoming}
            isViewingHistory={isViewingHistory}
          />
        </>
      )}

      {/* 5. Post-Qualifying Predictions Unlocked OR Completed Grand Prix OR Provisional Simulation */}
      {predictorTab === 'paddock' && !isLoading && !errorMsg && (isCompletedRace || predictionData?.status === 'success' || predictionData?.status === 'provisional') && (
        <>
          {/* STITCH PODIUM FORECAST (7 cols) + TRACK & CIRCUIT CONDITIONS (5 cols) */}
          {podiumTop3.length === 3 && (
            <section
              style={{ '--pk-stagger-idx': 0 } as React.CSSProperties}
              className="pk-stagger grid grid-cols-1 lg:grid-cols-12 gap-4"
            >
              <div className="lg:col-span-7 bg-[#0C1017] border border-[#2E3746] rounded-[6px] p-5 flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2E3746] pb-3">
                  <h2 className="font-display text-lg font-bold text-white">Podium Forecast</h2>
                  <span className="font-telemetry text-[11px] font-bold text-[#00F0FF] uppercase tabular-nums">
                    Leading Contender: {podiumTop3[0].driverCode} (<RollingCounter value={podiumTop3[0].winProbabilityPct} decimals={1} suffix="%" />)
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {podiumTop3.map((entry, idx) => {
                    const prof = getDriverMediaProfile(entry.driverId, String(isViewingHistory ? historySeason : activeSeason));
                    const isP1 = idx === 0;
                    return (
                      <InteractiveCard
                        key={entry.driverId}
                        tilt
                        spotlight
                        maxTiltDeg={3.5}
                        style={{ '--pk-stagger-idx': idx + 1 } as React.CSSProperties}
                        className={`pk-stagger bg-[#141923] border rounded-[6px] flex flex-col ${
                          isP1 ? 'border-[#00F0FF]' : 'border-[#2E3746]'
                        }`}
                      >
                        <div className="relative z-10 h-36 bg-[#05070A] overflow-hidden flex items-center justify-center">
                          {prof?.headshotUrl ? (
                            <img src={prof.headshotUrl} alt={prof.name || entry.driverCode} className="w-full h-full object-cover object-top" />
                          ) : (
                            <span className="font-telemetry text-2xl font-bold text-[#94A3B8]">{entry.driverCode}</span>
                          )}
                          <div className="absolute top-2 right-2 bg-[#05070A]/85 rounded-full p-0.5">
                            <ProgressRing
                              value={entry.winProbabilityPct}
                              max={100}
                              size={42}
                              strokeWidth={3.5}
                              color={isP1 ? '#00F0FF' : '#FFB800'}
                              label={`${entry.winProbabilityPct.toFixed(0)}%`}
                            />
                          </div>
                        </div>
                        <div className="relative z-10 p-3 flex flex-col gap-1">
                          <div className="flex items-center justify-between">
                            <span className={`font-telemetry text-[10px] font-bold px-1.5 py-0.5 rounded-[3px] uppercase ${
                              isP1 ? 'bg-[#00F0FF] text-[#05070A]' : 'bg-[#05070A] border border-[#2E3746] text-white'
                            }`}>
                              P{idx + 1} · Forecast
                            </span>
                            <span className={`font-telemetry text-sm font-bold tabular-nums ${isP1 ? 'text-[#00F0FF]' : 'text-white'}`}>
                              <RollingCounter value={entry.winProbabilityPct} decimals={1} suffix="%" />
                            </span>
                          </div>
                          <span className="font-display text-sm font-bold text-white truncate">
                            {prof?.name || entry.driverCode}
                          </span>
                          <span className="font-body text-[11px] text-[#94A3B8] truncate">
                            {prof?.teamName || entry.constructorName}
                          </span>
                        </div>
                      </InteractiveCard>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#0C1017] border border-[#2E3746] rounded-[6px] p-5 flex flex-col gap-4">
                <div className="flex items-center justify-between border-b border-[#2E3746] pb-3">
                  <h2 className="font-display text-lg font-bold text-white">Track &amp; Weather Conditions</h2>
                  <span className="font-telemetry text-[10px] font-bold px-2 py-0.5 rounded-[4px] bg-[#141923] border border-[#00F0FF]/50 text-[#00F0FF] uppercase">
                    {trackWeather ? `LIVE · ${trackWeather.updatedAt}` : predictionData?.status === 'provisional' ? 'SIMULATION' : 'POST-QUALI'}
                  </span>
                </div>
                <div className="flex items-center gap-3 bg-[#141923] border border-[#2E3746] rounded-[4px] p-3">
                  <img src="/images/stitch/hero-spa.png" alt={currentRace.circuitName} className="w-24 h-16 object-cover rounded-[4px] shrink-0" />
                  <div className="min-w-0">
                    <span className="block font-display text-sm font-bold text-white truncate">{currentRace.circuitName}</span>
                    <span className="block font-telemetry text-[10px] text-[#00F0FF] uppercase mt-0.5">
                      Round {currentRace.round} · {currentRace.country}
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 font-telemetry tabular-nums">
                  <div className="bg-[#141923] border border-[#2E3746] rounded-[4px] p-2.5">
                    <span className="block font-label text-[9px] text-[#94A3B8] uppercase">Air Temp</span>
                    <span className="text-sm font-bold text-white">
                      <RollingCounter value={trackWeather?.airTemp} decimals={1} suffix="°C" />
                    </span>
                  </div>
                  <div className="bg-[#141923] border border-[#2E3746] rounded-[4px] p-2.5">
                    <span className="block font-label text-[9px] text-[#94A3B8] uppercase">Track Temp</span>
                    <span className="text-sm font-bold text-white">
                      <RollingCounter value={trackWeather?.trackTemp} decimals={1} suffix="°C" />
                    </span>
                  </div>
                  <div className="bg-[#141923] border border-[#2E3746] rounded-[4px] p-2.5">
                    <span className="block font-label text-[9px] text-[#94A3B8] uppercase">Rain Prob</span>
                    <span className={`text-sm font-bold ${trackWeather && trackWeather.rainProbability > 40 ? 'text-[#FFB800]' : 'text-[#00FF9C]'}`}>
                      <RollingCounter value={trackWeather?.rainProbability} suffix="%" />
                    </span>
                  </div>
                  <div className="bg-[#141923] border border-[#2E3746] rounded-[4px] p-2.5">
                    <span className="block font-label text-[9px] text-[#94A3B8] uppercase">Wind</span>
                    <span className="text-xs font-bold text-white">
                      {trackWeather ? (
                        <><RollingCounter value={trackWeather.windSpeed} suffix=" KM/H" /> {trackWeather.windCompass}</>
                      ) : '—'}
                    </span>
                  </div>
                  <div className="bg-[#141923] border border-[#2E3746] rounded-[4px] p-2.5">
                    <span className="block font-label text-[9px] text-[#94A3B8] uppercase">Conditions</span>
                    <span className="text-xs font-bold text-white truncate block">{trackWeather ? trackWeather.description.toUpperCase() : 'NO FEED'}</span>
                  </div>
                  <div className="bg-[#141923] border border-[#2E3746] rounded-[4px] p-2.5">
                    <span className="block font-label text-[9px] text-[#94A3B8] uppercase">Surface</span>
                    <span className="text-xs font-bold text-[#00FF9C] truncate block">{trackWeather ? trackWeather.trackStatus.split(' ')[0].toUpperCase() : 'DRY/TBD'}</span>
                  </div>
                </div>
              </div>
            </section>
          )}
          {/* Active Simulation Notice Banner */}
          {predictionData?.status === 'provisional' && (
            <div className="stitch-card-machined rounded-xl p-4 mb-4 border-[#00F0FF]/40 bg-[#00F0FF]/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 text-cyan-300 font-mono">
                <span className="text-base">⚡</span>
                <span>
                  <strong className="text-white font-bold uppercase tracking-wider">Provisional Pre-Race Simulation:</strong>{' '}
                  Reflecting 2026 driver transfers, team pace ratings, and track heritage. Official predictions lock post-qualifying.
                </span>
              </div>
              <button
                onClick={() => {
                  setIsSimulationMode(false);
                  fetchPrediction(activeSeason, selectedRound, false, false);
                }}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-mono text-[11px] font-bold uppercase tracking-wider shrink-0"
              >
                Exit Simulation Mode ✕
              </button>
            </div>
          )}

          {/* Official Race Results Accuracy Audit Banner */}
          {isCompletedRace && Object.keys(actualResults).length > 0 && (
            <PredictionHistoryComparison
              predictions={predictionData?.predictions || []}
              actualResults={actualResults}
              actualWinnerCode={actualWinnerCode}
              isCompletedRace={true}
              showComparison={showResultsComparison}
              onToggleCompare={() => setShowResultsComparison(prev => !prev)}
            />
          )}

          {/* Provisional Starting Grid Notice if applicable */}
          {predictionData?.qualifyingStatus?.hasPenaltiesApplied === false && predictionData?.status !== 'provisional' && (
            <ProvisionalDataNotice />
          )}

          {/* Experimental Hybrid Model Notice */}
          {predictionData?.experimentalStatus === 'EXPERIMENTAL_NON_PRODUCTION' && (
            <div className="stitch-card-machined rounded-xl p-4 mb-5 border-amber-500/40 bg-amber-500/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs shadow-md">
              <div className="flex items-center gap-2.5 text-amber-300 font-mono">
                <span className="text-base">🧪</span>
                <span>
                  <strong className="text-white font-bold uppercase tracking-wider">Experimental Hybrid Model (Non-Production):</strong>{' '}
                  Statistical win probability forecast computed via geometric hybrid (80% Empirical Grid Baseline, α=1.0 · 20% LightGBM Classifier).
                  Offline validation &amp; evaluation model only.
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="data-chip px-2 py-0.5 text-[10px] font-mono text-cyan-300 border-cyan-500/30">
                  {predictionData.rankingOrderSemantic || 'Predicted Win Probability Order'}
                </span>
                <span className="data-chip px-2 py-0.5 text-[10px] font-mono text-amber-400 border-amber-500/40 font-bold">
                  {predictionData.hybridFormulaVersion || 'geometric-w0.20-v1'}
                </span>
              </div>
            </div>
          )}

          {/* 2026 Regulation Era Warning if applicable */}
          {predictionData?.regulationEraWarning && (predictionData.season === 2026 || predictionData.regulationEraWarning.isUnknownRegulationEra) && (
            <div className="stitch-card-machined rounded-xl p-4 mb-5 border-cyan-500/40 bg-cyan-500/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs shadow-md">
              <div className="flex items-center gap-2.5 text-cyan-300 font-mono">
                <span className="text-base">⚠️</span>
                <span>
                  <strong className="text-white font-bold uppercase tracking-wider">2026 Regulation Era Disclosure:</strong>{' '}
                  {predictionData.regulationEraWarning.disclaimer}
                </span>
              </div>
              <span className="data-chip px-2.5 py-1 text-[10px] font-mono text-cyan-400 border-cyan-500/40 font-bold shrink-0">
                {predictionData.regulationEraWarning.warningCode}
              </span>
            </div>
          )}

          {/* Predicted Winner Banner */}
          {predictionData?.predictedWinner && (
            <div style={{ '--pk-stagger-idx': 1 } as React.CSSProperties} className="pk-stagger">
              <PredictedWinnerBanner
                winner={predictionData.predictedWinner}
                seasonYear={isViewingHistory ? parseInt(historySeason, 10) : parseInt(activeSeason, 10)}
                circuitName={predictionData.circuitName}
              />
            </div>
          )}

          {/* Full Field Probability Table & Visualizer matched with actual results */}
          {predictionData?.predictions && predictionData.predictions.length > 0 && (
            <div style={{ '--pk-stagger-idx': 2 } as React.CSSProperties} className="pk-stagger">
              <ProbabilityTable
                predictions={predictionData.predictions}
                seasonYear={isViewingHistory ? parseInt(historySeason, 10) : parseInt(activeSeason, 10)}
                actualResults={showResultsComparison && Object.keys(actualResults).length > 0 ? actualResults : undefined}
                circuitHeritage={predictionData.circuitHeritage}
                rankingOrderSemantic={predictionData.rankingOrderSemantic}
                hybridFormulaVersion={predictionData.hybridFormulaVersion}
                experimentalStatus={predictionData.experimentalStatus}
              />
            </div>
          )}

          {predictionData?.topExplanatoryFactors && predictionData.topExplanatoryFactors.length > 0 && (
            <div style={{ '--pk-stagger-idx': 3 } as React.CSSProperties} className="pk-stagger">
              <ExplanationsPanel
                factors={predictionData.topExplanatoryFactors}
                circuitHeritage={predictionData.circuitHeritage}
              />
            </div>
          )}

          {/* Prediction Records & Accuracy Ledger */}
          <div className="mt-8">
            <PredictionHistoryLedger
              onSelectRound={handleSelectHistoricalRound}
              selectedRound={historyRound}
              selectedSeason={isViewingHistory ? historySeason : activeSeason}
              onReturnToActive={handleReturnToUpcoming}
              isViewingHistory={isViewingHistory}
            />
          </div>
        </>
      )}
    </div>
  );
}
