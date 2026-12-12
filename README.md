# Highway-check

## This project is meant to help facilitate an easy method of checking the road conditions of the major highways. Intended audience is people that travel across the Coquihalla highway frequently. All that is needed is to go to the website and select the desired highway.

(API used) API: Highway Check uses the DriveBC Open511 API (https://api.open511.gov.bc.ca/events) for live road events on BC highways. No setup needed

(Design note)
The choice to have it displayed in "card" styles was made after considering other options such as a spreadsheet or list of roads, for the simple reason that it displays well on both PC and mobile formats.

(Accessibility)
We tested the redistribution of cards as we lowered the screen size, to make sure it all still fit on screen. One area we know is imperfect is there is little visual contrast between the "Major" and "Minor" road conditions, which leads to less overall clarity and ease of use.

(AI statement) No AI was used at any point in Lenco's work. Aman used co pilot for PR descriptions. Debugging issues along the way where I couldn't figure out myself. Used for minor guidance for ideas of how to solve error 429 from to many requests on the API

(A division of work between partners) Lenco wrote the CSS styling, and discussed the logical layout of the HTML page with Aman to better understand how to display the web page. An attempt to include a live video feed of one of the camera's on the Coquihalla was made, however it was dropped due to Lenco being unable to get it working properly.

Aman: built the DriveBC road events side of the app. the page skeleton, fetching and cleaning the events (api.js), the event cards (render.js), and the logic in main.js (type filter, two-minute cache, "Last checked" time, error state)
