# Rosetta Demo Project

This is a low-fidelity Next.js skeleton designed for the Rosetta CLI demo video.

## Purpose
This project contains deliberate performance bottlenecks in:
1. `src/components/Dashboard.tsx`: Unnecessary re-renders of a large list.
2. `src/components/Profile.tsx`: Inefficient `useEffect` usage.

## Usage in Demo
1. Run `rosetta init`.
2. Run `rosetta scaffold skill "NextJS Performance Auditor"`.
3. Use Cursor/Windsurf to audit the components.
