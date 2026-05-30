const { createClient } = require('@sanity/client');

const client = createClient({
  projectId: '7jbzah4s',
  dataset: 'production',
  apiVersion: '2025-06-01',
  token: 'skQJMHfbVZ77bH2gy76stszNXqaVaIyf3KWCksBT1sDBtTQJDsBc4EZcJVIze0dqLHiK8fqekFOdZYJQ2nLh4EZFvCAtjIeRuCv4ICL6BU0hZJXnWRFit3CsnAfZomJdwkTCX3Mh7Wg50Obioi1WBQS3kiFMHqNQLrNyVP7Qwx1lsSZE3nrR',
  useCdn: false,
});
const data = [
  // ⚙️ Site Settings
  {
    _type: 'siteSettings',
    _id: 'siteSettings',
    siteTitle: 'Sokamats Electrical Solutions',
    tagline: 'Get Professional Electrical Installation and Maintenance',
    businessHours: 'Mon–Sat: 8:00 AM – 6:00 PM',
    phone1: '+256 774936882',
    phone2: '+256 700296021',
    email: 'sokaelectricals@gmail.com',
    address: 'Naboa Rd Street, Opp. Masaba Motel',
    googleMapsUrl: '',
    facebookUrl: '',
    instagramUrl: '',
    twitterUrl: '',
  },

  // 📄 Homepage
  {
    _type: 'page',
    _id: 'homepage',
    pageType: 'Homepage',
    heroHeading: 'Get PROFESSIONAL ELECTRICAL INSTALLATION AND MAINTENANCE',
    heroSubtext: 'Professional and Skilled Technicians — CCTV, Industrial, Solar, and more.',
    trustPoints: [
      'Professional & Skilled Technicians',
      '5+ Years Industry Experience',
      'Quality Electrical Accessories & Motion Sensors',
      'Serving Naboa Rd & Surrounding Areas',
      'Trusted by Homes & Businesses'
    ]
  },

  // 📄 About
  {
    _type: 'page',
    _id: 'about',
    pageType: 'About',
    heroHeading: 'About Sokamats Electrical Solutions',
    heroSubtext: 'Your Trusted Electrical Partner',
    body: [
      {
        _type: 'block',
        style: 'normal',
        children: [{ _type: 'span', text: 'Sokamats Electrical Solutions is a professional electrical services provider based on Naboa Rd Street, opposite Masaba Motel in Mbale. We specialize in CCTV installation, industrial motor control, solar systems wiring, electrical system design, and hands-on training.' }]
      }
    ],
    trustPoints: ['Quality Workmanship', 'Integrity', 'Reliability', 'Customer Focus', 'Safety First']
  },

  // 🔧 Services
  {
    _type: 'service',
    _id: 'electrical-install',
    title: 'Electrical Installation & Maintenance',
    icon: 'fa-bolt',
    shortDescription: 'Professional wiring, installation, and maintenance for homes and businesses.',
    features: ['Domestic & commercial wiring', 'Fault finding & repairs', 'Safety inspections', 'Preventive maintenance'],
    packages: [
      { name: 'Basic', price: 'Contact for Pricing', details: ['Home wiring check', 'Basic repairs', 'Safety inspection'] },
      { name: 'Full Install', price: 'Contact for Pricing', details: ['Complete installation', 'Testing & certification', '1 year warranty'] }
    ],
    featured: true,
    order: 1
  },
  {
    _type: 'service',
    _id: 'solar',
    title: 'Solar Systems Wiring',
    icon: 'fa-solar-panel',
    shortDescription: 'Complete solar installation — panels, inverters, battery banks for homes & businesses.',
    features: ['Panel installation & wiring', 'Inverter setup', 'Battery bank connection', 'Grid-tie or off-grid'],
    packages: [
      { name: 'Residential', price: 'Contact for Pricing', details: ['Home solar assessment', 'Panel & inverter install', 'Basic battery backup'] },
      { name: 'Commercial', price: 'Contact for Pricing', details: ['Full site assessment', 'Large-scale installation', 'Advanced battery storage', 'Monitoring system'] }
    ],
    featured: true,
    order: 2
  },
  {
    _type: 'service',
    _id: 'motor-control',
    title: '3-Phase Industrial Motor Control',
    icon: 'fa-gears',
    shortDescription: 'Expert panel design, wiring, and maintenance for industrial motor systems.',
    features: ['Control panel design & build', 'Star-delta starter setup', 'Overload protection', 'Preventive maintenance'],
    packages: [
      { name: 'Assessment', price: 'Contact for Pricing', details: ['Site inspection', 'Load calculation', 'System recommendations'] },
      { name: 'Installation', price: 'Contact for Pricing', details: ['Full motor control setup', 'Panel build & wiring', 'Testing & commissioning'] }
    ],
    featured: false,
    order: 3
  },
  {
    _type: 'service',
    _id: 'cctv',
    title: 'CCTV System Installation',
    icon: 'fa-video',
    shortDescription: 'Professional camera mounting, DVR/NVR setup, and remote viewing for homes & businesses.',
    features: ['Camera positioning & mounting', 'DVR/NVR configuration', 'Mobile remote viewing', 'Night vision setup'],
    packages: [
      { name: 'Basic', price: 'Contact for Pricing', details: ['2 Cameras', '1 DVR', 'Basic Installation', 'Mobile App Setup'] },
      { name: 'Standard', price: 'Contact for Pricing', details: ['4 Cameras', '1 DVR/NVR', 'Full Installation', 'Remote Viewing', '1 Year Maintenance'] },
      { name: 'Premium', price: 'Contact for Pricing', details: ['8+ Cameras', 'NVR System', 'Full Installation', 'Remote Viewing', 'Motion Alerts', '2 Year Maintenance'] }
    ],
    featured: true,
    order: 4
  },
  {
    _type: 'service',
    _id: 'design',
    title: 'Electrical System Design',
    icon: 'fa-drafting-compass',
    shortDescription: 'Custom electrical plans, load calculations, and compliance for new builds & renovations.',
    features: ['Load calculation', 'Wiring & distribution plans', 'Safety compliance', 'Material specifications'],
    packages: [
      { name: 'Consultation', price: 'Contact for Pricing', details: ['Initial assessment', 'Verbal recommendations'] },
      { name: 'Full Design Plan', price: 'Contact for Pricing', details: ['Detailed electrical drawings', 'Load calculations', 'Material list'] }
    ],
    featured: false,
    order: 5
  },
  {
    _type: 'service',
    _id: 'training',
    title: 'Training & Consultation',
    icon: 'fa-chalkboard-user',
    shortDescription: 'Hands-on electrical training and expert consultation for individuals and businesses.',
    features: ['Basic electrical safety', 'Wiring & motor control', 'Project consultation', 'Safety audits'],
    packages: [
      { name: 'Beginner', price: 'Contact for Pricing', details: ['1-day session', 'Basic electrical safety', 'Simple wiring practice'] },
      { name: 'Advanced', price: 'Contact for Pricing', details: ['3-day course', 'Motor control & panels', 'Solar wiring basics', 'Certificate of completion'] }
    ],
    featured: true,
    order: 6
  },

  // 🛒 Products
  {
    _type: 'product',
    _id: 'motion-sensor-x2',
    title: 'Motion Sensor — Model X2',
    category: 'Motion Sensors',
    price: '50,000 UGX',
    description: 'Reliable PIR motion sensor for indoor & outdoor security lighting. Wide detection angle, adjustable sensitivity.',
    inStock: true,
    featured: true
  },
  {
    _type: 'product',
    _id: 'cctv-kit-4ch',
    title: 'CCTV Kit — 4 Channel',
    category: 'CCTV Kits',
    price: '450,000 UGX',
    description: 'Complete 4-camera CCTV kit with DVR, cables, and power supply. Night vision, motion detection, and remote viewing support.',
    inStock: true,
    featured: true
  },
  {
    _type: 'product',
    _id: 'cable-2-5mm',
    title: 'Electrical Cable — 2.5mm²',
    category: 'Electrical Accessories',
    price: '15,000 UGX (per meter)',
    description: 'High-quality copper electrical cable for domestic wiring. Suitable for socket circuits and lighting.',
    inStock: true,
    featured: false
  },
  {
    _type: 'product',
    _id: 'solar-panel-150w',
    title: 'Solar Panel — 150W',
    category: 'Solar Components',
    price: '280,000 UGX',
    description: '150-watt monocrystalline solar panel. Ideal for residential solar systems and battery charging.',
    inStock: true,
    featured: true
  },

  // 📸 Portfolio
  {
    _type: 'portfolio',
    _id: 'masaba-motel-cctv',
    title: 'Masaba Motel — 8 Camera System',
    category: 'CCTV Installation',
    client: 'Masaba Motel, Naboa Rd',
    description: 'Full 8-camera CCTV system installation covering all entrances, parking, and reception areas. Includes remote viewing setup for management.',
    completionDate: '2025-03-15',
    featured: true
  },
  {
    _type: 'portfolio',
    _id: 'solar-residential',
    title: 'Residential Solar Wiring',
    category: 'Solar Systems',
    client: 'Private Residence, Mbale',
    description: 'Complete solar system wiring with 4 panels, inverter, and battery backup. Powers lighting, TV, and small appliances.',
    completionDate: '2025-02-20',
    featured: true
  },
  {
    _type: 'portfolio',
    _id: 'motor-panel-workshop',
    title: 'Workshop Control Panel Build',
    category: 'Motor Control',
    client: 'Local Workshop, Naboa Area',
    description: 'Custom 3-phase motor control panel build with star-delta starter, overload protection, and emergency stop circuit.',
    completionDate: '2025-01-10',
    featured: true
  },

  // ⭐ Testimonials
  {
    _type: 'testimonial',
    _id: 'testimonial-1',
    name: 'John M.',
    role: 'Business Owner',
    text: 'Sokamats installed CCTV at my shop. Professional team, clean work, and the remote viewing works perfectly. Highly recommend!',
    rating: 5,
    featured: true
  },
  {
    _type: 'testimonial',
    _id: 'testimonial-2',
    name: 'Sarah K.',
    role: 'Homeowner',
    text: 'They wired my solar system and explained everything clearly. Fair pricing and very reliable. I\'ve called them twice since.',
    rating: 5,
    featured: true
  },
  {
    _type: 'testimonial',
    _id: 'testimonial-3',
    name: 'Patrick O.',
    role: 'Factory Manager',
    text: 'Our motor control panel was failing constantly. Sokamats rebuilt it — no issues for 6 months now. Their industrial knowledge is solid.',
    rating: 5,
    featured: true
  },

  // ❓ FAQs
  {
    _type: 'faq',
    _id: 'areas-covered',
    question: 'What areas do you cover?',
    answer: [{ _type: 'block', style: 'normal', children: [{ _type: 'span', text: 'We are based on Naboa Rd Street, opposite Masaba Motel. We serve Mbale town and surrounding areas. For larger projects, we can travel further — contact us to discuss.' }] }],
    order: 1
  },
  {
    _type: 'faq',
    _id: 'pricing',
    question: 'How do I get a price for my project?',
    answer: [{ _type: 'block', style: 'normal', children: [{ _type: 'span', text: 'Every project is different. Contact us via phone (+256 774936882), WhatsApp, or use our Get a Quote form. We\'ll assess your needs and provide a fair, transparent quote — usually within 24 hours.' }] }],
    order: 2
  },
  {
    _type: 'faq',
    _id: 'warranty',
    question: 'Do you offer a warranty on your work?',
    answer: [{ _type: 'block', style: 'normal', children: [{ _type: 'span', text: 'Yes. All our installation work comes with a warranty. Duration depends on the service type — typically 6 to 12 months. We stand by the quality of our workmanship.' }] }],
    order: 3
  },
  {
    _type: 'faq',
    _id: 'products-install',
    question: 'Can I buy products without installation?',
    answer: [{ _type: 'block', style: 'normal', children: [{ _type: 'span', text: 'Absolutely. Our shop sells electrical accessories, motion sensors, CCTV kits, cables, and solar components. You can order directly via WhatsApp and pick up or arrange delivery.' }] }],
    order: 4
  },

  // 📜 Legal
  {
    _type: 'legal',
    _id: 'terms',
    pageType: 'Terms of Service',
    lastUpdated: '2026-06-01',
    body: [
      { _type: 'block', style: 'h2', children: [{ _type: 'span', text: '1. Acceptance of Terms' }] },
      { _type: 'block', style: 'normal', children: [{ _type: 'span', text: 'By accessing and using the Sokamats Electrical Solutions website, you accept and agree to be bound by these Terms of Service.' }] },
      { _type: 'block', style: 'h2', children: [{ _type: 'span', text: '2. Services' }] },
      { _type: 'block', style: 'normal', children: [{ _type: 'span', text: 'Sokamats Electrical Solutions provides electrical installation, maintenance, CCTV installation, solar system wiring, industrial motor control, electrical system design, training, consultation, and the sale of electrical accessories.' }] },
      { _type: 'block', style: 'h2', children: [{ _type: 'span', text: '3. Quotes & Pricing' }] },
      { _type: 'block', style: 'normal', children: [{ _type: 'span', text: 'All quotes provided are estimates based on information provided by the customer. Final pricing may vary based on site inspection and actual project requirements.' }] },
      { _type: 'block', style: 'h2', children: [{ _type: 'span', text: '4. Contact' }] },
      { _type: 'block', style: 'normal', children: [{ _type: 'span', text: 'For questions: +256 774936882 | sokaelectricals@gmail.com' }] }
    ]
  },
  {
    _type: 'legal',
    _id: 'privacy',
    pageType: 'Privacy Policy',
    lastUpdated: '2026-06-01',
    body: [
      { _type: 'block', style: 'h2', children: [{ _type: 'span', text: '1. Information We Collect' }] },
      { _type: 'block', style: 'normal', children: [{ _type: 'span', text: 'When you use our website, fill out a contact form, request a quote, or place an order via WhatsApp, we may collect your full name, phone number, email address, location, and project details.' }] },
      { _type: 'block', style: 'h2', children: [{ _type: 'span', text: '2. How We Use Your Information' }] },
      { _type: 'block', style: 'normal', children: [{ _type: 'span', text: 'We use your information to respond to inquiries, provide quotes, process orders, and communicate about your project.' }] },
      { _type: 'block', style: 'h2', children: [{ _type: 'span', text: '3. Contact' }] },
      { _type: 'block', style: 'normal', children: [{ _type: 'span', text: 'For privacy questions: sokaelectricals@gmail.com' }] }
    ]
  }
];

async function seed() {
  console.log('Seeding data...');
  for (const doc of data) {
    await client.createOrReplace(doc);
    console.log(`✅ ${doc._type}: ${doc.title || doc.pageType || doc.question || doc.siteTitle}`);
  }
  console.log('Done seeding!');
}

seed().catch(console.error);