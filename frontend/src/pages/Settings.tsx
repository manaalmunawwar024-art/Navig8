
import { useState, type FormEvent } from "react";

function Settings() {
  const [name, setName] = useState("Manaal Munawwar");
  const [email, setEmail] = useState("manaal@example.com");
  const [university, setUniversity] = useState("University of Sri Jayewardenepura");
  const [faculty, setFaculty] = useState("Faculty of Computing");
  const [department, setDepartment] = useState("Computer Science");

  const [emailNotifications, setEmailNotifications] = useState(true);
  const [bookingNotifications, setBookingNotifications] = useState(true);
  const [maintenanceNotifications, setMaintenanceNotifications] = useState(false);

  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Your settings have been saved successfully.");
  }

  return (
    <div className="page-content">
      <div className="page-heading">
        <div>
          <h1>Settings</h1>
          <p>Manage your account information and preferences.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="content-card">
          <h2>Profile Information</h2>
          <p>View and update your account details.</p>

          <div className="settings-form-grid">
            <div className="form-group">
              <label htmlFor="settings-name">Full Name</label>
              <input
                id="settings-name"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="settings-email">Email Address</label>
              <input
                id="settings-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="settings-university">University</label>
              <input
                id="settings-university"
                type="text"
                value={university}
                onChange={(event) => setUniversity(event.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="settings-faculty">Faculty</label>
              <input
                id="settings-faculty"
                type="text"
                value={faculty}
                onChange={(event) => setFaculty(event.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="settings-department">Department</label>
              <input
                id="settings-department"
                type="text"
                value={department}
                onChange={(event) => setDepartment(event.target.value)}
                required
              />
            </div>
          </div>
        </div>

        <div className="content-card">
          <h2>Notification Preferences</h2>
          <p>Choose which notifications you want to receive.</p>

          <div className="settings-option">
            <div>
              <strong>Email Notifications</strong>
              <p>Receive platform updates through email.</p>
            </div>

            <input
              type="checkbox"
              checked={emailNotifications}
              onChange={(event) =>
                setEmailNotifications(event.target.checked)
              }
            />
          </div>

          <div className="settings-option">
            <div>
              <strong>Booking Notifications</strong>
              <p>Receive updates about booking requests and approvals.</p>
            </div>

            <input
              type="checkbox"
              checked={bookingNotifications}
              onChange={(event) =>
                setBookingNotifications(event.target.checked)
              }
            />
          </div>

          <div className="settings-option">
            <div>
              <strong>Maintenance Notifications</strong>
              <p>Receive updates about maintenance activities.</p>
            </div>

            <input
              type="checkbox"
              checked={maintenanceNotifications}
              onChange={(event) =>
                setMaintenanceNotifications(event.target.checked)
              }
            />
          </div>
        </div>

        <button type="submit" className="primary-button">
          Save Changes
        </button>

        {message && (
          <p className="success-message" role="status">
            {message}
          </p>
        )}
      </form>
    </div>
  );
}

export default Settings;
