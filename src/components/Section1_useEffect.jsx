/* Section 1: useEffect Hook Demo */

import { useState, useEffect } from "react";

/**
 * ChatRoom - Demonstrates useEffect with setup and cleanup
 * Shows synchronization with external system (simulated chat server)
 */
export const ChatRoom = ({ roomId }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    console.log(`🔌 Connecting to room: ${roomId}`);

    // Setup: Connect to chat room (simulated)
    const connection = {
      connect() {
        setIsConnected(true);
        console.log(`✅ Connected to ${roomId}`);
      },
      disconnect() {
        setIsConnected(false);
        console.log(`❌ Disconnected from ${roomId}`);
      },
    };

    connection.connect();

    // Cleanup: Disconnect when component unmounts or roomId changes
    return () => {
      connection.disconnect();
    };
  }, [roomId]); // Re-run when roomId changes

  return (
    <div className="chat-room">
      <h3>Chat Room: {roomId}</h3>
      <p>Status: {isConnected ? "🟢 Connected" : "🔴 Disconnected"}</p>
      <div className="messages">
        {messages.map((msg, i) => (
          <div key={i}>{msg}</div>
        ))}
      </div>
    </div>
  );
};

/**
 * Timer - Demonstrates useEffect with setInterval cleanup
 */
export const Timer = () => {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let intervalId = null;

    if (isRunning) {
      intervalId = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    // Cleanup: Clear interval on unmount or when isRunning changes
    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [isRunning]);

  return (
    <div className="timer">
      <h3>Timer: {seconds}s</h3>
      <button onClick={() => setIsRunning(!isRunning)}>
        {isRunning ? "Pause" : "Start"}
      </button>
      <button onClick={() => setSeconds(0)}>Reset</button>
    </div>
  );
};
