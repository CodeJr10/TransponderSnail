import { useEffect, useRef, useState } from "react";

import LoadingScreen from "./LoadingScreen";
import imageToText from "../api/ocr";
function PauseIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className="size-2"
      width={40}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M14.25 9v6m-4.5 0V9M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
      />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth="1.5"
      stroke="currentColor"
      className="size-2"
      width={40}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.91 11.672a.375.375 0 0 1 0 .656l-5.603 3.113a.375.375 0 0 1-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112Z"
      />
    </svg>
  );
}

export default function Hero() {
  const fileInputRef = useRef(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [textResult, setTextResult] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);
  // const [isPaused, setIsPaused] = useState(false);
  // const [showButton, setShowButton] = useState(false);
  const [speechState, setSpeechState] = useState("idle"); // "idle" || "speaking" || "paused"
  const synth = window.speechSynthesis;
  const utteranceRef = useRef(null);

  useEffect(() => {
    return () => window.speechSynthesis.cancel();
  }, []);
  // open file explorer
  function openFilePicker() {
    fileInputRef.current?.click();
  }

  // select file from the file explorer & display ocr text
  async function selectInputFile(e) {
    const file = e.target.files[0];
    if (file === undefined) {
      return;
    }
    setTextResult(null);
    setErrorMessage(null);

    setSelectedFile(file);
    e.target.value = "";
    stopReading();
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
  function stopReading() {
    utteranceRef.current = null;
    synth.cancel();
    setSpeechState("idle");
  }

  // read ocr text using speechSynthesis
  function readText() {
    if (!textResult) return;

    stopReading();
    synth.resume();

    const utterance = new SpeechSynthesisUtterance(textResult);
    utteranceRef.current = utterance;

    const finish = () => {
      if (utteranceRef.current === utterance) {
        setSpeechState("idle");
      }
    };

    utterance.onend = finish;
    utterance.onerror = finish;

    synth.speak(utterance);
    setSpeechState("speaking");
  }

  // pause ocr text speech
  function togglePause() {
    if (speechState === "speaking") {
      synth.pause();
      setSpeechState("paused");
    } else if (speechState === "paused") {
      synth.resume();
      setSpeechState("speaking");
    }
  }

  // DOM content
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
      {speechState !== "idle" && (
        <>
          <button
            className="pause-read"
            type="button"
            onClick={togglePause}
            aria-label={
              speechState === "paused" ? "Resume reading" : "Pause reading"
            }
          >
            {speechState === "paused" ? <PlayIcon /> : <PauseIcon />}
          </button>
          <button className="stop-read" type="button" onClick={stopReading}>
            Stop
          </button>
        </>
      )}
    </section>
  );
}
