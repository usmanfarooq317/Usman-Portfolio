import { motion } from 'framer-motion';
import { FiDownload, FiAward, FiBookOpen, FiTarget } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const About = () => {
  const skills = [
    { name: 'WSO2 (API Manager, Micro Integrator)', level: 90 },
    { name: 'REST APIs & SOAP APIs', level: 90 },
    { name: 'NestJS', level: 90 },
    { name: 'TypeScript', level: 85 },
    { name: 'JavaScript', level: 85 },
    { name: 'Docker & Containerization', level: 85 },
    { name: 'PostgreSQL & MySQL', level: 85 },
    { name: 'Kubernetes', level: 80 },
    { name: 'Jenkins & CI/CD', level: 80 },
    { name: 'Python', level: 80 },
  ];

  const certifications = [
    {
      title: 'WSO2 Certified Micro Integrator Developer',
      version: 'V4',
      issuer: 'WSO2',
      icon: '/wso2mi.png',
    },
    {
      title: 'WSO2 Certified API Manager Developer',
      version: 'V4',
      issuer: 'WSO2',
      icon: '/wso2apim.png',
    },
    {
      title: 'Choreo Certified Identity Server Developer',
      version: 'V7',
      issuer: 'WSO2 Identity Server',
      icon: null,
    },
  ];

  const timeline = [
    {
      year: '2025 – Present',
      title: 'Integration Engineer',
      company: 'ARCANAINFO',
      description:
        'Developed and managed enterprise APIs using WSO2 technologies for Telecom and FinTech domains. Managed API lifecycle including publishing, endpoint configuration, security policies, rate limiting, and production troubleshooting.',
      type: 'work',
    },
    {
      year: '2024',
      title: 'Backend Developer Intern',
      company: 'AG Infotech',
      description:
        'Built REST APIs using NestJS with clean architecture. Designed PostgreSQL databases with Prisma ORM. Implemented JWT-based authentication and authorization for production-ready systems.',
      type: 'work',
    },
    {
      year: '2021 – 2025',
      title: 'BS in Computer Science',
      company: 'National University of Modern Languages',
      description:
        'Studied core subjects including Web Programming, Operating Systems, Database Systems, Computer Networks, and Advanced Object-Oriented Programming.',
      type: 'education',
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">About Me</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              IT professional with expertise in API development, backend engineering, enterprise integration, and middleware technologies. Experienced in designing, developing, and managing RESTful APIs using WSO2, and building scalable backend systems.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Avatar */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <div className="relative w-80 h-80 mx-auto lg:mx-0">
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-full opacity-20 animate-pulse"></div>
                <div className="absolute inset-4 bg-card rounded-full border border-border flex items-center justify-center">
                  <div className="text-6xl font-bold text-primary">UF</div>
                </div>
              </div>
            </motion.div>

            {/* About Text */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-bold">Software Engineer & API Integration Developer</h2>

              <p className="text-muted-foreground leading-relaxed">
                I am an IT professional with expertise in API development, backend engineering, enterprise integration, and middleware technologies. I am experienced in designing, developing, and managing RESTful APIs using WSO2, building backend applications with NestJS, and supporting cloud deployments and CI/CD pipelines.
              </p>

              <p className="text-muted-foreground leading-relaxed">
                Currently working as an Integration Engineer at ARCANAINFO, where I develop and manage enterprise APIs for Telecom and FinTech domains using WSO2 technologies. I handle API management, production support, troubleshooting, and deliver scalable, secure, and high-performance integration solutions.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="/Usman-Farooq-Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  download
                  className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors"
                >
                  <FiDownload className="mr-2" />
                  Download Resume
                </a>

                <Link
                  to="mailto:usmanfarooq317@gmail.com"
                  className="inline-flex items-center justify-center px-6 py-3 border border-border bg-background rounded-md font-medium hover:bg-accent transition-colors"
                >
                  Get In Touch
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Technical Skills</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Technologies and tools I work with in API development, enterprise integration, and DevOps workflows
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="flex justify-between mb-1">
                  <span>{skill.name}</span>
                  <span className="text-sm text-muted-foreground">{skill.level}%</span>
                </div>
                <div className="w-full bg-muted h-2 rounded-full">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1 }}
                    viewport={{ once: true }}
                    className="bg-primary h-2 rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">My Journey</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Education and professional experience shaping my software engineering career
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="relative flex mb-12"
              >
                <div
                  className={`w-12 h-12 rounded-full border-4 border-border flex items-center justify-center ${
                    item.type === 'work' ? 'bg-primary' : 'bg-accent'
                  }`}
                >
                  {item.type === 'work' ? (
                    <FiTarget className="text-primary-foreground" />
                  ) : (
                    <FiBookOpen className="text-accent-foreground" />
                  )}
                </div>

                <div className="ml-8 flex-1 bg-card p-6 rounded-lg border border-border">
                  <div className="flex justify-between mb-2">
                    <h3 className="font-semibold">{item.title}</h3>
                    <span className="text-sm text-primary">{item.year}</span>
                  </div>
                  <p className="text-accent font-medium mb-2">{item.company}</p>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Certifications</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Professional certifications in WSO2 integration, API management and identity technologies
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
                viewport={{ once: true }}
                className="bg-card p-6 rounded-lg border border-border text-center hover:border-primary transition-colors"
              >
                <div className="h-16 flex items-center justify-center mb-4">
                  {cert.icon ? (
                    <img src={cert.icon} alt={cert.title} className="h-16 object-contain" />
                  ) : (
                    <FiAward className="text-primary" size={48} />
                  )}
                </div>
                <h3 className="font-semibold mb-2">{cert.title}</h3>
                <span className="inline-block text-sm px-3 py-1 rounded-full bg-primary/10 text-primary mb-2">
                  {cert.version}
                </span>
                <p className="text-sm text-muted-foreground">{cert.issuer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Achievements
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-background p-6 rounded-lg border border-border">
              <FiAward className="text-primary mb-3" size={28} />
              <h3 className="font-semibold">Backend Developer Internship</h3>
              <p className="text-muted-foreground">AG Infotech</p>
            </div>

            <div className="bg-background p-6 rounded-lg border border-border">
              <FiTarget className="text-accent mb-3" size={28} />
              <h3 className="font-semibold">CFT Participation</h3>
              <p className="text-muted-foreground">Military College of Signals</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
