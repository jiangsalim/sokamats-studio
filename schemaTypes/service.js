import ServicesIcon from '../components/icons/ServicesIcon'
import IconInput from '../components/IconInput'

export default {
  name: 'service',
  title: 'Services',
  type: 'document',
  icon: ServicesIcon,
  fields: [
    { name: 'title', title: 'Service Name', type: 'string' },
    {
      name: 'icon',
      title: 'Service Icon',
      type: 'string',
      components: {
        input: IconInput
      }
    },
    { name: 'shortDescription', title: 'Short Description', type: 'text' },
    { name: 'description', title: 'Full Description', type: 'array', of: [{ type: 'block' }] },
    { name: 'features', title: 'Features', type: 'array', of: [{ type: 'string' }] },
    {
      name: 'packages', title: 'Packages', type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'name', title: 'Package Name', type: 'string' },
          { name: 'price', title: 'Price', type: 'string' },
          { name: 'details', title: 'Package Details', type: 'array', of: [{ type: 'string' }] }
        ]
      }]
    },
    { name: 'featured', title: 'Featured (Show on Homepage)', type: 'boolean', initialValue: false },
    { name: 'order', title: 'Display Order', type: 'number', initialValue: 1 },
    { name: 'image', title: 'Service Image', type: 'image' }
  ]
};