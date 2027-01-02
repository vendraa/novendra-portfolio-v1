const certifications = [
  "Cisco: IT Essentials (2023)",
  "Cisco CCNA: Introduction to Networks (2024)",
  "Cisco CCNA: Switching, Routing, and Wireless Essentials (2024)",
  "Oracle Academy: Database Design (2024)",
  "Oracle Academy: Database Foundations (2024)",
  "Cisco: Digital Safety and Security Awareness (2025)",
  "Huawei HCIA-AI (2025)",
];

export const EducationSection = () => (
  <section id="education" className="py-24 px-4 relative">
    <div className="container mx-auto max-w-5xl">
      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
        Education & <span className="text-primary">Certifications</span>
      </h2>
      <div className="gradient-border p-6 mb-6 text-left">
        <h3 className="font-semibold text-lg">Bachelor of Computer Engineering</h3>
        <p className="text-primary">Diponegoro University</p>
        <p className="text-muted-foreground">Aug 2022 - Sep 2026 · GPA 3.78/4.00</p>
      </div>
      <ul className="grid gap-3 md:grid-cols-2 text-left">
        {certifications.map((name) => (
          <li key={name} className="bg-card p-4 rounded-lg border border-border">
            {name}
          </li>
        ))}
      </ul>
    </div>
  </section>
);