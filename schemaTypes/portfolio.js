import PortfolioIcon from '../components/icons/PortfolioIcon'

export default {
  name: 'portfolio',
  title: 'Portfolio',
  type: 'document',
  icon: PortfolioIcon,
  fields: [
    { name: 'title', title: 'Project Title', type: 'string' },
    { name: 'category', title: 'Category', type: 'string', options: { list: ['Electrical Installation', 'CCTV Installation', 'Solar Systems', 'Motor Control', 'Electrical Design', 'Training'] } },
    { name: 'client', title: 'Client / Location', type: 'string' },
    { name: 'description', title: 'Description', type: 'text' },
    { name: 'image', title: 'Main Image', type: 'image' },
    { name: 'gallery', title: 'Gallery', type: 'array', of: [{ type: 'image' }] },
    { name: 'completionDate', title: 'Completion Date', type: 'date' },
    { name: 'featured', title: 'Featured (Show on Homepage)', type: 'boolean', initialValue: false }
  ]
};