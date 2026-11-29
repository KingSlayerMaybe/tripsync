# TripSync

A group trip planner I made for my Full Stack Lab project.

Whenever my friends and I plan a trip it happens in a group chat and it gets messy. Someone suggests a place, it gets lost in 200 messages, nobody knows what we're doing on which day, and at the end no one remembers who paid for what. So I tried to put all of that in one website.

Live site: https://kingslayermaybe.github.io/tripsync/

## What it does

- You just enter your name to log in, no password
- Make a trip with the destination, dates and your friends' names
- Everyone can suggest places and vote them up or down. One vote per person, and if you click the same arrow again your vote is removed. Most voted places go on top.
- The places show up on a map. You can also click on the map to pick the location when adding a place.
- Itinerary tab makes Day 1, Day 2... from the trip dates and you can put places on a day with a time
- Expenses - add who paid and who to split it with, and it shows how much each person owes or gets back
- There's a "You are" dropdown so you can switch between friends (useful for showing how voting works with multiple people)
- "Load demo trip" button on the My Trips page if you just want to see everything with some data already filled in

## Screenshots

![Home page](assets/home.jpg)

![Places and voting](assets/places.jpg)

![Map](assets/map.jpg)

![Itinerary](assets/itinerary.jpg)

![Expenses](assets/expenses.jpg)

## How to run

Nothing to install. Just download the repo and open `index.html` in a browser. Or use the live link above.

The map needs internet since Leaflet and the map tiles load online, the rest works offline.

## Tech used

HTML, CSS and plain JavaScript, no frameworks. Data is saved in localStorage so it stays in your browser (only `storage.js` touches localStorage, the other files call its functions). For the map I used Leaflet with OpenStreetMap, which doesn't need an API key.

Money is saved in paise instead of rupees because adding decimals in JavaScript gives weird results like 0.1 + 0.2 = 0.30000000000000004. When an amount doesn't divide evenly, like Rs 100 between 3 people, the extra paisa goes to the first person so it comes out as 33.34 + 33.33 + 33.33.

## Files

- `index.html` - home page and login
- `trips.html` - list of trips and the form to make one
- `trip.html` - a single trip with the 4 tabs
- `css/style.css`
- `js/` - one file for each part (storage, user, trips, places, map, itinerary, expenses, utils)
