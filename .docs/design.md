# PolyTalk - Design Document

## Overview
A TikTok-style mobile app where users scroll through pairs of opposing opinions, pick a side, and see how the world voted. Users can submit their own opposing opinions, creating a community-driven content loop.

## Tech Stack
- **Frontend:** React Native + Expo (SDK 54) + Expo Router
- **UI Library:** React Native Paper
- **Backend:** Supabase (hosted cloud, free tier)
- **Database:** PostgreSQL (via Supabase) with PostGIS for geo queries
- **Local Storage:** AsyncStorage or MMKV for bias tracking

## Core User Loop
1. User opens the app and sees a vertical scrollable feed
2. Each card shows two opposing opinions (A vs B)
3. User taps one to pick it
4. Percentages are revealed showing how everyone voted
5. User scrolls to next pair (pre-fetched for smooth UX)

## Key Features

### Oppose Button
- Under each opinion, an "Oppose" button lets the user write a counter-opinion
- Optionally, the user can also add an explanation for their new opinion
- Submitting creates a new pair: the existing opinion + the new one
- New pairs enter the global feed for all users

### Explanations
- Each opinion can have an optional explanation, submitted by the opinion's creator
- "Explain" button under each opinion reveals the explanation (or "No explanation")
- Explanations are immutable — set once at creation, cannot be added later

### Bias Rating (Local)
- Tracked on-device (no auth)
- Formula: `(times user picked majority / total picks) * 100`
- Displayed on a profile/stats screen
- High % = tends to agree with the crowd
- Low % = independent thinker

### Map View (Phase 5)
- Geographic distribution of votes per pair shown on an interactive map
- Uses `expo-location` with lazy foreground permission request (on first vote)
- Each vote stores lat/lng in Supabase (graceful fallback if permission denied)
- After voting on a pair, a "Map" button navigates to a full-screen map
- Two display modes toggled by the user:
  - **Pins:** clustered markers colored by opinion (purple = A, teal = B) with legend
  - **Heatmap:** gradient overlay showing vote density

## Database Schema

### `opinions`
| Column       | Type            | Description                              |
|-------------|-----------------|------------------------------------------|
| id          | uuid (PK)       | Unique opinion ID                        |
| text        | text            | The opinion text                         |
| explanation | text (nullable) | Optional explanation, set at creation    |
| created_at  | timestamp       | When it was created                      |

### `pairs`
| Column        | Type              | Description           |
|--------------|-------------------|-----------------------|
| id           | uuid (PK)         | Unique pair ID        |
| opinion_a_id | uuid FK opinions  | First opinion         |
| opinion_b_id | uuid FK opinions  | Second opinion        |
| created_at   | timestamp         | When pair was created |

### `votes`
| Column            | Type              | Description                    |
|------------------|-------------------|--------------------------------|
| id               | uuid (PK)         | Unique vote ID                 |
| pair_id          | uuid FK pairs     | Which pair was voted on        |
| picked_opinion_id| uuid FK opinions  | Which opinion was picked       |
| city             | text (nullable)   | City name (Phase 5)           |
| lat              | float (nullable)  | Latitude (Phase 5)            |
| lng              | float (nullable)  | Longitude (Phase 5)           |
| created_at       | timestamp         | When the vote was cast         |

### Client-side Storage
- **Bias tracking:** `{ totalPicks: number, majorityPicks: number }`
- **Session dedup:** in-memory `Set<pair_id>` of seen pairs

## Design Decisions
- **No authentication** — prototype scope, anonymous usage
- **No moderation** — prototype scope
- **No categories** — single mixed feed (future improvement)
- **Opinions are reusable** — one opinion can appear in multiple pairs
- **Dedup via client** — track seen pair IDs in memory during session; with tens of thousands of pairs, random collision is negligible
- **Flat geo data** — city/lat/lng stored directly on votes table, no normalization
- **Expo SDK 54** — iOS compatibility requirement
