import { useEffect, useState } from "react";
import axios from "axios";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [data, setData] = useState({
    totalUsers: 0,
    totalJobs: 0,
    totalApplications: 0,
    users: [],
    applications: [],
  });

  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [deletingUserId, setDeletingUserId] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Get dashboard data
  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:5000/api/admin/dashboard",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("Dashboard Data:", response.data);

      setData(response.data);
    } catch (error) {
      console.error(
        "Error loading dashboard:",
        error.response?.data || error.message
      );
    } finally {
      setLoading(false);
    }
  };

  // Update application status
  const handleStatusChange = async (applicationId, newStatus) => {
    try {
      const token = localStorage.getItem("token");

      setUpdatingId(applicationId);

      await axios.put(
        `http://localhost:5000/api/applications/${applicationId}`,
        {
          status: newStatus,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Application status updated successfully!");

      fetchDashboardData();
    } catch (error) {
      console.error(
        "Error updating status:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
          "Failed to update application status"
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // Delete User
  const handleDeleteUser = async (userId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const token = localStorage.getItem("token");

      setDeletingUserId(userId);

      await axios.delete(
        `http://localhost:5000/api/admin/users/${userId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("User deleted successfully!");

      // Refresh dashboard
      fetchDashboardData();
    } catch (error) {
      console.error(
        "Error deleting user:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
          "Failed to delete user."
      );
    } finally {
      setDeletingUserId(null);
    }
  };

  if (loading) {
    return <h2>Loading Admin Dashboard...</h2>;
  }

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>

      {/* Statistics */}
      <div className="dashboard-stats">
        <div>
          <h2>{data.totalUsers}</h2>
          <p>Total Users</p>
        </div>

        <div>
          <h2>{data.totalJobs}</h2>
          <p>Total Jobs</p>
        </div>

        <div>
          <h2>{data.totalApplications}</h2>
          <p>Total Applications</p>
        </div>
      </div>

      {/* Registered Users */}
      <h2>Registered Users</h2>

      {data.users.length === 0 ? (
        <p>No users available.</p>
      ) : (
        data.users.map((user) => (
          <div key={user._id}>
            <p>
              <strong>Name:</strong> {user.name}
            </p>

            <p>
              <strong>Email:</strong> {user.email}
            </p>

            <p>
              <strong>Role:</strong> {user.role}
            </p>

            {/* Delete User Button */}
            <button
              onClick={() => handleDeleteUser(user._id)}
              disabled={deletingUserId === user._id}
            >
              {deletingUserId === user._id
                ? "Deleting..."
                : "Delete User"}
            </button>

            <hr />
          </div>
        ))
      )}

      {/* Applications */}
      <h2>Applications</h2>

      {data.applications.length === 0 ? (
        <p>No applications available.</p>
      ) : (
        data.applications.map((application) => (
          <div key={application._id}>
            <p>
              <strong>Applicant:</strong>{" "}
              {application.user?.name || "Unknown"}
            </p>

            <p>
              <strong>Email:</strong>{" "}
              {application.user?.email || "Unknown"}
            </p>

            <p>
              <strong>Job:</strong>{" "}
              {application.job?.title || "Unknown"}
            </p>

            <p>
              <strong>Company:</strong>{" "}
              {application.job?.company || "Unknown"}
            </p>

            <p>
              <strong>Current Status:</strong>{" "}
              {application.status}
            </p>

            {/* Status Dropdown */}
            <select
  className="status-select"
  value={application.status}
  onChange={(e) =>
    handleStatusChange(
      application._id,
      e.target.value
    )
  }
  disabled={updatingId === application._id}
>
  <option value="Applied">Applied</option>
  <option value="Shortlisted">Shortlisted</option>
  <option value="Rejected">Rejected</option>
  <option value="Selected">Selected</option>
</select>

            {updatingId === application._id && (
              <p>Updating status...</p>
            )}

            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default AdminDashboard;