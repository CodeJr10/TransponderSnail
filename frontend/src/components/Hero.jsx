import { useRef, useState } from "react";

import LoadingScreen from "./LoadingScreen";
import imageToText from "../api/ocr";

export default function Hero() {
  const fileInputRef = useRef(null);
  const [disableButton, setDisableButton] = useState(false);
  const [loadingScreen, setLoadingScreen] = useState(false);
  const [clearResult, setClearResult] = useState(true);
  const [selectedFile, setSelectedFile] = useState(null);
  const [textResult, setTextResult] = useState(null);

  function openFilePicker() {
    fileInputRef.current?.click();
  }

  async function selectInputFile(e) {
    setClearResult(false);
    const file = e.target.files[0];
    if (file === undefined) {
      return;
    }

    setDisableButton(true);
    setSelectedFile(file);
    e.target.value = "";

    try {
      setLoadingScreen(true);
      const text = await imageToText(file);
      setClearResult(true);
      setTextResult(text);
    } catch (error) {
      console.error(error);
    } finally {
      setDisableButton(false);
      setLoadingScreen(false);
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
          disabled={disableButton}
        >
          Upload Image
        </button>
        <p className="fileName">{selectedFile && selectedFile.name}</p>
      </div>

      <div className="text-section">{clearResult && textResult}</div>
      <div className="loading-screen">{loadingScreen && <LoadingScreen />}</div>
    </section>
  );
}
