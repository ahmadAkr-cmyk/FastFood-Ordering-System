import sharp from 'sharp';

async function sampleColor() {
  try {
    const { data } = await sharp('public/hero-frames/frame_0001.webp')
      .extract({ left: 5, top: 5, width: 1, height: 1 })
      .raw()
      .toBuffer({ resolveWithObject: true });

    const r = data[0].toString(16).padStart(2, '0');
    const g = data[1].toString(16).padStart(2, '0');
    const b = data[2].toString(16).padStart(2, '0');
    console.log(`HEX_AT_5_5: #${r}${g}${b}`);
  } catch (error) {
    console.error('Error sampling color:', error);
  }
}

sampleColor();
