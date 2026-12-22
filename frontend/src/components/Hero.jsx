import { useRef, useState } from "react";

export default function Hero() {
  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);

  function openFilePicker() {
    fileInputRef.current?.click();
  }

  function selectInputFile(e) {
    if (e.target.files[0] === undefined) {
      return;
    }

    setSelectedFile(e.target.files[0]);
    e.target.value = "";
  }

  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="header-line">Upload Documents with instant insights</h1>
        <p className="support-line">
          Upload your files, let AI-powered text recognition do the work, and
          transform scanned content into editable, searchable text in seconds.
        </p>
      </div>
      <div className="uploadSection">
        <input
          type="file"
          accept="image/png, image/jpeg, image/webp"
          ref={fileInputRef}
          hidden
          onChange={selectInputFile}
        />
        <button className="uploadImage" type="button" onClick={openFilePicker}>
          Upload Image
        </button>
        <p className="fileName">{selectedFile && selectedFile.name}</p>
      </div>
    </section>
  );
}
