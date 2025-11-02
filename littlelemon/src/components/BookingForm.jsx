import React, { useState } from "react";

function BookingForm({ onConfirm }) {
  const [formData, setFormData] = useState({
    name: "",
    date: "",
    time: "",
    guests: 1,
    contact: ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.date) newErrors.date = "Date is required";
    if (!formData.time) newErrors.time = "Time is required";
    if (formData.guests < 1) newErrors.guests = "At least 1 guest required";
    if (!formData.contact) newErrors.contact = "Contact info is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) onConfirm();
  };

  return (
    <form onSubmit={handleSubmit} aria-label="Table reservation form">
      <h2>Reserve a Table</h2>

      <label htmlFor="name">Full Name:</label>
      <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} />
      {errors.name && <p className="error">{errors.name}</p>}

      <label htmlFor="date">Date:</label>
      <input type="date" id="date" name="date" value={formData.date} onChange={handleChange} />
      {errors.date && <p className="error">{errors.date}</p>}

      <label htmlFor="time">Time:</label>
      <input type="time" id="time" name="time" value={formData.time} onChange={handleChange} />
      {errors.time && <p className="error">{errors.time}</p>}

      <label htmlFor="guests">Number of Guests:</label>
      <input type="number" id="guests" name="guests" value={formData.guests} onChange={handleChange} min="1" />
      {errors.guests && <p className="error">{errors.guests}</p>}

      <label htmlFor="contact">Contact Info:</label>
      <input type="text" id="contact" name="contact" value={formData.contact} onChange={handleChange} />
      {errors.contact && <p className="error">{errors.contact}</p>}

      <button type="submit">Book Table</button>
    </form>
  );
}

export default BookingForm;
