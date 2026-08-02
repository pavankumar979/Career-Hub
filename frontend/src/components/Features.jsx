function Features() {
  const features = [
    {
      title: "Easy Job Search",
      description: "Find jobs quickly using filters like company, role, and location.",
    },
    {
      title: "Resume Upload",
      description: "Upload your resume and apply to jobs with a single click.",
    },
    {
      title: "Application Tracking",
      description: "Track the status of all your job applications in one place.",
    },
  ];

  return (
    <section className="features">
      <h2>Why Choose Career Hub?</h2>

      <div className="feature-list">
        {features.map((feature, index) => (
          <div key={index} className="feature-card">
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;