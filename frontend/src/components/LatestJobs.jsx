import { useEffect, useState } from "react";
import axios from "axios";

function LatestJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/jobs")
      .then((response) => {
        console.log("Jobs received:", response.data);
        setJobs(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching jobs:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <section className="latest-jobs">
        <h2>Latest Jobs</h2>
        <p>Loading jobs...</p>
      </section>
    );
  }

  return (
    <section className="latest-jobs">
      <h2>Latest Jobs</h2>

      {jobs.length === 0 ? (
        <p>No jobs available.</p>
      ) : (
        <div className="job-list">
          {jobs.map((job) => (
            <div className="job-card" key={job._id}>
              <h3>{job.title}</h3>
              <p>Company: {job.company}</p>
              <p>Location: {job.location}</p>
              <p>Salary: {job.salary}</p>
              <p>{job.description}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default LatestJobs;