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

## Phase 4 - Bias Rating
**Goal:** Local bias tracking and display

- [ ] Track picks in local storage (AsyncStorage/MMKV)
- [ ] Calculate bias score after each pick
- [ ] Profile/stats screen showing bias rating
- [ ] Visual representation of the bias metric

## Phase 5 - UI Polish
**Goal:** Animations and visual refinements

- [ ] Animate percentage reveal (progress bar + count up)
- [ ] General card styling and transitions
- [ ] Scroll transition effects
- [ ] Loading states and empty states polish

## Phase 6 - Map View
**Goal:** Geographic vote distribution

- [ ] Request location permission
- [ ] Capture city-level location on vote
- [ ] Store geo data with votes in Supabase
- [ ] Map visualization per opinion pair (vote distribution by city)
- [ ] PostGIS queries for geo aggregation
