const { createClient } = require('@sanity/client');

const client = createClient({
  projectId: '7jbzah4s',
  dataset: 'production',
  apiVersion: '2025-06-01',
  token: 'skQJMHfbVZ77bH2gy76stszNXqaVaIyf3KWCksBT1sDBtTQJDsBc4EZcJVIze0dqLHiK8fqekFOdZYJQ2nLh4EZFvCAtjIeRuCv4ICL6BU0hZJXnWRFit3CsnAfZomJdwkTCX3Mh7Wg50Obioi1WBQS3kiFMHqNQLrNyVP7Qwx1lsSZE3nrR',
  useCdn: false,
});

async function seedGallery() {
  await client.createOrReplace({
    _type: 'gallery',
    _id: 'gallery',
    images: []
  });
  console.log('✅ Gallery document created!');
}

seedGallery().catch(console.error);