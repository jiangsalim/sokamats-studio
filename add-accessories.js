const { createClient } = require('@sanity/client');

const client = createClient({
  projectId: '7jbzah4s',
  dataset: 'production',
  apiVersion: '2025-06-01',
  token: 'skQJMHfbVZ77bH2gy76stszNXqaVaIyf3KWCksBT1sDBtTQJDsBc4EZcJVIze0dqLHiK8fqekFOdZYJQ2nLh4EZFvCAtjIeRuCv4ICL6BU0hZJXnWRFit3CsnAfZomJdwkTCX3Mh7Wg50Obioi1WBQS3kiFMHqNQLrNyVP7Qwx1lsSZE3nrR',
  useCdn: false,
});

async function addAccessories() {
  await client.createOrReplace({
    _type: 'service',
    _id: 'electrical-accessories',
    title: 'Electrical Accessories',
    icon: 'fa-plug',
    shortDescription: 'Quality motion sensors, cables, CCTV kits & solar components — order directly via WhatsApp.',
    features: ['Motion sensors', 'CCTV kits & cables', 'Solar components', 'WhatsApp ordering'],
    packages: [],
    featured: true,
    order: 3
  });
  
  console.log('✅ Electrical Accessories service added!');
}

addAccessories().catch(console.error);