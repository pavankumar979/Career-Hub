function Testimonials() {
  const testimonials = [
    {
      name: "Rahul Sharma",
      role: "Software Engineer",
      message: "Career Hub helped me get my first job at TCS.",
    },
    {
      name: "Priya Reddy",
      role: "Data Analyst",
      message: "The platform is easy to use and the application process is smooth.",
    },
    {
      name: "Anjali Singh",
      role: "Java Developer",
      message: "I found my dream job through Career Hub. Highly recommended!",
    },
  ];

  return (
    <section className="testimonials">
      <h2>What Our Users Say</h2>

      <div className="testimonial-list">
        {testimonials.map((item, index) => (
          <div className="testimonial-card" key={index}>
            <p>"{item.message}"</p>
            <h3>{item.name}</h3>
            <span>{item.role}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;