-- ==============================================================================
-- PADDOCK LIVE RACE INTELLIGENCE DATABASE SCHEMA
-- Migration: 20261115_001_live_race_intelligence.sql
-- ==============================================================================

-- 1. LIVE SESSIONS
CREATE TABLE IF NOT EXISTS public.live_sessions (
    session_key BIGINT PRIMARY KEY,
    session_name VARCHAR(120) NOT NULL,
    session_type VARCHAR(50) NOT NULL DEFAULT 'Race',
    circuit_key BIGINT,
    circuit_short_name VARCHAR(100),
    country_name VARCHAR(100),
    date_start TIMESTAMPTZ,
    date_end TIMESTAMPTZ,
    gmt_offset VARCHAR(20),
    is_active BOOLEAN NOT NULL DEFAULT true,
    flag_status VARCHAR(40) NOT NULL DEFAULT 'GREEN',
    total_laps INT DEFAULT 70,
    current_lap INT DEFAULT 0,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. LIVE DRIVERS (Per active session)
CREATE TABLE IF NOT EXISTS public.live_drivers (
    session_key BIGINT NOT NULL,
    driver_number INT NOT NULL,
    broadcast_name VARCHAR(100),
    full_name VARCHAR(150),
    name_acronym VARCHAR(10),
    team_name VARCHAR(100),
    team_colour VARCHAR(20),
    headshot_url TEXT,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (session_key, driver_number)
);

-- 3. LIVE POSITIONS
CREATE TABLE IF NOT EXISTS public.live_positions (
    session_key BIGINT NOT NULL,
    driver_number INT NOT NULL,
    position INT NOT NULL,
    date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (session_key, driver_number)
);

-- 4. LIVE INTERVALS
CREATE TABLE IF NOT EXISTS public.live_intervals (
    session_key BIGINT NOT NULL,
    driver_number INT NOT NULL,
    gap_to_leader NUMERIC(8, 3),
    interval_to_ahead NUMERIC(8, 3),
    date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (session_key, driver_number)
);

-- 5. LIVE LAPS
CREATE TABLE IF NOT EXISTS public.live_laps (
    session_key BIGINT NOT NULL,
    driver_number INT NOT NULL,
    lap_number INT NOT NULL,
    lap_duration NUMERIC(8, 3),
    duration_sector_1 NUMERIC(8, 3),
    duration_sector_2 NUMERIC(8, 3),
    duration_sector_3 NUMERIC(8, 3),
    is_pit_out_lap BOOLEAN DEFAULT false,
    st_speed NUMERIC(6, 1),
    is_personal_fastest BOOLEAN DEFAULT false,
    is_session_fastest BOOLEAN DEFAULT false,
    date_start TIMESTAMPTZ,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (session_key, driver_number, lap_number)
);

-- 6. LIVE STINTS
CREATE TABLE IF NOT EXISTS public.live_stints (
    session_key BIGINT NOT NULL,
    driver_number INT NOT NULL,
    stint_number INT NOT NULL,
    compound VARCHAR(20) NOT NULL,
    tyre_age_at_start INT DEFAULT 0,
    lap_start INT NOT NULL DEFAULT 1,
    lap_end INT,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (session_key, driver_number, stint_number)
);

-- 7. LIVE PIT STOPS
CREATE TABLE IF NOT EXISTS public.live_pit_stops (
    id BIGSERIAL PRIMARY KEY,
    session_key BIGINT NOT NULL,
    driver_number INT NOT NULL,
    lap_number INT NOT NULL,
    pit_duration NUMERIC(8, 3),
    compound_fitted VARCHAR(20),
    date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_live_pit_stops UNIQUE (session_key, driver_number, lap_number)
);

-- 8. LIVE TELEMETRY (Latest snapshot per driver to avoid unbounded relational bloat)
CREATE TABLE IF NOT EXISTS public.live_telemetry (
    session_key BIGINT NOT NULL,
    driver_number INT NOT NULL,
    speed NUMERIC(6, 1) NOT NULL,
    throttle INT NOT NULL,
    brake INT NOT NULL,
    gear INT NOT NULL,
    rpm INT NOT NULL,
    drs INT NOT NULL DEFAULT 0,
    date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (session_key, driver_number)
);

-- 9. LIVE RACE CONTROL MESSAGES
CREATE TABLE IF NOT EXISTS public.live_race_control (
    id BIGSERIAL PRIMARY KEY,
    session_key BIGINT NOT NULL,
    category VARCHAR(50),
    flag VARCHAR(50),
    message TEXT NOT NULL,
    scope VARCHAR(50),
    sector INT,
    lap_number INT,
    date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 10. LIVE WEATHER
CREATE TABLE IF NOT EXISTS public.live_weather (
    session_key BIGINT PRIMARY KEY,
    air_temperature NUMERIC(5, 1),
    track_temperature NUMERIC(5, 1),
    humidity NUMERIC(5, 1),
    pressure NUMERIC(6, 1),
    rainfall INT DEFAULT 0,
    wind_direction INT,
    wind_speed NUMERIC(5, 1),
    date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ==============================================================================
-- INDEXES FOR LOW-LATENCY TELEMETRY QUERIES
-- ==============================================================================
CREATE INDEX IF NOT EXISTS idx_live_drivers_session ON public.live_drivers (session_key);
CREATE INDEX IF NOT EXISTS idx_live_positions_session_pos ON public.live_positions (session_key, position);
CREATE INDEX IF NOT EXISTS idx_live_intervals_session ON public.live_intervals (session_key);
CREATE INDEX IF NOT EXISTS idx_live_laps_session_driver ON public.live_laps (session_key, driver_number, lap_number DESC);
CREATE INDEX IF NOT EXISTS idx_live_stints_session ON public.live_stints (session_key, driver_number);
CREATE INDEX IF NOT EXISTS idx_live_pit_stops_session ON public.live_pit_stops (session_key, date DESC);
CREATE INDEX IF NOT EXISTS idx_live_telemetry_session ON public.live_telemetry (session_key);
CREATE INDEX IF NOT EXISTS idx_live_race_control_session_date ON public.live_race_control (session_key, date DESC);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) & PUBLIC READ ACCESS
-- ==============================================================================
ALTER TABLE public.live_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.live_drivers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.live_positions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.live_intervals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.live_laps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.live_stints ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.live_pit_stops ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.live_telemetry ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.live_race_control ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.live_weather ENABLE ROW LEVEL SECURITY;

-- Read policies for public frontend clients
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Public select on live_sessions') THEN
        CREATE POLICY "Public select on live_sessions" ON public.live_sessions FOR SELECT TO anon, authenticated USING (true);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Public select on live_drivers') THEN
        CREATE POLICY "Public select on live_drivers" ON public.live_drivers FOR SELECT TO anon, authenticated USING (true);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Public select on live_positions') THEN
        CREATE POLICY "Public select on live_positions" ON public.live_positions FOR SELECT TO anon, authenticated USING (true);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Public select on live_intervals') THEN
        CREATE POLICY "Public select on live_intervals" ON public.live_intervals FOR SELECT TO anon, authenticated USING (true);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Public select on live_laps') THEN
        CREATE POLICY "Public select on live_laps" ON public.live_laps FOR SELECT TO anon, authenticated USING (true);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Public select on live_stints') THEN
        CREATE POLICY "Public select on live_stints" ON public.live_stints FOR SELECT TO anon, authenticated USING (true);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Public select on live_pit_stops') THEN
        CREATE POLICY "Public select on live_pit_stops" ON public.live_pit_stops FOR SELECT TO anon, authenticated USING (true);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Public select on live_telemetry') THEN
        CREATE POLICY "Public select on live_telemetry" ON public.live_telemetry FOR SELECT TO anon, authenticated USING (true);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Public select on live_race_control') THEN
        CREATE POLICY "Public select on live_race_control" ON public.live_race_control FOR SELECT TO anon, authenticated USING (true);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Public select on live_weather') THEN
        CREATE POLICY "Public select on live_weather" ON public.live_weather FOR SELECT TO anon, authenticated USING (true);
    END IF;
END $$;

-- Service Role policies for Persistent Worker Write Access
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Service role all on live_sessions') THEN
        CREATE POLICY "Service role all on live_sessions" ON public.live_sessions FOR ALL TO service_role USING (true);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Service role all on live_drivers') THEN
        CREATE POLICY "Service role all on live_drivers" ON public.live_drivers FOR ALL TO service_role USING (true);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Service role all on live_positions') THEN
        CREATE POLICY "Service role all on live_positions" ON public.live_positions FOR ALL TO service_role USING (true);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Service role all on live_intervals') THEN
        CREATE POLICY "Service role all on live_intervals" ON public.live_intervals FOR ALL TO service_role USING (true);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Service role all on live_laps') THEN
        CREATE POLICY "Service role all on live_laps" ON public.live_laps FOR ALL TO service_role USING (true);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Service role all on live_stints') THEN
        CREATE POLICY "Service role all on live_stints" ON public.live_stints FOR ALL TO service_role USING (true);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Service role all on live_pit_stops') THEN
        CREATE POLICY "Service role all on live_pit_stops" ON public.live_pit_stops FOR ALL TO service_role USING (true);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Service role all on live_telemetry') THEN
        CREATE POLICY "Service role all on live_telemetry" ON public.live_telemetry FOR ALL TO service_role USING (true);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Service role all on live_race_control') THEN
        CREATE POLICY "Service role all on live_race_control" ON public.live_race_control FOR ALL TO service_role USING (true);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Service role all on live_weather') THEN
        CREATE POLICY "Service role all on live_weather" ON public.live_weather FOR ALL TO service_role USING (true);
    END IF;
END $$;

-- Enable Supabase Realtime publication for low-latency live pushes
DO $$
BEGIN
    ALTER PUBLICATION supabase_realtime ADD TABLE 
        public.live_sessions, 
        public.live_positions, 
        public.live_intervals, 
        public.live_laps, 
        public.live_stints, 
        public.live_pit_stops, 
        public.live_telemetry, 
        public.live_race_control, 
        public.live_weather;
EXCEPTION WHEN OTHERS THEN
    -- If already added or publication requires specific permissions, ignore duplicate error
    NULL;
END $$;
