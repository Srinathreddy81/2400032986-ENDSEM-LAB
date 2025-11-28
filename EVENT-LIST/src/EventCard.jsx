import React from "react";

const EventCard = React.memo(({ event, onBook }) => {
  console.log("%c EventCard Rendered: " + event.name, "color: orange");

  return (
    <div
      style={{
        background: "#f2f2f2",
        padding: "15px",
        margin: "10px",
        borderRadius: "10px",
        width: "300px",
      }}
    >
      <h3>{event.name}</h3>
      <p>Date: {event.date}</p>

      <button onClick={() => onBook(event.name)}>Book Event</button>
    </div>
  );
});

export default EventCard;