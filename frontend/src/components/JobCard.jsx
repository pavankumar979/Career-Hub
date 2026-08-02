import { useNavigate } from "react-router-dom";
import "./JobCard.css";

function JobCard({ job }) {
  const navigate = useNavigate();

  const handleViewDetails = () => {
    navigate(`/jobs/${job._id}`);
  };

  return (
    <div className="job-card">
      <h2>{job.title}</h2>

      <p>
        <strong>Company:</strong> {job.company}
      </p>

      <p>
        <strong>Location:</strong> {job.location}
      </p>

      <p>
        <strong>Salary:</strong> ₹{job.salary}
      </p>

      <p>{job.description}</p>

      <button onClick={handleViewDetails}>
        View Details
      </button>
    </div>
  );
}

export default JobCard;