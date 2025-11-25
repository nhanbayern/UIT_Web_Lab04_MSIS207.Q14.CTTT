/* Section 2: useRef Hook Demo */

import { useRef, useState, useEffect } from "react";

/**
 * FocusInput - Demonstrates useRef for DOM manipulation
 * Section 2.1: Accessing and Manipulating the DOM
 */
export const FocusInput = () => {
  const inputRef = useRef(null);

  const handleFocus = () => {
    // Access the DOM node via .current and call browser API
    inputRef.current.focus();
  };

  return (
    <div className="focus-input">
      <h3>DOM Manipulation with useRef</h3>
      <input
        ref={inputRef}
        type="text"
        placeholder="Click button to focus me"
      />
      <button onClick={handleFocus}>Focus Input</button>
    </div>
  );
};

/**
 * Stopwatch - Demonstrates useRef for mutable values
 * Section 2.2: Persisting Mutable Values Without Re-renders
 */
export const Stopwatch = () => {
  const [time, setTime] = useState(0);
  const intervalRef = useRef(null);

  const handleStart = () => {
    if (intervalRef.current) return; // Already running

    intervalRef.current = setInterval(() => {
      setTime((prevTime) => prevTime + 1);
    }, 1000);
  };

  const handleStop = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  const handleReset = () => {
    handleStop();
    setTime(0);
  };

  return (
    <div className="stopwatch">
      <h3>Stopwatch: {time}s</h3>
      <p>
        <small>
          intervalRef is used to store the interval ID without causing
          re-renders
        </small>
      </p>
      <button onClick={handleStart}>Start</button>
      <button onClick={handleStop}>Stop</button>
      <button onClick={handleReset}>Reset</button>
    </div>
  );
};

/**
 * MouseTracker - Demonstrates useRef for high-frequency updates
 * Shows why useRef is better than useState for performance
 */
export const MouseTracker = () => {
  const [renderCount, setRenderCount] = useState(0);
  const mousePositionRef = useRef({ x: 0, y: 0 });
  const displayPositionRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Update ref without causing re-render
      mousePositionRef.current = { x: e.clientX, y: e.clientY };

      // Update DOM directly (better performance than state update)
      if (displayPositionRef.current) {
        displayPositionRef.current.textContent = `Mouse: (${e.clientX}, ${e.clientY})`;
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="mouse-tracker">
      <h3>Mouse Tracker (useRef for Performance)</h3>
      <div ref={displayPositionRef}>Move your mouse...</div>
      <p>Component renders: {renderCount}</p>
      <button onClick={() => setRenderCount((prev) => prev + 1)}>
        Force Render
      </button>
      <p>
        <small>Notice: Moving mouse doesn't increase render count!</small>
      </p>
    </div>
  );
};
