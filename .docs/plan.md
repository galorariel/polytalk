# PolyTalk - Development Plan

## Project Context
- Prototype for a social program (not a production launch)
- Focus on demonstrating the concept with a working app

## Phase 1 - Foundation
**Goal:** Project scaffolding, database setup, basic UI shell

- [ ] Initialize Expo project (SDK 54) with Expo Router
- [ ] Install dependencies (React Native Paper, Supabase JS client)
- [ ] Set up Supabase CLI with migrations and seed
- [ ] Create migration: initial schema (opinions, pairs, votes tables)
- [ ] Create seed data: initial opinion pairs
- [ ] Set up `.env` for Supabase URL and anon key
- [ ] Create basic app layout with vertical scroll placeholder
- [ ] Display seed opinion pairs in the scroll view

## Phase 2 - Core Loop
**Goal:** Functional voting with real data

- [ ] Tap to pick an opinion
- [ ] Record vote in Supabase
- [ ] Reveal percentages after picking (animated)
- [ ] Random pair selection from DB
- [ ] Pre-fetch next pairs for smooth scrolling
- [ ] In-memory dedup of seen pairs during session

## Phase 3 - User-Generated Content
**Goal:** Users can create new opinion pairs

- [ ] "Oppose" button UI under each opinion
- [ ] Modal/screen for writing a new counter-opinion
- [ ] Submit new opinion + create new pair in Supabase
- [ ] New pairs appear in the feed

## Phase 4 - Bias Rating
**Goal:** Local bias tracking and display

- [ ] Track picks in local storage (AsyncStorage/MMKV)
- [ ] Calculate bias score after each pick
- [ ] Profile/stats screen showing bias rating
- [ ] Visual representation of the bias metric

## Phase 5 - Map View
**Goal:** Geographic vote distribution

- [ ] Request location permission
- [ ] Capture city-level location on vote
- [ ] Store geo data with votes in Supabase
- [ ] Map visualization per opinion pair (vote distribution by city)
- [ ] PostGIS queries for geo aggregation
