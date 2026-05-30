import PagesIcon from '../components/icons/PagesIcon'

export default {
  name: 'page',
  title: 'Pages',
  type: 'document',
  icon: PagesIcon,
  fields: [
    { name: 'pageType', title: 'Page', type: 'string', options: { list: ['Homepage', 'About'] } },
    { name: 'heroHeading', title: 'Hero Heading', type: 'string' },
    { name: 'heroSubtext', title: 'Hero Subtext', type: 'text' },
    { name: 'body', title: 'Page Content', type: 'array', of: [{ type: 'block' }] },
    { name: 'trustPoints', title: 'Trust Points (Homepage)', type: 'array', of: [{ type: 'string' }] }
  ]
};