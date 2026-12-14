import { ImagePlus, LoaderCircle, RefreshCw, Sparkles, Upload, X } from "lucide-react";
import { useRef, useState } from "react";

const ACCEPTED_TYPES = new Set(["image/jpeg", "image/png"]);
const ACCEPTED_EXTENSIONS = /\.(jpe?g|png)$/i;
const MAX_FILE_BYTES = 10 * 1024 * 1024;

export default function UploadCard({
  imageFile,
  previewUrl,
  isLoading,
  onChooseFile,
  onClear,
  onPredict,
}) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  function acceptFile(file) {
    if (!file) return;
    if (
      !ACCEPTED_EXTENSIONS.test(file.name) ||
      (file.type && !ACCEPTED_TYPES.has(file.type))
    ) {
      onChooseFile(null, "That file type isn’t supported. Choose a JPG, JPEG, or PNG image.");
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      onChooseFile(null, "This image is larger than 10 MB. Choose a smaller file.");
      return;
    }
    onChooseFile(file, "");
  }

  return (
    <div className="upload-card">
      <div className="upload-card-heading">
        <span className="eyebrow"><span className="eyebrow-line" /> THE SCANNER</span>
        <h2>Meet your flower.</h2>
        <p>One photo is all it takes to learn what’s blooming.</p>
      </div>
      <div
        className={`drop-zone${isDragging ? " is-dragging" : ""}${previewUrl ? " has-image" : ""}`}
        onDragOver={(event) => { event.preventDefault(); setIsDragging(true); }}
        onDragLeave={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setIsDragging(false);
        }}
        onDrop={(event) => {
          event.preventDefault();
          setIsDragging(false);
          acceptFile(event.dataTransfer.files[0]);
        }}
      >
        {previewUrl ? (
          <>
            <img className="image-preview" src={previewUrl} alt="Selected flower to identify" />
            <div className="preview-overlay">
              <span className="file-name">{imageFile?.name}</span>
              <div className="preview-actions">
                <button className="icon-button" type="button" onClick={() => inputRef.current?.click()} aria-label="Change image">
                  <RefreshCw size={16} />
                </button>
                <button className="icon-button" type="button" onClick={onClear} aria-label="Remove image">
                  <X size={17} />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="drop-content">
            <div className="upload-symbol"><ImagePlus size={27} strokeWidth={1.6} /></div>
            <h3>Drop your flower photo here</h3>
            <p>or browse from your device</p>
            <button className="browse-button" type="button" onClick={() => inputRef.current?.click()}>
              <Upload size={15} /> Upload image
            </button>
            <span className="format-hint">JPG, JPEG, PNG <i /> Up to 10 MB</span>
          </div>
        )}
        <input
          ref={inputRef}
          className="visually-hidden"
          type="file"
          accept=".jpg,.jpeg,.png,image/jpeg,image/png"
          onChange={(event) => {
            acceptFile(event.target.files?.[0]);
            event.target.value = "";
          }}
          aria-label="Choose a flower image"
        />
      </div>
      <button
        className="button button-primary identify-button"
        type="button"
        disabled={!imageFile || isLoading}
        onClick={onPredict}
      >
        {isLoading ? <><LoaderCircle className="spin" size={18} /> Analyzing your flower...</> : <><Sparkles size={17} /> Identify this bloom</>}
      </button>
      {imageFile && !isLoading && (
        <button className="clear-button" type="button" onClick={onClear}>Clear selection</button>
      )}
      {isLoading && <div className="scan-progress"><span /></div>}
    </div>
  );
}
