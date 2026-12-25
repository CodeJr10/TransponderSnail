import { useRef, useState } from "react";

import LoadingScreen from "./LoadingScreen";
import imageToText from "../api/ocr";

export default function Hero() {
  const fileInputRef = useRef(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [textResult, setTextResult] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  // const synthIsActive = true;

  function openFilePicker() {
    fileInputRef.current?.click();
  }
  const synth = window.speechSynthesis;

  async function selectInputFile(e) {
    const file = e.target.files[0];
    if (file === undefined) {
      return;
    }
    setTextResult(null);
    setErrorMessage(null);

    setSelectedFile(file);
    e.target.value = "";
    synth.cancel();

    try {
      setIsLoading(true);
      const text = await imageToText(file);
      setTextResult(text);
    } catch (error) {
      console.error(error);
      setErrorMessage(error.message);
    } finally {
      setIsLoading(false);
    }
  }
  function readText() {
    if (textResult) {
      synth.cancel();

      const utterance = new SpeechSynthesisUtterance(textResult);

      synth.speak(utterance);
    }
  }

  function pauseRead() {
    if (synth.speaking) {
      synth.pause();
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
      {isLoading && <div className="loading-screen">{<LoadingScreen />}</div>}

      {errorMessage && (
        <div className="error-message" role="alert">
          {errorMessage}
        </div>
      )}

      {textResult && <div className="text-section">{textResult}</div>}
      {textResult && (
        <button className="read-aloud" type="button" onClick={readText}>
          Read-aloud
        </button>
      )}
      {textResult && (
        <button className="pause-read" type="button" onClick={pauseRead}>
          Pause-read
        </button>
      )}
    </section>
  );
}
