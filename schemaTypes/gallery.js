import GalleryIcon from '../components/icons/GalleryIcon'

export default {
  name: 'gallery',
  title: 'Gallery',
  type: 'document',
  icon: GalleryIcon,
  fields: [
    {
      name: 'images',
      title: 'Gallery Images',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
      validation: Rule => Rule.max(8).warning('Maximum 8 images recommended')
    }
  ]
};