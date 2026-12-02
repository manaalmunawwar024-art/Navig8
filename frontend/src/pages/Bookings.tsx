
import { useState } from "react";

type Booking = {
  id: string;
  resource: string;
  date: string;
  time: string;
  purpose: string;
  status: "Pending" | "Approved" | "Rejected";
};

function Bookings() {
  const [bookings, setBookings] = useState<Booking[]>([
    {
      id: "BK-1001",
      resource: "Computer Laboratory",
      date: "2026-11-08",
      time: "09:00 AM - 11:00 AM",
      purpose: "Practical session",
      status: "Pending",
    },
    {
      id: "BK-1002",
      resource: "Projector",
      date: "2026-11-10",
      time: "01:00 PM - 03:00 PM",
      purpose: "Project presentation",
      status: "Approved",
    },
    {
      id: "BK-1003",
      resource: "Lecture Hall A",
      date: "2026-11-12",
      time: "10:00 AM - 12:00 PM",
      purpose: "Group discussion",
      status: "Rejected",
    },
  ]);

  const [filter, setFilter] = useState("All");
  const [message, setMessage] = useState("");

  const filteredBookings =
    filter === "All"
      ? bookings
      : bookings.filter((booking) => booking.status === filter);

  function cancelBooking(id: string) {
    setBookings((previousBookings) =>
      previousBookings.filter((booking) => booking.id !== id)
    );

    setMessage("Booking cancelled successfully.");
  }

  return (
    <div className="page-content">
      <div className="page-heading">
        <div>
          <h1>My Bookings</h1>
          <p>View and manage your resource booking requests.</p>
        </div>
      </div>

      <div className="booking-summary">
        <div className="summary-card">
          <span>Total Bookings</span>
          <h2>{bookings.length}</h2>
        </div>

        <div className="summary-card">
          <span>Pending</span>
          <h2>
            {bookings.filter((b) => b.status === "Pending").length}
          </h2>
        </div>

        <div className="summary-card">
          <span>Approved</span>
          <h2>
            {bookings.filter((b) => b.status === "Approved").length}
          </h2>
        </div>
      </div>

      <div className="booking-list-card">
        <div className="booking-toolbar">
          <h2>Booking History</h2>

          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            <option value="All">All Bookings</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        {message && (
          <p className="booking-message" role="status">
            {message}
          </p>
        )}

        {filteredBookings.length === 0 ? (
          <p className="empty-bookings">
            No bookings found.
          </p>
        ) : (
          <div className="booking-table-wrapper">
            <table className="booking-table">
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Resource</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Purpose</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredBookings.map((booking) => (
                  <tr key={booking.id}>
                    <td>{booking.id}</td>
                    <td>{booking.resource}</td>
                    <td>{booking.date}</td>
                    <td>{booking.time}</td>
                    <td>{booking.purpose}</td>
                    <td>
                      <span
                        className={`booking-status ${booking.status.toLowerCase()}`}
                      >
                        {booking.status}
                      </span>
                    </td>
                    <td>
                      {booking.status === "Pending" ? (
                        <button
                          className="cancel-booking-btn"
                          onClick={() => cancelBooking(booking.id)}
                        >
                          Cancel
                        </button>
                      ) : (
                        <span className="no-action">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Bookings;
