import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);




// src/firebase.js میں شامل کریں
import { collection, addDoc } from "firebase/firestore";

export const seedData = async () => {
  const styles = [
    {
      name: "Turkish Style",
      description: "Elegant wrapped style with front draping",
      imageURL: "https://example.com/hijab1.jpg",
      avgRating: 4.5,
      reviewCount: 12
    },
    {
      name: "Khimar Style",
      description: "Long flowing style that covers shoulders",
      imageURL: "https://example.com/hijab2.jpg",
      avgRating: 4.2,
      reviewCount: 8
    }
  ];

  styles.forEach(async (style) => {
    await addDoc(collection(db, "styles"), style);
  });
};

// ایک بار چلائیں ڈیٹا سیڈ کرنے کے لیے
// seedData();