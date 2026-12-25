import { useState } from 'react';
import { uploadImage } from '../services/imageService';
import { downloadImage } from '../services/imageService';

function Body() {
  const [message, setMessage] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [imageId, setImageId] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const file = form.elements.image.files[0];
    if (!file) return;

    setIsUploading(true);
    setMessage('');

    try {
      const result = await uploadImage(file);
      const imageName = result.originalName || file.name;
      setMessage(`Upload complete. Image Name: ${imageName}`);
      setImageId(result.id);
      form.reset();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <main>
      <p>Choose an image to upload.</p>

      <form onSubmit={handleSubmit}>
        <input type="file" name="image" accept="image/*" required />
        <button type="submit" disabled={isUploading}>
          {isUploading ? 'Uploading…' : 'Upload Image'}
        </button>
      </form>

        {imageId && (
      <img
        src={`/api/image/${imageId}`}
        alt="Uploaded image"
        style={{ maxWidth: '400px', marginTop: '16px' }}
      />
    )}

      {message && <p>{message}</p>}

            <a
      href={`/api/image/${imageId}`}
      download={`image-${imageId}`}
    >
      Download image
    </a>
    </main>
  );
}

export default Body;
