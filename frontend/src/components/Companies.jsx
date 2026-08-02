function Companies() {
  const companies = [
    "TCS",
    "Infosys",
    "Wipro",
    "Accenture",
    "Cognizant",
    "Capgemini",
  ];

  return (
    <section className="companies">
      <h2>Trusted by Top Companies</h2>

      <div className="company-list">
        {companies.map((company, index) => (
          <div key={index} className="company-card">
            {company}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Companies;