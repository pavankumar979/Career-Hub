import { useEffect, useState } from "react";
import JobCard from "../components/JobCard";
import { getJobs } from "../services/jobService";
import "./Jobs.css";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    try {
      const data = await getJobs();
      setJobs(data);
    } catch (error) {
      console.error("Error loading jobs:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="jobs-page">
      <div className="jobs-header">
        <h1>Available Jobs</h1>
        <p>Find the right opportunity for your career</p>
      </div>

      {loading ? (
        <p className="jobs-message">Loading jobs...</p>
      ) : jobs.length === 0 ? (
        <p className="jobs-message">No jobs found.</p>
      ) : (
        <div className="jobs-grid">
          {jobs.map((job) => (
            <JobCard key={job._id} job={job} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Jobs;