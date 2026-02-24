import React, { useState } from "react";
import "./App.css";
import { initializeApp } from "firebase/app";
import { getDatabase, ref, set } from "firebase/database";

/* 🔥 YOUR FIREBASE CONFIG (from ESP code) */
const firebaseConfig = {
  apiKey: "AIzaSyArYcS4HyutBeXxFsa0xfc0KXC5suAUutQ",
  authDomain: "led01-4b990.firebaseapp.com",
  databaseURL:
    "https://led01-4b990-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "led01-4b990",
  storageBucket: "led01-4b990.appspot.com",
  messagingSenderId: "000000000000",
  appId: "1:000000000000:web:000000000000"
};

/* 🔹 Initialize Firebase */
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

function App() {
  const [led1, setLed1] = useState(false);
  const [led2, setLed2] = useState(false);

  /* 🔹 Toggle LED 1 */
  const toggleLed1 = () => {
    const newState = !led1;
    setLed1(newState);
    set(ref(db, "led"), newState ? 1 : 0);
  };

  /* 🔹 Toggle LED 2 */
  const toggleLed2 = () => {
    const newState = !led2;
    setLed2(newState);
    set(ref(db, "led1"), newState ? 1 : 0);
  };

  return (
    <div className="container">
      <h1>ESP8266 Firebase LED Control</h1>

      <div className="card">
        <h2>LED 1</h2>
        <button
          className={led1 ? "on" : "off"}
          onClick={toggleLed1}
        >
          {led1 ? "TURN OFF" : "TURN ON"}
        </button>
      </div>

      <div className="card">
        <h2>LED 2</h2>
        <button
          className={led2 ? "on" : "off"}
          onClick={toggleLed2}
        >
          {led2 ? "TURN OFF" : "TURN ON"}
        </button>
      </div>
    </div>
  );
}

export default App;