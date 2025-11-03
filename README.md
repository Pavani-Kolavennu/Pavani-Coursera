# Doctor Appointment Booking System (Demo)

This repository contains a small front-end demo for a Doctor Appointment Booking System. It includes a responsive navbar, signup/login forms with validation, doctor search, instant consultation mock, notifications, a review form, profile editing, and logout functionality.

## Overview

A compact single-file React demo (using CDN React) that demonstrates UI and basic front-end features commonly needed for a healthcare booking app.

## Features

- Responsive navbar layout with logo on the left and navigation links on the right
- Signup form with validation (all fields required, passwords match)
- Login form with validation (email & password required)
- Logout button that clears auth token from localStorage
- FindDoctorSearch component to show doctor name, specialization and availability
- Instant Consultation mock: connect to available doctors
- Notification component for success/error messages
- Review form (rating 1-5 + text) with disabled submit until both provided
- Profile page to edit username

## Technologies used

- Plain HTML/CSS
- React (via CDN for quick demo)
- No build tools required for this demo (development-only approach)

## Setup & Run

1. Open the project folder.
2. Open `index.html` in your browser (double-click or use "Open with" in your editor).

No installation is necessary for this quick demo. For a production React app, scaffold with Create React App or Vite and move components into modules.

## Production build (notes)

This demo uses React via CDN for simplicity. To create a production build in a normal React project:

1. Scaffold using `create-react-app` or `vite`.
2. Implement components in `src/` files.
3. Run `npm run build`.
4. The production-ready files will be in the `build/` (CRA) or `dist/` (Vite) folder.

## Contributors

- You (project owner) — initial demo and designs

---

If you'd like, I can:

- Convert this demo into a full Create React App or Vite project with proper components,
- Add tests (Jest + React Testing Library),
- Or wire the front-end to a mock API.

Tell me which direction you prefer next.