import fs from 'fs';
import path from 'path';
import https from 'https';

const profiles = [
  { id: 'gandhi', query: 'Mahatma Gandhi' },
  { id: 'nehru', query: 'Jawaharlal Nehru' },
  { id: 'bose', query: 'Subhas Chandra Bose' },
  { id: 'patel', query: 'Vallabhbhai Patel' },
  { id: 'gokhale', query: 'Gopal Krishna Gokhale' },
  { id: 'naidu', query: 'Sarojini Naidu' },
  { id: 'tilak', query: 'Bal Gangadhar Tilak' },
  { id: 'bhagat-singh', query: 'Bhagat Singh' },
  { id: 'aruna-asaf-ali', query: 'Aruna Asaf Ali' },
  { id: 'khan-abdul-ghaffar-khan', query: 'Abdul Ghaffar Khan' },
  { id: 'kelappan', query: 'K. Kelappan' },
  { id: 'ambedkar', query: 'B. R. Ambedkar' },
  { id: 'tagore', query: 'Rabindranath Tagore' },
  { id: 'bankim-chandra-chatterjee', query: 'Bankim Chandra Chatterjee' },
];

const dir = './src/assets/profiles';
if (!fs.existsSync(dir)){
    fs.mkdirSync(dir, { recursive: true });
}

async function fetchImage(profile) {
  const url = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(profile.query)}&prop=pageimages&format=json&pithumbsize=400`;
  const options = {
    headers: {
      'User-Agent': 'MindsparkApp/1.0 (huzei@example.com)'
    }
  };
  return new Promise((resolve) => {
    https.get(url, options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          const pages = json.query.pages;
          const pageId = Object.keys(pages)[0];
          const imgUrl = pages[pageId]?.thumbnail?.source;
          
          if (imgUrl) {
            const dest = path.join(dir, `${profile.id}.jpg`);
            const file = fs.createWriteStream(dest);
            https.get(imgUrl, options, (response) => {
              response.pipe(file);
              file.on('finish', () => {
                file.close();
                console.log(`Downloaded ${profile.id}`);
                resolve(true);
              });
            });
          } else {
            console.log(`No image found for ${profile.id}, using fallback`);
            downloadFallback(profile, resolve);
          }
        } catch (e) {
          console.error(`Error parsing ${profile.id}:`, e);
          downloadFallback(profile, resolve);
        }
      });
    }).on('error', (e) => {
      console.error(e);
      downloadFallback(profile, resolve);
    });
  });
}

function downloadFallback(profile, resolve) {
  const fallbackUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(profile.query)}&size=400&background=random`;
  const dest = path.join(dir, `${profile.id}.jpg`);
  const file = fs.createWriteStream(dest);
  https.get(fallbackUrl, (response) => {
    response.pipe(file);
    file.on('finish', () => {
      file.close();
      console.log(`Fallback downloaded ${profile.id}`);
      resolve(true);
    });
  });
}

async function main() {
  for (const p of profiles) {
    await fetchImage(p);
  }
}

main();
