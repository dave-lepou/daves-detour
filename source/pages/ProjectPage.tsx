import { Link, Navigate, useParams } from 'react-router-dom'
import Layout from '../components/Layout'
import { portfolioProjects } from '../data/projects'

export default function ProjectPage() {
  const { id } = useParams<{ id: string }>()
  const project = portfolioProjects.find((p) => p.id === id)

  if (!project) {
    return (
      <Navigate to={`/portfolio/${portfolioProjects[0]?.id ?? ''}`} replace />
    )
  }

  return (
    <Layout title={project.title} subtitle={project.summary}>
      <div className="space-y-6 animate-fade-up">
        {/* Main Emerald Glass Card */}
        <article
          style={{
            backgroundColor: 'rgba(2, 26, 22, 0.86)',
            backdropFilter: 'blur(10px)',
            borderRadius: '1.25rem',
            padding: '1.75rem',
            border: '2px solid rgba(93, 235, 192, 0.55)',
            boxShadow:
              '0 12px 32px rgba(2, 6, 23, 0.45), 0 0 24px rgba(4, 127, 92, 0.25)',
            color: '#e8fbf5',
          }}
        >
          {/* Role, Period & Action Links */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.85rem',
              borderBottom: '1.5px solid rgba(93, 235, 192, 0.25)',
              paddingBottom: '1rem',
              marginBottom: '1.25rem',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.6rem',
                alignItems: 'center',
              }}
            >
              <span
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  padding: '4px 12px',
                  borderRadius: '999px',
                  backgroundColor: '#5debc0',
                  color: '#022c22',
                }}
              >
                {project.role}
              </span>
              <span
                style={{
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  color: '#a9f0dc',
                }}
              >
                {project.period}
              </span>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    padding: '0.45rem 1rem',
                    borderRadius: '999px',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    color: '#5debc0',
                    border: '1.5px solid #5debc0',
                    textDecoration: 'none',
                  }}
                >
                  Github Repo ↗
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    padding: '0.45rem 1rem',
                    borderRadius: '999px',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    backgroundColor: '#5debc0',
                    color: '#022c22',
                    textDecoration: 'none',
                  }}
                >
                  {project.id === 'tastes-of-the-pasefika'
                    ? 'Taste of the Pasfika ↗'
                    : 'Live Site ↗'}
                </a>
              )}
            </div>
          </div>

          {/* Demo / Presentation Video + Caption */}
          {project.videoUrl && (
            <figure
              style={{
                margin: '0 0 1.5rem',
                borderRadius: '0.95rem',
                overflow: 'hidden',
                border: '2px solid rgba(93, 235, 192, 0.45)',
                backgroundColor: '#020617',
              }}
            >
              {project.videoType === 'embed' ? (
                <div
                  style={{
                    position: 'relative',
                    paddingBottom: '56.25%',
                    height: 0,
                  }}
                >
                  <iframe
                    src={project.videoUrl}
                    title={`${project.title} demo video`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      border: 0,
                    }}
                  />
                </div>
              ) : (
                <video
                  key={project.videoUrl}
                  controls
                  playsInline
                  preload="metadata"
                  style={{
                    width: '100%',
                    maxHeight: '520px',
                    display: 'block',
                    backgroundColor: '#020617',
                  }}
                  src={project.videoUrl}
                />
              )}
              {project.videoCaption && (
                <figcaption
                  style={{
                    padding: '0.75rem 1rem',
                    fontSize: '0.88rem',
                    lineHeight: 1.5,
                    color: '#d7fbf0',
                    backgroundColor: 'rgba(2, 26, 22, 0.9)',
                    borderTop: '1px solid rgba(93, 235, 192, 0.25)',
                  }}
                >
                  {project.videoCaption}
                </figcaption>
              )}
            </figure>
          )}

          {/* App Screenshots */}
          {project.images && project.images.length > 0 && (
            <div style={{ marginBottom: '1.5rem' }}>
              <h2
                style={{
                  margin: '0 0 0.85rem',
                  fontSize: '1.15rem',
                  fontWeight: 800,
                  color: '#5debc0',
                }}
              >
                Screenshots
              </h2>
              <div style={{ display: 'grid', gap: '1.1rem' }}>
                {project.images.map((img, idx) => (
                  <figure
                    key={`${img.url}-${idx}`}
                    style={{
                      margin: 0,
                      borderRadius: '0.95rem',
                      overflow: 'hidden',
                      border: '2px solid rgba(93, 235, 192, 0.45)',
                      backgroundColor: '#020617',
                    }}
                  >
                    <img
                      src={img.url}
                      alt={
                        img.caption ?? `${project.title} screenshot ${idx + 1}`
                      }
                      loading="lazy"
                      style={{
                        width: '100%',
                        height: 'auto',
                        display: 'block',
                      }}
                    />
                    {img.caption && (
                      <figcaption
                        style={{
                          padding: '0.75rem 1rem',
                          fontSize: '0.88rem',
                          lineHeight: 1.5,
                          color: '#d7fbf0',
                          backgroundColor: 'rgba(2, 26, 22, 0.9)',
                          borderTop: '1px solid rgba(93, 235, 192, 0.25)',
                        }}
                      >
                        {img.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </div>
          )}

          {/* Key Highlights */}
          <h2
            style={{
              margin: '0 0 0.75rem',
              fontSize: '1.15rem',
              fontWeight: 800,
              color: '#5debc0',
            }}
          >
            Key Highlights &amp; Contributions
          </h2>
          <ul
            style={{
              margin: '0 0 1.4rem',
              paddingLeft: '1.35rem',
              display: 'grid',
              gap: '0.5rem',
              lineHeight: 1.65,
              color: '#e8fbf5',
            }}
          >
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          {/* Reflections */}
          {project.reflections && (
            <>
              <h2
                style={{
                  margin: '0 0 0.5rem',
                  fontSize: '1.15rem',
                  fontWeight: 800,
                  color: '#5debc0',
                }}
              >
                My reflection
              </h2>
              <p
                style={{
                  margin: '0 0 1.4rem',
                  lineHeight: 1.7,
                  color: '#e8fbf5',
                }}
              >
                {project.reflections}
              </p>
            </>
          )}

          {/* Tech Stack Pills */}
          <h3
            style={{
              margin: '0 0 0.65rem',
              fontSize: '0.95rem',
              fontWeight: 700,
              color: '#a9f0dc',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}
          >
            Tech Stack
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {project.techStack.map((tech) => (
              <span
                key={tech}
                style={{
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  padding: '5px 12px',
                  borderRadius: '999px',
                  backgroundColor: 'rgba(4, 127, 92, 0.45)',
                  color: '#5debc0',
                  border: '1px solid rgba(93, 235, 192, 0.45)',
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </article>

        {/* Quick Switcher Between Projects */}
        <div
          style={{
            backgroundColor: 'rgba(2, 26, 22, 0.78)',
            borderRadius: '1rem',
            padding: '1rem 1.25rem',
            border: '1.5px solid rgba(93, 235, 192, 0.35)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
          }}
        >
          <span
            style={{
              fontSize: '0.85rem',
              fontWeight: 700,
              color: '#a9f0dc',
            }}
          >
            More Projects:
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {portfolioProjects.map((item) => {
              const active = item.id === project.id
              return (
                <Link
                  key={item.id}
                  to={`/portfolio/${item.id}`}
                  style={{
                    padding: '0.35rem 0.85rem',
                    borderRadius: '999px',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    textDecoration: 'none',
                    backgroundColor: active
                      ? '#5debc0'
                      : 'rgba(4, 127, 92, 0.35)',
                    color: active ? '#022c22' : '#e8fbf5',
                    border: '1px solid rgba(93, 235, 192, 0.4)',
                  }}
                >
                  {item.title.split('-')[0].trim()}
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </Layout>
  )
}
