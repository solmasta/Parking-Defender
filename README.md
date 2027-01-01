# Parking Defender

A phone-friendly web app for truck drivers who get booted, towed, or lose a reserved parking spot.

## What it does

- **I'm parked:** save photos of the signs, truck and receipt, with the time.
- **Find parking:** truck stops, public rest areas and truck lots near you, or by road, state or name. It shows where trucks can park, not whether a spot is open.
- **Help now:** steps to follow for a boot, a tow in progress, a truck that's gone, or a reserved spot that's taken.
- **My records:** check the bill, write dispute letters, and save the letter, timeline and photos as a PDF.
- **State rules:** a map of all 50 states and DC, with complaint offices.

## How to run it

Use the live page: https://solmasta.github.io/Parking-Defender/. `index.html` is the app, `parking.json` is the parking list, and `sw.js` lets it open without signal.

After it has been opened once with signal, the app, the parking list and the PDF all work without signal.

## Where records are kept

Opened as an ordinary web page, the app keeps records in that browser on that device. Clearing the browser's data erases them.

## Parking list

Public rest areas and their spot counts come from the US DOT truck stop parking list (2019, public domain). Truck stops and other lots are © OpenStreetMap contributors, under the Open Database License: https://www.openstreetmap.org/copyright

Phone numbers, addresses and store numbers for the big chains come from All the Places (CC0, https://www.alltheplaces.xyz) and Road Ranger's store page, gathered in December 2026. Places marked as unconfirmed weren't on their chain's list. Exits marked "Near" are matched from OpenStreetMap by distance, so some are one exit off.

A driver's location is used on their phone and isn't sent anywhere by the app.

## State coverage

Letters cite the law in 30 states: Arizona, Arkansas, California, Connecticut, Florida, Georgia, Hawaii, Idaho, Illinois, Indiana, Kentucky, Louisiana, Maine, Maryland, Massachusetts, Michigan, Mississippi, Missouri, Nevada, New York, North Carolina, Ohio, Oregon, South Carolina, Tennessee, Texas, Utah, Virginia, Washington and Wisconsin.

The other 20 states and DC have basic information and a complaint office. Their letters leave the law out.

Much of the basic information comes from a January 2024 Vermont Attorney General report, so some of it may have changed. The Tennessee, Indiana, Connecticut and Washington rules come from summaries, not the official text.

## Not legal advice

This app gives general information. It isn't a lawyer and can't promise a refund. Check the current rules with the state before relying on them.
