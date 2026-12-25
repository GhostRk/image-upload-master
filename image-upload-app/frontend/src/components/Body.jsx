import { useState } from 'react';
import { uploadImage } from '../services/imageService';

function Body() {
  const [message, setMessage] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [imageId, setImageId] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [hasError, setHasError] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!selectedFile) return;

    setIsUploading(true);
    setMessage('');
    setHasError(false);

    try {
      const result = await uploadImage(selectedFile);
      const imageName = result.originalName || selectedFile.name;
      setMessage(`Upload complete. Image Name: ${imageName}`);
      setImageId(result.id);
      setSelectedFile(null);
      form.reset();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Image upload failed. Please try again.');
      setHasError(true);
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <main className="page-content">
      <section className="page-intro" aria-labelledby="page-title">
        <p className="eyebrow">IMAGE TRANSFER</p>
        <h1 id="page-title">Images, in and out.</h1>
        <p className="intro-copy">
          A simple workspace for moving an image from your device and back again.
        </p>
        <div className="intro-rule" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </section>

      <section className="upload-panel" aria-label="Upload an image">
        <form className="upload-form" onSubmit={handleSubmit}>
          <div className="form-heading">
            <span className="step-number" aria-hidden="true">01</span>
            <h2>Select an image</h2>
          </div>

          <input
            className="visually-hidden"
            id="image-file"
            type="file"
            name="image"
            accept="image/*"
            required
            onChange={(event) => {
              setSelectedFile(event.target.files?.[0] ?? null);
              setImageId(null);
              setMessage('');
              setHasError(false);
            }}
          />
          <label className="file-select" htmlFor="image-file">
            <span className="file-select-mark" aria-hidden="true">+</span>
            <span className="file-select-copy">
              <strong>{selectedFile ? selectedFile.name : 'Choose a file'}</strong>
              <span>JPG, PNG, GIF or WebP</span>
            </span>
            <span className="file-select-action">Browse</span>
          </label>

          <button className="upload-button" type="submit" disabled={!selectedFile || isUploading}>
            {isUploading ? 'Uploading image…' : 'Upload image'}
            <span aria-hidden="true">↗</span>
          </button>
        </form>

        <p className={`upload-status${hasError ? ' is-error' : ''}`} role="status" aria-live="polite">
          {message}
        </p>

        {imageId && (
          <div className="image-result">
            <div className="result-heading">
              <h2>Ready to retrieve</h2>
              <span className="result-indicator" aria-label="Upload complete" />
            </div>
            <img
              className="image-preview"
              src={`/api/image/${imageId}`}
              alt="Preview of the uploaded image"
            />
            <a className="download-link" href={`/api/image/${imageId}`} download={`image-${imageId}`}>
              Download image <span aria-hidden="true">↓</span>
            </a>
          </div>
        )}
      </section>
    </main>
  );
}

export default Body;
