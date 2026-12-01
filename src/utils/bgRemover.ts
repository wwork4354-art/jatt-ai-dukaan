/**
 * 100% Client-Side 1-Click Background Remover
 * Samples corner/edge background color and smoothly alpha-feathers matching backdrop pixels.
 */
export async function removeImageBackground(
  imageUrl: string,
  sensitivity: number = 55
): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const maxDim = 900;
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      const w = Math.max(1, Math.round(img.width * scale));
      const h = Math.max(1, Math.round(img.height * scale));

      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(imageUrl);
        return;
      }

      ctx.drawImage(img, 0, 0, w, h);
      const imageData = ctx.getImageData(0, 0, w, h);
      const data = imageData.data;

      // Sample 8 border/corner points to detect dominant backdrop color
      const sampleCoords = [
        [2, 2],
        [w - 3, 2],
        [2, h - 3],
        [w - 3, h - 3],
        [Math.floor(w / 2), 2],
        [2, Math.floor(h / 2)],
        [w - 3, Math.floor(h / 2)],
        [Math.floor(w / 2), h - 3],
      ];

      let rSum = 0;
      let gSum = 0;
      let bSum = 0;
      let count = 0;

      for (const [sx, sy] of sampleCoords) {
        const idx = (Math.max(0, sy) * w + Math.max(0, sx)) * 4;
        if (data[idx + 3] > 200) {
          rSum += data[idx];
          gSum += data[idx + 1];
          bSum += data[idx + 2];
          count += 1;
        }
      }

      if (count === 0) {
        resolve(imageUrl);
        return;
      }

      const bgR = rSum / count;
      const bgG = gSum / count;
      const bgB = bSum / count;

      // Distance threshold scaled cleanly from sensitivity (20..95)
      const hardThreshold = sensitivity * 1.15;
      const softThreshold = hardThreshold + 32;

      for (let i = 0; i < data.length; i += 4) {
        const dr = data[i] - bgR;
        const dg = data[i + 1] - bgG;
        const db = data[i + 2] - bgB;
        const dist = Math.sqrt(dr * dr + dg * dg + db * db);

        if (dist < hardThreshold) {
          data[i + 3] = 0;
        } else if (dist < softThreshold) {
          const ratio = (dist - hardThreshold) / (softThreshold - hardThreshold);
          data[i + 3] = Math.round(data[i + 3] * ratio);
        }
      }

      ctx.putImageData(imageData, 0, 0);
      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = () => resolve(imageUrl);
    img.src = imageUrl;
  });
}
