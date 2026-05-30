import ProductsIcon from '../components/icons/ProductsIcon'

export default {
  name: 'product',
  title: 'Products',
  type: 'document',
  icon: ProductsIcon,
  fields: [
    { name: 'title', title: 'Product Name', type: 'string' },
    { name: 'category', title: 'Category', type: 'string', options: { list: ['Motion Sensors', 'CCTV Kits', 'Electrical Accessories', 'Solar Components', 'Other'] } },
    { name: 'price', title: 'Price', type: 'string' },
    { name: 'description', title: 'Description', type: 'text' },
    { name: 'image', title: 'Product Image', type: 'image' },
    { name: 'inStock', title: 'In Stock', type: 'boolean', initialValue: true },
    { name: 'featured', title: 'Featured (Show on Homepage)', type: 'boolean', initialValue: false }
  ]
};