const { createClient } = require('@sanity/client');

const client = createClient({
  projectId: '7jbzah4s',
  dataset: 'production',
  apiVersion: '2025-06-01',
  token: 'skQJMHfbVZ77bH2gy76stszNXqaVaIyf3KWCksBT1sDBtTQJDsBc4EZcJVIze0dqLHiK8fqekFOdZYJQ2nLh4EZFvCAtjIeRuCv4ICL6BU0hZJXnWRFit3CsnAfZomJdwkTCX3Mh7Wg50Obioi1WBQS3kiFMHqNQLrNyVP7Qwx1lsSZE3nrR',
  useCdn: false,
});

const updates = [
  { _id: 'electrical-install', order: 1 },
  { _id: 'solar', order: 2 },
  { _id: 'electrical-accessories', order: 3 },
  { _id: 'cctv', order: 4 },
  { _id: 'design', order: 5 },
  { _id: 'training', order: 6 },
];

async function updateOrders() {
  for (const u of updates) {
    await client.patch(u._id).set({ order: u.order }).commit();
    console.log(`✅ ${u._id} → order ${u.order}`);
  }
  console.log('Done!');
}

updateOrders().catch(console.error);