import { Navigate } from 'react-router-dom'
import { CategoryTemplate } from '../components/templates/CategoryTemplate'
import { categoriesContent } from '../content/categories'

export function CategoryPage({ slug }) {
  const data = categoriesContent[slug]
  if (!data) return <Navigate to="/" replace />
  return <CategoryTemplate data={data} />
}
