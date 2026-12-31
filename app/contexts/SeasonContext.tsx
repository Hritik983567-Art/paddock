'use client';

import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { API_BASE, getJSON } from '../utils/api';
import {
  buildF1Seasons,
  evaluateSeasonRollover,
  mapLocalCalendarToRaces,
  CalendarRaceLike,
} from '../lib/seasonRollover';

interface SeasonContextType {
  selectedSeason: string;
  setSelectedSeason: (season: string) => void;
  activeSeason: string;
  previousSeason: string;
  hasRolledOver: boolean;
  nextCalendarPublished: boolean;
  availableSeasons: string[];
  newCircuits: Array<{ id: string; name: string; country: string }>;
  seasonReady: boolean;
}

const SeasonContext = createContext<SeasonContextType | undefined>(undefined);

export function SeasonProvider({ children }: { children: React.ReactNode }) {
  const baseYear = Math.max(2026, new Date().getFullYear());
  const [selectedSeason, setSelectedSeasonState] = useState<string>(String(baseYear));
  const [activeSeason, setActiveSeason] = useState<string>(String(baseYear));
  const [previousSeason, setPreviousSeason] = useState<string>(String(baseYear - 1));
  const [hasRolledOver, setHasRolledOver] = useState<boolean>(false);
  const [nextCalendarPublished, setNextCalendarPublished] = useState<boolean>(true);
  const [availableSeasons, setAvailableSeasons] = useState<string[]>(() => buildF1Seasons(baseYear));
  const [newCircuits, setNewCircuits] = useState<Array<{ id: string; name: string; country: string }>>([]);
  const [seasonReady, setSeasonReady] = useState<boolean>(false);

  const userManuallySelectedRef = useRef(false);

  const setSelectedSeason = useCallback((season: string) => {
    userManuallySelectedRef.current = true;
    setSelectedSeasonState(season);
  }, []);

  useEffect(() => {
    let active = true;
    async function detectSeasonRollover() {
      const calendarYear = Math.max(2026, new Date().getFullYear());
      try {
        const [curRes, nextRes] = await Promise.all([
          getJSON<{ MRData?: { RaceTable?: { Races?: CalendarRaceLike[] } } }>(
            `${API_BASE}/${calendarYear}.json`
          ).catch(() => null),
          getJSON<{ MRData?: { RaceTable?: { Races?: CalendarRaceLike[] } } }>(
            `${API_BASE}/${calendarYear + 1}.json`
          ).catch(() => null),
        ]);
        if (!active) return;

        let currentYearRaces = curRes?.MRData?.RaceTable?.Races || [];
        let nextYearRaces = nextRes?.MRData?.RaceTable?.Races || [];

        // Fall back to verified local official calendars when Jolpica is empty or offline
        if (currentYearRaces.length === 0) {
          try {
            const localCur = await fetch(`/data/circuits/${calendarYear}/calendar.json`);
            if (localCur.ok) {
              currentYearRaces = mapLocalCalendarToRaces(await localCur.json());
            }
          } catch {
            // ignore
          }
        }
        if (nextYearRaces.length === 0) {
          try {
            const localNext = await fetch(`/data/circuits/${calendarYear + 1}/calendar.json`);
            if (localNext.ok) {
              nextYearRaces = mapLocalCalendarToRaces(await localNext.json());
            }
          } catch {
            // ignore
          }
        }

        const result = evaluateSeasonRollover({
          calendarYear,
          currentYearRaces,
          nextYearRaces,
          nowMs: Date.now(),
        });

        setActiveSeason(result.activeSeason);
        setPreviousSeason(result.previousSeason);
        setHasRolledOver(result.hasRolledOver);
        setNextCalendarPublished(result.nextCalendarPublished);
        setNewCircuits(result.newCircuits);

        const maxYear = Math.max(
          calendarYear,
          Number(result.activeSeason),
          nextYearRaces.length > 0 ? calendarYear + 1 : calendarYear
        );
        setAvailableSeasons(buildF1Seasons(maxYear));

        if (result.hasRolledOver && !userManuallySelectedRef.current) {
          setSelectedSeasonState(result.activeSeason);
        }
      } finally {
        if (active) setSeasonReady(true);
      }
    }

    detectSeasonRollover();
    return () => { active = false; };
  }, []);

  return (
    <SeasonContext.Provider
      value={{
        selectedSeason,
        setSelectedSeason,
        activeSeason,
        previousSeason,
        hasRolledOver,
        nextCalendarPublished,
        availableSeasons,
        newCircuits,
        seasonReady,
      }}
    >
      {children}
    </SeasonContext.Provider>
  );
}

export function useSeason() {
  const context = useContext(SeasonContext);
  if (!context) {
    throw new Error('useSeason must be used within a SeasonProvider');
  }
  return context;
}
