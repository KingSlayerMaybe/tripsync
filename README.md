# TripSync

TripSync is a group trip planner. I built it for my Full Stack Lab project because planning a trip with friends in a group chat always gets messy: nobody knows which places we agreed on, what the plan for each day is, or who paid for what.

Live site: https://kingslayermaybe.github.io/tripsync/

## Features

- Log in with just your name (no password).
- Create a trip with a name, destination, dates and the friends coming along. Delete trips you don't need.
- Switch between friends with the "You are" dropdown, so one person can show how the app works for the whole group.
- Places: anyone can suggest a place. Everyone gets one vote per place (up or down), and clicking again takes the vote back. The list is sorted by score.
- Map: every place with a location shows up as a pin on a map. Click the map to fill in the location of a new place.
- Itinerary: the trip dates are turned into Day 1, Day 2 and so on. Put a place on a day with a time and each day shows its plan in time order.
- Expenses: add who paid and who it is split among. The app shows how much each person paid, what their share is, and whether they owe money or get money back.
- "Load demo trip" button on the My Trips page fills in a full example trip to Goa.

## Screenshots

Home page

![Home page](assets/home.jpg)

Places with voting

![Places](assets/places.jpg)

Map

![Map](assets/map.jpg)

Itinerary

![Itinerary](assets/itinerary.jpg)

Expenses and balances

![Expenses](assets/expenses.jpg)

## How to run it

There is nothing to install.

1. Download or clone this repo.
2. Open `index.html` in Chrome, Edge or Firefox.
3. Enter your name, go to My Trips and click "Load demo trip" to see everything with example data.

You need internet for the map, because the map library and map pictures load from the web. Everything else works offline.

## How it is built

- Plain HTML, CSS and JavaScript. No frameworks and no build tools.
- The data is saved in the browser's localStorage, so each browser has its own trips. Only `js/storage.js` reads or writes localStorage, every other file calls its functions.
- The map uses Leaflet with OpenStreetMap tiles, loaded from a CDN. No API key is needed.
- Money is stored in paise (whole numbers) so totals are always exact. When an amount doesn't split evenly, like Rs 100 among 3 people, the leftover paise go to the first people in the list (Rs 33.34, Rs 33.33, Rs 33.33).

## Files

- `index.html` - home page and login
- `trips.html` - list of trips and the new trip form
- `trip.html` - one trip, with the Places, Itinerary, Map and Expenses tabs
- `css/style.css` - all the styles
- `js/storage.js` - saving and loading from localStorage
- `js/user.js` - login, navbar and the "You are" dropdown
- `js/trips.js` - creating, listing and deleting trips, the demo trip, and starting the trip page
- `js/places.js` - places and voting
- `js/map.js` - the Leaflet map
- `js/itinerary.js` - the day by day plan
- `js/expenses.js` - expenses and balances
- `js/utils.js` - small helpers for ids, dates and money
