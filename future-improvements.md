# Future Improvements

## Authentication
- User accounts (email/social login)
- Prevent duplicate voting per user
- Sync bias rating across devices

## Content & Discovery
- Categories/topics (politics, food, lifestyle, etc.)
- Trending opinion pairs
- Search/filter by topic

## Moderation
- Profanity filter
- User reporting system
- Manual review queue

## Social Features
- Share opinion pairs externally
- Comments/discussion per opinion pair
- Follow topics or users

## XP & Engagement System
**Goal:** Dopamine-driven retention loop — completely separated from the Bias Rating (awareness layer)

### Core XP Earning
- Flat +10 XP per vote (no conditions on what you pick)
- Voting spree milestones within a session:
  - 3 votes → "On fire!" +5 bonus
  - 5 votes → "Unstoppable!" +15 bonus
  - 10 votes → "Voting frenzy!" +30 bonus
- Daily streak multiplier (Day 1 = 1x, Day 2 = 1.2x, Day 3 = 1.5x, Day 7+ = 2x, resets on miss)
- Bonus actions (stack on top): read explanation +10, view map +25, submit Oppose +50

### Feed UI — XP Display
- **Top bar (persistent):** Streak flame + count, total XP, and stats icon — always visible above the feed
- **Floating +XP animation:** After each vote, a "+10" (or more with bonuses) floats up from the selected opinion card and fades out
- When spree milestones hit, a brief toast appears (e.g., "On fire! +5")

### Chest Cards
- Rare loot cards (~1 in 15-20 cards) that appear in the scroll feed instead of an opinion pair
- **Full-screen card** replacing a pair slot — shows a chest graphic and "Tap to Open!" prompt
- Styled distinctly from opinion cards (special border/glow, themed to the app's purple/teal palette)
- **Opening:** Tapping triggers a **modal popup** over a dimmed feed:
  - Shows what was found (e.g., "You found a DOUBLE XP!" or "+150 XP")
  - For point drops: XP counter animates up
  - For powerups: timer starts immediately, banner appears
  - Tap anywhere to dismiss the modal and return to the feed; the chest card is replaced by the next opinion pair
- **Loot table:**
  - ~60% chance: point drop (50-200 XP)
  - ~15% chance: Double Points powerup
  - ~15% chance: Frenzy Mode powerup
  - ~10% chance: Lucky Charm powerup

### Powerups (All Time-Based)
1. **Double Points (Gold)** — 2x all XP earned for 20 minutes
2. **Frenzy Mode (Purple)** — Spree milestones require half the votes for 10 minutes (3→2, 5→3, 10→5)
3. **Lucky Charm (Teal)** — For 20 minutes: chest drop rate doubles (~1 in 8 instead of ~1 in 16), and each vote has a small random chance (~10%) to award a jackpot bonus (50-100 XP on top of the base). Creates a cascading loop — more chests mean more chances at powerups, and the jackpot chance makes every single vote feel like a potential surprise.

### Active Powerup Indicator
- **Colored banner at the top of the screen** (above the XP bar) showing the powerup name and countdown timer
- Banner color matches the powerup: gold, purple, or teal
- Timer counts down in real time (MM:SS)
- When multiple powerups are active, banners stack (max 3)
- Banner disappears with a fade when the timer expires

### Powerup Lifecycle
- Powerups activate **automatically** the moment the chest is opened — there is no button, no inventory, no "save for later"
- Powerups are **session-only**: they live in memory (React state), not in persistent storage
- If the user exits/closes the app, any active powerup is lost — it does not resume on next launch
- This makes powerups feel urgent and drives continuous engagement during the session

### Stats Screen — XP Section
- XP total displayed prominently on the stats screen alongside the existing bias gauge
- Streak count and current multiplier shown
- Voting spree history (highest streak)

### Storage
- XP, streak, spree count, and active powerups (type + expiry timestamp) stored locally in AsyncStorage
- Same pattern as existing bias stats (`lib/biasStorage.js`)

### Design Principle
The XP system never looks at *what* the user voted — only *that* they voted and how deeply they engaged. The Bias Rating remains the awareness tool. Keeping these two systems separated ensures users can't game their bias score for points, preserving the app's mission of fighting opinion bias.

## UI Polish
**Goal:** Animations and visual refinements

- Animate percentage reveal (progress bar + count up)
- General card styling and transitions
- Scroll transition effects
- Loading states and empty states polish