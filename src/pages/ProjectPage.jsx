import { Navigate } from 'react-router-dom'
import { Lightbox } from '../components/sections/Lightbox'
import { ProjectTemplate } from '../components/templates/ProjectTemplate'
import { projectsContent } from '../content/projects'

export function ProjectPage({ slug }) {
  const data = projectsContent[slug]
  if (!data) return <Navigate to="/" replace />
  return <ProjectTemplate data={data} LightboxComponent={Lightbox} />
}
