import LegalIcon from '../components/icons/LegalIcon'

export default {
  name: 'legal',
  title: 'Legal Pages',
  type: 'document',
  icon: LegalIcon,
  fields: [
    { name: 'pageType', title: 'Page Type', type: 'string', options: { list: ['Terms of Service', 'Privacy Policy'] } },
    { name: 'lastUpdated', title: 'Last Updated', type: 'date' },
    { name: 'body', title: 'Content', type: 'array', of: [{ type: 'block' }] }
  ]
};