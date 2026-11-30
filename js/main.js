import { fetchEvents } from './api.js';
import { renderEvents, formatClock } from './render.js';

const highwaySelect = document.getElementById('highway');
const typeFilterSelect = document.getElementById('type-filter');
const status = document.getElementById('status');
const eventsList = document.getElementById('events');
const checked = document.getElementById('checked');

let allEvents = [];
let checkedAt = null;

const CACHE_MS = 2 * 60 * 1000;
const cache = new Map();

highwaySelect.addEventListener('change', loadHighway);
typeFilterSelect.addEventListener('change', showEvents);

async function loadHighway() {
    const highway = highwaySelect.value;
    const saved = cache.get(highway);
    if (saved && Date.now() - saved.fetchedAt < CACHE_MS) {
        allEvents = saved.events;
        checkedAt = saved.fetchedAt;
        showEvents();
        return;
    }

    status.textContent = 'Loading...';
    try {
        const events = await fetchEvents(highway);
        const fetchedAt = Date.now();
        cache.set(highway, { events, fetchedAt });
        if (highway !== highwaySelect.value) return;
        allEvents = events;
        checkedAt = fetchedAt;
        showEvents();
    } catch (error) {
        console.error(error);
        allEvents = [];
        checkedAt = null;
        checked.textContent = ''; 
        renderEvents(eventsList, []);
        status.textContent = 'Error loading events.';
    }
}

function showEvents() {
    if (checkedAt === null) return;
    const type = typeFilterSelect.value;
    const shown = type === "" ? allEvents : allEvents.filter(event => event.type === type);
    renderEvents(eventsList, shown);
    const word = shown.length === 1 ? "event" : "events";
    status.textContent = `${shown.length} ${word} found.`;
    checked.textContent = `Last checked at ${formatClock(checkedAt)}`;
}

loadHighway();