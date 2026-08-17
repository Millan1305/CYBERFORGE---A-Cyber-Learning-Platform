import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";

export const createUserIfNotExists = async (user) => {
  if (!user) return;

  const userRef = doc(db, "users", user.uid);
  const userSnap = await getDoc(userRef);

  // अगर user already exist करता है
  if (userSnap.exists()) return;

  // 🔥 Create user document
  await setDoc(userRef, {
    name: user.displayName || "Student",
    email: user.email,
    profilePic: "https://cdn-icons-png.flaticon.com/512/149/149071.png",
    streak: 0,
    lastActive: serverTimestamp(),
    enrolledModules: []
  });

  // 🔥 Create default progress
  await setDoc(doc(db, "users", user.uid, "progress", "os"), {
    completedChapters: 0,
    totalChapters: 10
  });
};