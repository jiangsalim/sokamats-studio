import TestimonialIcon from '../components/icons/TestimonialIcon'

export default {
  name: 'testimonial',
  title: 'Testimonials',
  type: 'document',
  icon: TestimonialIcon,
  fields: [
    { name: 'name', title: 'Client Name', type: 'string' },
    { name: 'role', title: 'Role / Company', type: 'string' },
    { name: 'photo', title: 'Client Photo', type: 'image', options: { hotspot: true }, description: 'Optional — a photo of the client or their business' },
    { name: 'text', title: 'Testimonial Text', type: 'text' },
    { name: 'rating', title: 'Rating (1-5)', type: 'number', options: { list: [1, 2, 3, 4, 5] }, initialValue: 5 },
    { name: 'featured', title: 'Featured', type: 'boolean', initialValue: false }
  ]
};