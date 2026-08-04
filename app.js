const imageInput = document.getElementById('imageInput');
const uploadText = document.getElementById('uploadText');
const previewWrap = document.getElementById('previewWrap');
const preview = document.getElementById('preview');
const infoBox = document.getElementById('infoBox');
const originalSizeEl = document.getElementById('originalSize');
const compressedSizeEl = document.getElementById('compressedSize');
const savedPercentEl = document.getElementById('savedPercent');
const qualityControl = document.getElementById('qualityControl');
const qualitySlider = document.getElementById('qualitySlider');
const qualityValue = document.getElementById('qualityValue');
const downloadBtn = document.getElementById('downloadBtn');

let currentFile = null;
let currentImage = null;

function formatSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
}

imageInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;

  currentFile = file;
  uploadText.textContent = file.name;
  originalSizeEl.textContent = formatSize(file.size);

  const reader = new FileReader();
  reader.onload = (event) => {
    const img = new Image();
    img.onload = () => {
      currentImage = img;
      preview.src = event.target.result;
      previewWrap.style.display = 'block';
      infoBox.style.display = 'block';
      qualityControl.style.display = 'block';
      compressImage();
    };
    img.src = event.target.result;
  };
  reader.readAsDataURL(file);
});

qualitySlider.addEventListener('input', () => {
  qualityValue.textContent = qualitySlider.value;
  compressImage();
});

function compressImage() {
  if (!currentImage) return;

  const canvas = document.createElement('canvas');
  canvas.width = currentImage.width;
  canvas.height = currentImage.height;

  const ctx = canvas.getContext('2d');
  ctx.drawImage(currentImage, 0, 0);

  const quality = parseInt(qualitySlider.value, 10) / 100;

  canvas.toBlob(
    (blob) => {
      if (!blob) return;

      compressedSizeEl.textContent = formatSize(blob.size);

      const saved = currentFile.size - blob.size;
      const savedPct = ((saved / currentFile.size) * 100).toFixed(1);
      savedPercentEl.textContent =
        saved > 0 ? savedPct + '%' : '0% (already optimized)';

      const url = URL.createObjectURL(blob);
      downloadBtn.href = url;

      const baseName = currentFile.name.replace(/\.[^/.]+$/, '');
      downloadBtn.download = baseName + '-optimized.jpg';
      downloadBtn.style.display = 'inline-block';
    },
    'image/jpeg',
    quality
  );
}