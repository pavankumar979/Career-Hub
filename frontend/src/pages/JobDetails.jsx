import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./JobDetails.css";

function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);

  // Fetch Job Details
  useEffect(() => {
    const fetchJobDetails = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/jobs/${id}`
        );

        setJob(response.data);
      } catch (error) {
        console.error("Error fetching job:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchJobDetails();
  }, [id]);

  // Apply for Job
  const handleApply = async () => {
    const token = localStorage.getItem("token");

    // Check Login
    if (!token) {
      alert("Please login to apply for this job.");
      navigate("/login");
      return;
    }

    try {
      setApplying(true);

      await axios.post(
        "http://localhost:5000/api/applications",
        {
          jobId: id,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Applied Successfully!");
    } catch (error) {
      console.error(
        "Application Error:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
          "Failed to submit application."
      );
    } finally {
      setApplying(false);
    }
  };

  // Loading
  if (loading) {
    return (
      <div className="job-details-message">
        <h2>Loading job details...</h2>
      </div>
    );
  }

  // Job Not Found
  if (!job) {
    return (
      <div className="job-details-message">
        <h2>Job not found</h2>

        <Link to="/jobs">
          ← Back to Jobs
        </Link>
      </div>
    );
  }

  return (
    <div className="job-details-page">
      <div className="job-details-card">

        {/* Header */}
        <div className="job-details-header">
          <h1>{job.title}</h1>
          <h2>{job.company}</h2>
        </div>

        {/* Job Information */}
        <div className="job-info">

          <div className="info-box">
            <strong>Location</strong>
            <p>📍 {job.location}</p>
          </div>

          <div className="info-box">
            <strong>Salary</strong>
            <p>💰 {job.salary}</p>
          </div>

        </div>

        {/* Job Description */}
        <div className="job-section">
          <h3>Job Description</h3>
          <p>{job.description}</p>
        </div>

        {/* Required Skills */}
        <div className="job-section">
          <h3>Required Skills</h3>

          <div className="skills-list">
            {job.skills && job.skills.length > 0 ? (
              job.skills.map((skill, index) => (
                <span
                  key={index}
                  className="skill-tag"
                >
                  {skill}
                </span>
              ))
            ) : (
              <p>No skills specified.</p>
            )}
          </div>
        </div>

        {/* Apply Button */}
        <button
          className="apply-button"
          onClick={handleApply}
          disabled={applying}
        >
          {applying ? "Applying..." : "Apply Now"}
        </button>

        {/* Back Button */}
        <Link to="/jobs" className="back-link">
          ← Back to Jobs
        </Link>

      </div>
    </div>
  );
}

export default JobDetails;