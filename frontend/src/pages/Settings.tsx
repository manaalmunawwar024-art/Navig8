
import { useState, type FormEvent } from "react";

function Settings() {
  const [name, setName] = useState("Manaal Munawwar");
  const [email, setEmail] = useState("manaal@example.com");
  const [university, setUniversity] = useState(
    "University of Sri Jayewardenepura"
  );
  const [faculty, setFaculty] = useState("Faculty of Computing");
  const [department, setDepartment] = useState("Computer Science");

  const [emailNotifications, setEmailNotifications] = useState(true);
  const [bookingNotifications, setBookingNotifications] = useState(true);
  const [maintenanceNotifications, setMaintenanceNotifications] =
    useState(false);

  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Your settings have been saved successfully.");
  }

  return (
    <div className="page-content settings-page">
      <style>{`
        .settings-page {
          max-width: 1100px;
          margin: 0 auto;
          padding-bottom: 40px;
        }

        .settings-page .page-heading {
          margin-bottom: 28px;
        }

        .settings-page .settings-card {
          background: #ffffff;
          border: 1px solid #e8e3ee;
          border-radius: 16px;
          padding: 30px;
          margin-bottom: 24px;
          box-shadow: 0 4px 18px rgba(32, 33, 63, 0.04);
        }

        .settings-page .settings-card h2 {
          color: #343342;
          font-size: 21px;
          margin: 0 0 8px;
        }

        .settings-page .settings-description {
          color: #77768f;
          font-size: 14px;
          margin: 0 0 26px;
          line-height: 1.6;
        }

        .settings-page .settings-form-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 22px;
        }

        .settings-page .settings-form-group {
          display: flex;
          flex-direction: column;
          gap: 9px;
          min-width: 0;
        }

        .settings-page .settings-form-group label {
          color: #343342;
          font-size: 14px;
          font-weight: 600;
        }

        .settings-page .settings-form-group input {
          box-sizing: border-box;
          width: 100%;
          min-height: 46px;
          padding: 11px 14px;
          border: 1px solid #ded9e8;
          border-radius: 9px;
          background: #fcfbfd;
          color: #343342;
          font-family: inherit;
          font-size: 14px;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }

        .settings-page .settings-form-group input:focus {
          border-color: #8174a9;
          box-shadow: 0 0 0 3px rgba(184, 174, 216, 0.25);
        }

        .settings-page .settings-option {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          padding: 19px 0;
          border-bottom: 1px solid #eeeaf3;
        }

        .settings-page .settings-option:first-of-type {
          padding-top: 4px;
        }

        .settings-page .settings-option:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }

        .settings-page .settings-option strong {
          display: block;
          color: #343342;
          font-size: 15px;
          margin-bottom: 6px;
        }

        .settings-page .settings-option p {
          color: #85839a;
          font-size: 13px;
          margin: 0;
          line-height: 1.5;
        }

        .settings-page .settings-switch {
          position: relative;
          flex-shrink: 0;
          width: 46px;
          height: 25px;
        }

        .settings-page .settings-switch input {
          opacity: 0;
          width: 0;
          height: 0;
          position: absolute;
        }

        .settings-page .settings-switch span {
          position: absolute;
          inset: 0;
          background: #d8d5df;
          border-radius: 30px;
          cursor: pointer;
          transition: 0.2s;
        }

        .settings-page .settings-switch span::before {
          content: "";
          position: absolute;
          height: 19px;
          width: 19px;
          left: 3px;
          top: 3px;
          background: white;
          border-radius: 50%;
          transition: 0.2s;
          box-shadow: 0 1px 3px rgba(0,0,0,0.15);
        }

        .settings-page .settings-switch input:checked + span {
          background: #40386f;
        }

        .settings-page .settings-switch input:checked + span::before {
          transform: translateX(21px);
        }

        .settings-page .settings-switch input:focus-visible + span {
          outline: 3px solid #b8aed8;
          outline-offset: 3px;
        }

        .settings-page .settings-actions {
          display: flex;
          align-items: center;
          gap: 18px;
          flex-wrap: wrap;
        }

        .settings-page .settings-save-button {
          background: #20213f;
          color: white;
          border: none;
          border-radius: 9px;
          padding: 13px 25px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s, transform 0.2s;
        }

        .settings-page .settings-save-button:hover {
          background: #40386f;
          transform: translateY(-1px);
        }

        .settings-page .settings-success {
          color: #4e7651;
          font-size: 14px;
          margin: 0;
        }

        @media (max-width: 650px) {
          .settings-page .settings-card {
            padding: 21px;
          }

          .settings-page .settings-form-grid {
            grid-template-columns: 1fr;
            gap: 18px;
          }

          .settings-page .settings-option {
            gap: 12px;
          }
        }
      `}</style>

      <div className="page-heading">
        <div>
          <h1>Settings</h1>
          <p>Manage your account information and preferences.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <section className="settings-card">
          <h2>Profile Information</h2>
          <p className="settings-description">
            View and update your personal and institutional details.
          </p>

          <div className="settings-form-grid">
            <div className="settings-form-group">
              <label htmlFor="settings-name">Full Name</label>
              <input
                id="settings-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="settings-form-group">
              <label htmlFor="settings-email">Email Address</label>
              <input
                id="settings-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="settings-form-group">
              <label htmlFor="settings-university">University</label>
              <input
                id="settings-university"
                type="text"
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                required
              />
            </div>

            <div className="settings-form-group">
              <label htmlFor="settings-faculty">Faculty</label>
              <input
                id="settings-faculty"
                type="text"
                value={faculty}
                onChange={(e) => setFaculty(e.target.value)}
                required
              />
            </div>

            <div className="settings-form-group">
              <label htmlFor="settings-department">Department</label>
              <input
                id="settings-department"
                type="text"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                required
              />
            </div>
          </div>
        </section>

        <section className="settings-card">
          <h2>Notification Preferences</h2>
          <p className="settings-description">
            Choose which notifications you want to receive.
          </p>

          <div className="settings-option">
            <div>
              <strong>Email Notifications</strong>
              <p>Receive important platform updates through email.</p>
            </div>

            <label className="settings-switch">
              <input
                type="checkbox"
                checked={emailNotifications}
                onChange={(e) => setEmailNotifications(e.target.checked)}
              />
              <span />
            </label>
          </div>

          <div className="settings-option">
            <div>
              <strong>Booking Notifications</strong>
              <p>Receive updates about booking requests and approvals.</p>
            </div>

            <label className="settings-switch">
              <input
                type="checkbox"
                checked={bookingNotifications}
                onChange={(e) => setBookingNotifications(e.target.checked)}
              />
              <span />
            </label>
          </div>

          <div className="settings-option">
            <div>
              <strong>Maintenance Notifications</strong>
              <p>Receive updates about maintenance activities.</p>
            </div>

            <label className="settings-switch">
              <input
                type="checkbox"
                checked={maintenanceNotifications}
                onChange={(e) =>
                  setMaintenanceNotifications(e.target.checked)
                }
              />
              <span />
            </label>
          </div>
        </section>

        <div className="settings-actions">
          <button type="submit" className="settings-save-button">
            Save Changes
          </button>

          {message && (
            <p className="settings-success" role="status">
              {message}
            </p>
          )}
        </div>
      </form>
    </div>
  );
}

export default Settings;
