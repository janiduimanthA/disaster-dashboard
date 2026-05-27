import { initializeApp } from "firebase/app";

import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyBP1wZ9gtzEsaODCwI-XzUn8JIXmYTQsmQ",

  authDomain: "disaster-ai-system-abc5b.firebaseapp.com",

  databaseURL:
    "https://disaster-ai-system-abc5b-default-rtdb.asia-southeast1.firebasedatabase.app",

  projectId: "disaster-ai-system-abc5b",

  storageBucket: "disaster-ai-system-abc5b.firebasestorage.app",

  messagingSenderId: "301975800446",

  appId: "1:301975800446:web:d2d8de340f9f8c8c17a62f",
};

const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);