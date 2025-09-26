import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  eventType: { type: String, required: true },
  date: { type: String, required: true },
  guests: { type: Number, required: true },
  decoration: { type: String, required: true },
});

export default mongoose.model("Booking", bookingSchema);
