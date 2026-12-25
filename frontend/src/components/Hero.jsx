import { useRef, useState } from "react";

import LoadingScreen from "./LoadingScreen";
import imageToText from "../api/ocr";

export default function Hero() {
  const fileInputRef = useRef(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [textResult, setTextResult] = useState(null);

  function openFilePicker() {
    fileInputRef.current?.click();
  }

  async function selectInputFile(e) {
    setTextResult(null);
    const file = e.target.files[0];
    if (file === undefined) {
      return;
    }

    setSelectedFile(file);
    e.target.value = "";

    try {
      setIsLoading(true);
      const text = await imageToText(file);
      setTextResult(text);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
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
        <button
          className="uploadImage"
          type="button"
          onClick={openFilePicker}
          disabled={isLoading}
        >
          Upload Image
        </button>
        <p className="fileName">{selectedFile && selectedFile.name}</p>
      </div>

      {textResult && <div className="text-section">{textResult}</div>}
      {isLoading && <div className="loading-screen">{<LoadingScreen />}</div>}
    </section>
  );
}
