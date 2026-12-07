import { experiences, type ExperienceProject, type ExperienceText } from '../data/experience'
import styles from './Experience.module.css'

function renderText(parts: ExperienceText) {
  return parts.map((part, index) => typeof part === 'string'
    ? part
    : <strong key={index}>{part.emphasis}</strong>)
}

function CareerProject({ project, grouped = false }: { project: ExperienceProject; grouped?: boolean }) {
  const Heading = grouped ? 'h5' : 'h4'

  return (
    <article className={`${styles.project} ${project.featured ? styles.featured : ''}`}>
      <header className={styles.projectIdentity}>
        <Heading className={styles.projectTitle}>
          <a href={project.href}>{project.title}</a>
        </Heading>
        <p className={styles.period}>{project.period}</p>
      </header>
      <div className={styles.contribution}>
        {project.intro && <p className={styles.projectIntro}>{project.intro}</p>}
        <ul className={styles.bullets}>
          {project.bullets.map((bullet, index) => <li key={index}>{renderText(bullet)}</li>)}
        </ul>
      </div>
    </article>
  )
}

export function Experience() {
  return (
    <section className={styles.experience} id="experience" aria-labelledby="experience-title">
      <h2 id="experience-title" className={styles.sectionTitle} data-reveal="section">경력</h2>
      {experiences.map((experience) => (
        <article className={styles.employer} key={`${experience.organization}-${experience.period}`}>
          <header className={styles.identity} data-reveal="content">
            <div>
              <div className={styles.companyHeading}>
                <h3>{experience.organization}</h3>
                <p className={styles.affiliation}>{experience.affiliation}</p>
              </div>
              <p className={styles.intro}>{experience.intro}</p>
            </div>
            <div className={styles.employment}>
              <p className={styles.role}>{experience.role}</p>
              <p className={styles.period}>{experience.period}</p>
            </div>
          </header>
          <div className={styles.work}>
            {experience.chapters.map((chapter) => (
              <div key={chapter.title ?? chapter.projects[0].title} className={chapter.title ? styles.group : styles.single} data-reveal="content">
                {chapter.title && (
                  <div className={styles.groupHeading}>
                    <h4 className={styles.groupTitle}>{chapter.title}</h4>
                    {chapter.description && <p className={styles.groupDescription}>{chapter.description}</p>}
                  </div>
                )}
                <div className={chapter.title ? styles.pairedProjects : styles.standaloneProject}>
                  {chapter.projects.map((project) => (
                    <CareerProject key={project.title} project={project} grouped={Boolean(chapter.title)} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </article>
      ))}
    </section>
  )
}
