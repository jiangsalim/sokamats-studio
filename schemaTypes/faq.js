import FaqIcon from '../components/icons/FaqIcon'

export default {
  name: 'faq',
  title: 'FAQs',
  type: 'document',
  icon: FaqIcon,
  fields: [
    { name: 'question', title: 'Question', type: 'string' },
    { name: 'answer', title: 'Answer', type: 'array', of: [{ type: 'block' }] },
    { name: 'order', title: 'Display Order', type: 'number', initialValue: 1 }
  ]
};