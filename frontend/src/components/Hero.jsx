import { useRef } from "react";

export default function Hero() {
  const fileInputRef = useRef(null);
  console.log(fileInputRef);

  // const readFileInput = function () {};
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
          className=""
          accept="image/png, image/jpeg, image/webp"
          ref={fileInputRef}
        />
        <button className="uploadImage">Upload Image</button>
      </div>
    </section>
  );
}
