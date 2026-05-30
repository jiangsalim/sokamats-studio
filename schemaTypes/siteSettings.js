import SettingsIcon from '../components/icons/SettingsIcon'

export default {
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  icon: SettingsIcon,
  fields: [
    { name: 'siteTitle', title: 'Site Title', type: 'string' },
    { name: 'tagline', title: 'Tagline', type: 'string' },
    { name: 'businessHours', title: 'Business Hours', type: 'string' },
    { name: 'phone1', title: 'Phone Number 1', type: 'string' },
    { name: 'phone2', title: 'Phone Number 2', type: 'string' },
    { name: 'email', title: 'Email Address', type: 'string' },
    { name: 'address', title: 'Physical Address', type: 'text' },
    { name: 'googleMapsUrl', title: 'Google Maps Embed URL', type: 'url' },
    { name: 'facebookUrl', title: 'Facebook URL', type: 'url' },
    { name: 'instagramUrl', title: 'Instagram URL', type: 'url' },
    { name: 'twitterUrl', title: 'Twitter/X URL', type: 'url' },
  ]
};