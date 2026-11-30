import { fetchEvents } from './api.js';
import { renderEvents } from './render.js';

const highwaySelect = document.getElementById('highway');
const typeFilterSelect = document.getElementById('type-filter');
const status = document.getElementById('status');
const eventsList = document.getElementById('events');

highwaySelect.addEventListener('change', updateEvents);
typeFilterSelect.addEventListener('change', updateEvents);

async function updateEvents() {
    const highway = highwaySelect.value;
    const type = typeFilterSelect.value;
    status.textContent = 'Loading...';
    try {
        const events = await fetchEvents(highway, type);
        renderEvents(eventsList, events);
        status.textContent = `${events.length} events found.`;
    } catch (error) {
        console.error(error);
        status.textContent = 'Error loading events.';
    }
}
updateEvents();