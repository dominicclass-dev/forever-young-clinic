const https = require('https');

const url = 'https://www.google.com/maps/place/Levels+Derm+Clinic+l+%D9%84%D9%8A%D9%81%D9%84%D8%B2+%D8%AF%D9%8A%D8%B1%D9%85+%D9%83%D9%84%D9%8A%D9%86%D9%83%E2%80%AD/@24.462715,39.6501673,17z/data=!3m1!4b1!4m6!3m5!1s0x15bd959bd871dcbb:0x96e487dfc8531a4e!8m2!3d24.4627101!4d39.6527422!16s%2Fg%2F11wtf5bf_6?hl=en';

https.get(url, (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    const fs = require('fs');
    fs.writeFileSync('maps_html.txt', data);
    console.log('Saved to maps_html.txt');
  });
}).on('error', (e) => {
  console.error(e);
});
