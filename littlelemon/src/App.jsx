import React, { useState } from "react";
import BookingForm from "./components/BookingForm";
import ConfirmedBooking from "./components/ConfirmedBooking";

function App() {
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  return (
    <div>
      <header>
        <h1>Little Lemon Restaurant</h1>
      </header>

      {!bookingConfirmed ? (
        <BookingForm onConfirm={() => setBookingConfirmed(true)} />
      ) : (
        <ConfirmedBooking />
      )}

      <footer>
        <p>© 2025 Little Lemon</p>
      </footer>
    </div>
  );
}

export default App;
