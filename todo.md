# HackLondon 2026 Project TODO

## Core Features
- [x] Hero section with animated astronaut and countdown timer
- [x] Navigation bar with responsive mobile menu
- [x] About section with event information
- [x] What to Expect section with feature cards
- [x] Venue section with Bush House, KCL and Google Maps integration
- [x] Sponsors section (simplified, no tier details)
- [x] Last Year's Success section
- [x] FAQ section with accordion
- [x] Register CTA section
- [x] Footer with social links

## Visual Effects
- [x] anime.js astronaut keyframe animation
- [x] Particle background effects
- [x] ReactBits-style grid background
- [x] ReactBits-style beam background
- [x] Floating orbs and glow effects
- [x] Countdown timer with flip animation

## Backend Features
- [x] Upgrade to full-stack (web-db-user)
- [x] Database schema with announcements table
- [x] tRPC API for announcements CRUD
- [x] SSE endpoint for real-time updates
- [x] Admin-only procedures for announcement management

## Real-time Notifications
- [x] LiveAnnouncements component with SSE connection
- [x] Toast notifications for new announcements
- [x] Admin announcements management page
- [x] Broadcast functionality on create/update/delete

## Pending
- [x] Add vitest tests for announcement API
- [ ] Connect Register buttons to actual registration form
- [ ] Add more sponsor logos when available

## React Router Upgrade
- [x] Install react-router-dom and remove wouter
- [x] Update App.tsx with React Router configuration
- [x] Update all Link components to use React Router
- [x] Update AdminAnnouncements page navigation
- [x] Test all routes work correctly
