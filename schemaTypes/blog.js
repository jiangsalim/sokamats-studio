import BlogIcon from '../components/icons/PagesIcon'

export default {
  name: 'blog',
  title: 'Blog',
  type: 'document',
  icon: BlogIcon,
  fields: [
    { name: 'title', title: 'Title', type: 'string' },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title', maxLength: 96 } },
    { name: 'excerpt', title: 'Excerpt', type: 'text', description: 'Short summary shown on blog listing page' },
    { name: 'body', title: 'Content', type: 'array', of: [{ type: 'block' }] },
    { name: 'image', title: 'Featured Image', type: 'image', options: { hotspot: true } },
    { name: 'publishedAt', title: 'Published Date', type: 'date' },
    { name: 'featured', title: 'Featured', type: 'boolean', initialValue: false }
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'publishedAt',
      media: 'image'
    }
  }
};