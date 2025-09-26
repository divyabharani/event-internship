import { useEffect, useState } from "react";
import axios from "axios";
import "./Admin.css"; // ✅ Import CSS file

function Admin() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/bookings");
        setBookings(res.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError("❌ Failed to load bookings.");
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  const handleEdit = (id) => {
    alert(`✏️ Edit booking with ID: ${id}`);
    // Here you can open a modal or navigate to an edit page
  };

  const handleDelete = async (id) => {
    if (window.confirm("⚠️ Are you sure you want to delete this booking?")) {
      try {
        await axios.delete(`http://localhost:5000/api/bookings/${id}`);
        setBookings(bookings.filter((b) => b._id !== id));
        alert("✅ Booking deleted successfully!");
      } catch (err) {
        console.error(err);
        alert("❌ Failed to delete booking.");
      }
    }
  };

  return (
    <div className="admin-container">
      <h1>Admin Dashboard</h1>
      <p>Manage and view all event bookings.</p>

      {loading && <p className="loading">Loading bookings...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && bookings.length === 0 && (
        <p className="no-bookings">No bookings found.</p>
      )}

      {!loading && bookings.length > 0 && (
        <table className="bookings-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Event</th>
              <th>Date</th>
              <th>Guests</th>
              <th>Decoration</th>
              <th>Actions</th> {/* ✅ New column */}
            </tr>
          </thead>
          <tbody>
            {bookings.map((b, index) => (
              <tr key={index}>
                <td>{b.name}</td>
                <td>{b.email}</td>
                <td>{b.phone}</td>
                <td>{b.eventType}</td>
                <td>{b.date}</td>
                <td>{b.guests}</td>
                <td>{b.decoration}</td>
                <td>
                  <button
                    className="btn-edit"
                    onClick={() => handleEdit(b._id)}
                  >
                    ✏️ Edit
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(b._id)}
                  >
                    🗑️ Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Admin;
