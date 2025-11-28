import React from "react";
import EventCard from "./EventCard";

const EventList = React.memo(({ events, onBook }) => {
  console.log("%c EventList Rendered", "color: green");

  return (
    <div>
      {events.map((ev) => (
        <EventCard key={ev.id} event={ev} onBook={onBook} />
      ))}
    </div>
  );
});

export default EventList;