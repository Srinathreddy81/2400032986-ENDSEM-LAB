import React, { useCallback, useState } from "react";
import EventList from "./EventList";

const App = () => {
  const [bookCount, setBookCount] = useState(0);

  console.log("%c App Rendered", "color: blue");

  // (b) Memoized to avoid recreation during renders
  const handleBookEvent = useCallback((eventName) => {
    console.log("Booked:", eventName);
    setBookCount((prev) => prev + 1);
  }, []);

  const events = [
    { id: 1, name: "Music Concert", date: "2025-12-18" },
    { id: 2, name: "Tech Expo", date: "2025-12-20" },
    { id: 3, name: "Comedy Night", date: "2025-12-22" },
  ];

  return (
    <div>
      <h1>Event Booking Portal</h1>
      <h3>Total Bookings: {bookCount}</h3>

      <EventList events={events} onBook={handleBookEvent} />
    </div>
  );
};

export default App;