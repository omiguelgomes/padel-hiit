# Padel HIIT

An interval-workout app for padel and tennis players. Build a HIIT workout, run it with a timer and audio cues, and drill your reactions: while the clock runs, the app calls out a random direction at random moments, so you react without looking at the screen. One Expo codebase runs it on the web, iOS, and Android.

[![CI](https://github.com/omiguelgomes/padel-hiit/actions/workflows/ci.yml/badge.svg)](https://github.com/omiguelgomes/padel-hiit/actions/workflows/ci.yml)

Live: https://padel-app-hiit.vercel.app (you need to create an account to use it)

<p align="center">
  <img src="docs/demo.webp" alt="Building a workout, then running the player with the countdown timer and spoken reaction call-outs" width="320">
</p>

## How it works

You build a workout by picking exercises from a library, then set the work time, rest, and number of sets for the whole circuit. Running it hands the definition to a workout engine that flattens it into a plain list of timed steps, repeating the circuit once per set and dropping the rest after the last exercise. The player renders whatever the engine emits: a large countdown, the current exercise, an animation, and an "up next" line. Beeps and spoken cues carry the workout when the phone is across the room.

## Reaction exercises

This is the part built for court work. A reaction exercise trains one shot, such as a volley or a low chiquita. While the work timer runs, a second timer fires at a random interval within a range you set for the workout (say every 2 to 5 seconds). Each time, the app picks left, center, or right, speaks it through the device's text-to-speech, and flashes the ball's position on a small court graphic. You keep moving and play the shot to that side, the same way a coach feeds you at the net.

## History

Every completed run is saved as an immutable snapshot of the workout as it was run, not a link to the workout. Editing or deleting a workout never rewrites your past sessions, and "repeat" rebuilds the run from the snapshot.

## Stack

- Expo (React Native) with React Native Web, so one codebase targets web, iOS, and Android
- Supabase for auth, Postgres with row-level security, and an edge function that caches exercise metadata
- expo-speech for the spoken call-outs, expo-audio for the beeps
- TypeScript throughout
- Jest for the tests (the workout engine and reaction logic are pure functions, tested directly)
- GitHub Actions runs the type check, lint, tests, and web build on every pull request

## Running locally

You need a Supabase project. Copy the example env and fill in the URL and anon key:

```bash
cp .env.example .env.local
```

Install the dependencies and apply the migrations in `supabase/migrations/` with the [Supabase CLI](https://supabase.com/docs/guides/local-development), then start the app:

```bash
npm install
supabase link --project-ref your-project-ref
supabase db push
npm run web
```

The migrations add four padel reaction exercises, which is enough to build a workout. The rest of the library comes from ExerciseDB on RapidAPI. To fill it, set your API key, deploy the edge function, then invoke it once from the Supabase dashboard:

```bash
supabase secrets set RAPIDAPI_KEY=your-key
supabase functions deploy sync-exercises
```

## Checks

None of these need a backend:

```bash
npm run typecheck
npm run lint
npm test
```

## Project layout

- `src/app/`: the screens, routed by file with Expo Router
- `src/lib/`: the workout engine, reaction logic, and all data access
- `src/components/`: shared UI
- `supabase/`: migrations and the `sync-exercises` edge function
- `docs/superpowers/`: the design specs and implementation plans written before each feature
