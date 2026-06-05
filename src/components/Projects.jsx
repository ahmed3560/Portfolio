const projects = [
  {
    id: 1,
    title: "Multi-VM DevOps Lab – vProfile Deployment",
    description:
      "Deployed a full-stack Java web app across multiple VMs using Vagrant and VirtualBox. Automated provisioning of MariaDB, RabbitMQ, Memcached, Tomcat, and Nginx with shell scripts.",
    tags: ["Linux", "Vagrant", "VirtualBox", "Nginx", "Maven"],
    link: "https://github.com/ahmedabdulrhman",
  },
];

function Projects() {
  return (
    <section className="projects" id="projects">
      <h2 className="section-title" data-aos="fade-up">
        My Projects
      </h2>

      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.id} data-aos="flip-left" data-aos-delay="100">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="tags">
              {project.tags.map((tag) => (
                <span className="tag" key={tag}>{tag}</span>
              ))}
            </div>
            <a href={project.link} target="_blank" rel="noreferrer" className="btn">
              View on GitHub
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;