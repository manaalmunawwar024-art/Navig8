
import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";

type OrganizationItem = {
  id: number;
  name: string;
  universityId?: number;
  facultyId?: number;
};

function getItems(payload: any): OrganizationItem[] {
  const items = Array.isArray(payload)
    ? payload
    : Array.isArray(payload?.data)
      ? payload.data
      : Array.isArray(payload?.universities)
        ? payload.universities
        : Array.isArray(payload?.faculties)
          ? payload.faculties
          : Array.isArray(payload?.departments)
            ? payload.departments
            : [];

  return items;
}

function Register() {
  const [universities, setUniversities] = useState<OrganizationItem[]>([]);
  const [faculties, setFaculties] = useState<OrganizationItem[]>([]);
  const [departments, setDepartments] = useState<OrganizationItem[]>([]);

  const [selectedUniversity, setSelectedUniversity] = useState("");
  const [selectedFaculty, setSelectedFaculty] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingOrganizations, setLoadingOrganizations] = useState(true);

  useEffect(() => {
    async function loadOrganizations() {
      try {
        const [universityResponse, facultyResponse, departmentResponse] =
          await Promise.all([
            fetch("/api/v1/universities"),
            fetch("/api/v1/faculties"),
            fetch("/api/v1/departments"),
          ]);

        if (
          !universityResponse.ok ||
          !facultyResponse.ok ||
          !departmentResponse.ok
        ) {
          throw new Error("Could not load university information.");
        }

        const [universityData, facultyData, departmentData] =
          await Promise.all([
            universityResponse.json(),
            facultyResponse.json(),
            departmentResponse.json(),
          ]);

        setUniversities(getItems(universityData));
        setFaculties(getItems(facultyData));
        setDepartments(getItems(departmentData));
      } catch {
        setError(
          "Unable to load university information. Please try again later."
        );
      } finally {
        setLoadingOrganizations(false);
      }
    }

    loadOrganizations();
  }, []);

  const availableFaculties = faculties.filter(
    (faculty) =>
      Number(faculty.universityId) === Number(selectedUniversity)
  );

  const availableDepartments = departments.filter(
    (department) =>
      Number(department.facultyId) === Number(selectedFaculty)
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setMessage("");

    const formData = new FormData(event.currentTarget);

    const password = String(formData.get("password") || "");
    const confirmPassword = String(
      formData.get("confirmPassword") || ""
    );

    if (password !== confirmPassword) {
      setError("Passwords do not match. Please try again.");
      return;
    }

    if (!selectedUniversity || !selectedFaculty) {
      setError("Please select your university and faculty.");
      return;
    }

    const departmentValue = String(
      formData.get("departmentId") || ""
    );

    const requestData = {
      name: String(formData.get("fullName") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      password,
      requestedRole: String(formData.get("accountType") || "").toUpperCase(),
      universityId: Number(selectedUniversity),
      facultyId: Number(selectedFaculty),
      ...(departmentValue
        ? { departmentId: Number(departmentValue) }
        : {}),
    };

    setLoading(true);

    try {
      const response = await fetch("/api/v1/users/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(requestData),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.message || "Registration failed. Please try again."
        );
      }

      setMessage(
        "Your registration was submitted successfully. Your account is pending administrator approval."
      );

      event.currentTarget.reset();
      setSelectedUniversity("");
      setSelectedFaculty("");
    } catch (err) {
      setError(
        err instanceof TypeError
          ? "Cannot connect to the server. Please check that the backend is running."
          : err instanceof Error
            ? err.message
            : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-page">
      <section className="login-intro">
        <div className="login-brand">
          <div className="login-logo">N</div>
          <div>
            <h2>Navig8 Core</h2>
            <p>University Resource Management</p>
          </div>
        </div>

        <div className="login-intro-content">
          <span>ONE PLATFORM. ALL RESOURCES.</span>
          <h1>Be part of a connected university.</h1>
          <p>
            Create your account to discover, access and manage
            university facilities, equipment and digital resources.
          </p>
        </div>

        <p className="login-intro-footer">
          Simplifying university resource management.
        </p>
      </section>

      <section className="login-form-section">
        <div className="login-form-wrapper">
          <div className="login-heading">
            <span>GET STARTED</span>
            <h1>Create your account</h1>
            <p>
              Enter your details to join the Navig8 Core platform.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="login-field">
              <label htmlFor="fullName">Full Name</label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                placeholder="Enter your full name"
                autoComplete="name"
                required
              />
            </div>

            <div className="login-field">
              <label htmlFor="university">University</label>
              <select
                id="university"
                name="universityId"
                value={selectedUniversity}
                onChange={(event) => {
                  setSelectedUniversity(event.target.value);
                  setSelectedFaculty("");
                }}
                required
              >
                <option value="">
                  {loadingOrganizations
                    ? "Loading universities..."
                    : "Select your university"}
                </option>

                {universities.map((university) => (
                  <option key={university.id} value={university.id}>
                    {university.name}
                  </option>
                ))}
              </select>
              {!loadingOrganizations && universities.length === 0 && (
                <small>No universities available. Contact your administrator.</small>
              )}
            </div>

            <div className="login-field">
              <label htmlFor="faculty">Faculty</label>
              <select
                id="faculty"
                name="facultyId"
                value={selectedFaculty}
                onChange={(event) => setSelectedFaculty(event.target.value)}
                disabled={!selectedUniversity}
                required
              >
                <option value="">Select your faculty</option>

                {availableFaculties.map((faculty) => (
                  <option key={faculty.id} value={faculty.id}>
                    {faculty.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="login-field">
              <label htmlFor="department">Department (Optional)</label>
              <select
                id="department"
                name="departmentId"
                disabled={!selectedFaculty}
                defaultValue=""
              >
                <option value="">Select your department</option>

                {availableDepartments.map((department) => (
                  <option key={department.id} value={department.id}>
                    {department.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="login-field">
              <label htmlFor="accountType">Account Type</label>
              <select
                id="accountType"
                name="accountType"
                defaultValue=""
                required
              >
                <option value="" disabled>
                  Select your account type
                </option>
                <option value="student">Student</option>
                <option value="lecturer">Lecturer</option>
              </select>
            </div>

            <div className="login-field">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your university email"
                autoComplete="email"
                required
              />
            </div>

            <div className="login-field">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="Create a password"
                autoComplete="new-password"
                minLength={8}
                required
              />
            </div>

            <div className="login-field">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                placeholder="Confirm your password"
                autoComplete="new-password"
                minLength={8}
                required
              />
            </div>

            <button type="submit" disabled={loading || loadingOrganizations}>
              {loading ? "Submitting..." : "Create Account"}
            </button>
          </form>

          {error && (
            <p className="auth-message" role="alert">
              {error}
            </p>
          )}

          {message && (
            <p className="auth-message" role="status">
              {message}
            </p>
          )}

          <p className="login-register-link">
            Already have an account? <Link to="/">Sign in</Link>
          </p>

          <p className="login-copyright">
            © 2026 Navig8 Core. University Resource Management.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Register;
