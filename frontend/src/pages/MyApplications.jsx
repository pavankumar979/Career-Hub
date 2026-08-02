import { useEffect, useState } from "react";
import axios from "axios";

function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setError("Please login first.");
          setLoading(false);
          return;
        }

        const response = await axios.get(
          "http://localhost:5000/api/applications/my",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        console.log("Applications:", response.data);

        setApplications(response.data);
      } catch (error) {
        console.error("Error:", error);

        setError(
          error.response?.data?.message ||
            "Failed to load applications"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  if (loading) {
    return <h1>Loading Applications...</h1>;
  }

  if (error) {
    return <h1>{error}</h1>;
  }

  return (
    <div>
      <h1>My Applications</h1>

      {applications.length === 0 ? (
        <p>You have not applied for any jobs yet.</p>
      ) : (
        applications.map((application) => (
          <div key={application._id}>
            <h2>
              {application.job
                ? application.job.title
                : "Job not found"}
            </h2>

            {application.job && (
              <>
                <p>
                  Company: {application.job.company}
                </p>

                <p>
                  Location: {application.job.location}
                </p>

                <p>
                  Salary: {application.job.salary}
                </p>
              </>
            )}

            <p>
              Status: {application.status}
            </p>

            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default MyApplications;