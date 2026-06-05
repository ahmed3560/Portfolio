const skills = [
  { category: "DevOps & Tools", items: ["Linux", "Git", "GitHub", "Docker", "Vagrant", "VirtualBox", "Jenkins", "CI/CD"] },
  { category: "Cloud & Infrastructure", items: ["AWS", "Bash", "Shell Scripting", "Ansible"] },
  { category: "Programming", items: ["Python", "C++"] },
  { category: "Frontend", items: ["HTML", "CSS", "JavaScript", "React"] },   // ← new
  { category: "Soft Skills", items: ["Problem-solving", "Analytical Thinking", "Fast Learner", "Adaptability"] },
];

function SkillCard({ category, items }) {
  return (
    <div className="skill-card" data-aos="fade-up">
      <h3>{category}</h3>
      <div className="tags">
        {items.map((item) => (
          <span className="tag" key={item}>{item}</span>
        ))}
      </div>
    </div>
  );
}

function Skills() {
  return (
    <section className="skills" id="skills">
      <h2 className="section-title" data-aos="fade-up">My Skills</h2>
      <div className="skills-grid">
        {skills.map((skill) => (
          <SkillCard
            key={skill.category}
            category={skill.category}
            items={skill.items}
          />
        ))}
      </div>
    </section>
  );
}

export default Skills;