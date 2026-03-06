# PolyTalk - Development Plan

## Project Context
- Prototype for a social program (not a production launch)
- Focus on demonstrating the concept with a working app

## Phase 1 - Foundation
**Goal:** Project scaffolding, database setup, basic UI shell

- [x] Initialize Expo project (SDK 54) with Expo Router
- [x] Install dependencies (React Native Paper, Supabase JS client)
- [x] Create migration: initial schema (opinions, pairs, votes tables) with RLS policies
- [x] Create seed data: 10 initial opinion pairs
- [x] Set up `.env` for Supabase URL and anon key
- [x] Create basic app layout with vertical scroll (dark theme)
- [x] Display seed opinion pairs in the scroll view

Note: Supabase CLI was not set up — migrations were run manually via SQL Editor.

## Phase 2 - Core Loop [COMPLETE]
**Goal:** Functional voting with real data

- [x] Tap to pick an opinion
- [x] Record vote in Supabase
- [x] Reveal percentages after picking
- [x] Random pair selection from DB (shuffle on client)
- [x] Pre-fetch next pairs for smooth scrolling (onEndReached with batch loading)
- [x] In-memory dedup of seen pairs during session

## Phase 3 - User-Generated Content [COMPLETE]
**Goal:** Users can create new opinion pairs

- [x] "Oppose" button UI under each opinion
- [x] Modal for writing a new counter-opinion (with quoted original, 200 char limit)
- [x] Submit new opinion + create new pair in Supabase
- [x] New pairs appear in the feed (via random fetch on next scroll)

## Phase 3.5 - Explanations [COMPLETE]
**Goal:** Optional explanations for opinions

- [x] Migration: add `explanation` column to `opinions` table (`002_add_explanation.sql`)
- [x] Update seed data with explanations for some opinions (mix of with/without)
- [x] "Explain" button UI under each opinion (next to Oppose)
- [x] ExplainModal showing the explanation or "No explanation"
- [x] Optional explanation input in OpposeModal (300 char limit)
- [x] Fetch query updated to include explanation field

## Phase 4 - Bias Rating [COMPLETE]
**Goal:** Local bias tracking and display

- [x] Install dependencies (react-native-svg, @react-native-async-storage/async-storage)
- [x] `lib/biasStorage.js` — AsyncStorage-backed `{ totalPicks, majorityPicks }` with `getBiasStats()` / `recordPick()`
- [x] `components/BiasGauge.js` — SVG semicircular gauge with purple-to-red gradient and needle
- [x] `app/stats.js` — Stats screen with gauge, score, label, vote summary, empty state
- [x] Wire `recordPick` into `OpinionCard.handlePick` (ties count as majority)
- [x] Chart-arc icon button on feed screen navigates to `/stats`

## Phase 5 - Map View [COMPLETE]
**Goal:** Geographic vote distribution per opinion pair

- [x] Install `react-native-maps` and `expo-location`
- [x] `lat`/`lng` columns already present on `votes` table (from initial schema)
- [x] `lib/location.js` — lazy permission request on first vote, caches permission result
- [x] `app.json` — added iOS/Android location permission strings and expo-location plugin
- [x] Capture lat/lng on each vote and store in Supabase (in OpinionCard.handlePick)
- [x] "Map" button on OpinionCard (visible after voting) navigates to `/map` with pairId
- [x] `app/map.js` — Map screen with two modes:
  - Pins mode: colored markers (purple = Opinion A, teal = Opinion B) with clustering
  - Heatmap mode: gradient heatmap overlay
  - Toggle button to switch between modes
  - Legend for pin colors
- [x] Empty state when no geo data exists for a pair

## Phase 6 - UI Polish
**Goal:** Animations and visual refinements

- [ ] Animate percentage reveal (progress bar + count up)
- [ ] General card styling and transitions
- [ ] Scroll transition effects
- [ ] Loading states and empty states polish
