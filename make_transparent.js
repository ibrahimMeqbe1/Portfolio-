const sharp = require('sharp');
const path = require('path');

const inputPath = path.join(__dirname, 'public', 'logo.jpg');
const outputPath = path.join(__dirname, 'public', 'logo.png');

sharp(inputPath)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true })
  .then(({ data, info }) => {
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      // Convert white/near-white background to transparent alpha
      if (r > 200 && g > 200 && b > 200) {
        data[i + 3] = 0;
      }
    }
    return sharp(data, {
      raw: {
        width: info.width,
        height: info.height,
        channels: 4,
      },
    })
      .png()
      .toFile(outputPath);
  })
  .then(() => {
    console.log('Successfully generated transparent logo at public/logo.png');
  })
  .catch((err) => {
    console.error('Error generating transparent logo:', err);
  });
