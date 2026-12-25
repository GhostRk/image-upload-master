
export async function uploadImage(imageFile) {
  const formData = new FormData();
  formData.append('image', imageFile);

  const response = await fetch('/api/image', {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error('Image upload failed');
  }

  return response.json();
}



export async function downloadImage(imageId) {
  const response = await fetch(`/api/image/${imageId}`);

  if (!response.ok) {
    throw new Error('Image download failed');
  }

  const blob = await response.blob();
  return blob;
}