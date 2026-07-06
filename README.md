# Breast Is Best (BIB)

A multi-page Node.js/Express web app for **Breast Is Best of Greater Boston**, a fictional non-profit donor milk bank. This was my first full project, built to practice server-side rendering, routing, and handling form submissions with Express.

## Features

- Server-rendered pages (Express + EJS) for Home, About, Donators, Clients, Client Reviews, Map, and FAQ
- Shared header/nav/footer partials so every page has consistent layout
- A client intake form (`POST /clients`) that captures submissions server-side
- An interactive Google Map of service areas using the Google Maps JavaScript API

## Tech Stack

- Node.js, Express
- EJS templating
- body-parser for form handling
- Vanilla CSS

## Getting Started

```bash
npm install
cp .env.example .env   # then add your own Google Maps API key
npm start
```

The app runs at `http://localhost:3000` by default (see the `/map` page for the routes list below).

### Environment variables

| Variable | Description |
| --- | --- |
| `PORT` | Port to run the server on (default `3000`) |
| `GOOGLE_MAPS_API_KEY` | Your own [Google Maps JavaScript API](https://console.cloud.google.com/google/maps-apis) key, used on the `/map` page |

## Routes

| Route | Description |
| --- | --- |
| `GET /` | Homepage / mission statement |
| `GET /about` | Organization story |
| `GET /clients` | Client info + intake form |
| `POST /clients` | Handles intake form submission |
| `GET /donators` | Donor eligibility info |
| `GET /clientReviews` | Testimonials |
| `GET /map` | Map of service areas |
| `GET /faQs` | Frequently asked questions |

## What I'd improve next

- Persist intake submissions to a real database instead of an in-memory array
- Add form validation on both client and server
- Replace the marker-clustering script with a maintained library
