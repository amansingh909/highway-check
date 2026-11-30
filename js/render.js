function toWords(text) {
    const words = text.replace(/_/g, " ").toLowerCase();
    return words[0].toUpperCase() + words.slice(1);
}

function formatTime(iso) {
    return new Date(iso).toLocaleString("en-CA", {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: "America/Vancouver",
    });
}

export function formatClock(ms) {
    return new Date(ms).toLocaleTimeString("en-CA", {
        timeStyle: "short",
        timeZone: "America/Vancouver",
    });
}

function makeElement(tag, className, text) {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    return element;
}

export function createEventItem(event) {
    const updated = makeElement("time", "event-updated", `Updated ${formatTime(event.updated)}`);
    updated.dateTime = event.updated;

    const meta = makeElement("p", "event-meta", "");
    meta.append(
        makeElement("span", "event-severity", toWords(event.severity)),
        makeElement("span", "event-state", event.state ? toWords(event.state) : "Lane status unknown"),
        updated,
    );

    const item = makeElement("li", "event", "");
    item.append(
        makeElement("h3", "event-type", toWords(event.type)),
        makeElement("p", "event-description", event.description),
        meta,
    );
    return item;
}

export function renderEvents(list, events) {
    list.replaceChildren(...events.map(createEventItem));
}