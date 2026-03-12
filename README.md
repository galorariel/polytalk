# PolyTalk

A TikTok-style mobile app where users scroll through pairs of opposing opinions, pick a side, and see how the world voted. Users can submit their own opposing opinions, creating a community-driven content loop.

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [Expo CLI](https://docs.expo.dev/get-started/installation/) (`npm install -g expo-cli`)
- A [Supabase](https://supabase.com/) account (free tier works)
- A [Google Cloud](https://console.cloud.google.com/) account (for Google Maps)

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Supabase

1. Create a new project at [supabase.com](https://supabase.com/)
2. Go to **SQL Editor** and run the migrations in order:
   - `supabase/migrations/001_initial_schema.sql` — creates `opinions`, `pairs`, and `votes` tables with RLS policies
   - `supabase/migrations/002_add_explanation.sql` — adds `explanation` column to opinions
3. Seed the database by running:
   - `supabase/seed.sql` — 10 initial opinion pairs
   - `supabase/seed_map_test.sql` (optional) — test votes with Israeli locations for the first pair
   - `supabase/seed_map_stress.sql` (optional) — 400 test votes across Israel for all pairs
4. Copy your project URL and anon key from **Settings > API**

### 3. Google Maps

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project (or use an existing one)
3. Go to **APIs & Services > Library** and enable:
   - **Maps SDK for iOS**
   - **Maps SDK for Android**
4. Go to **APIs & Services > Credentials** and create an API key
5. (Recommended) Restrict the key to only the two Maps SDKs

### 4. Environment variables

Create a `.env` file in the project root:

```
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
GOOGLE_MAPS_API_KEY=your-google-maps-api-key
```

### 5. Run the app

The map feature requires Google Maps native SDK, so you need a development build (not Expo Go):

```bash
npx expo prebuild
npx expo run:ios
# or
npx expo run:android
```

For development without the map feature, you can use Expo Go:

```bash
npx expo start
```

## Project Structure

```
app/            Expo Router screens (index, stats, map)
components/     Reusable UI components (OpinionCard, BiasGauge, modals)
lib/            Utilities (supabase client, bias storage, location)
supabase/       SQL migrations and seed files
```
