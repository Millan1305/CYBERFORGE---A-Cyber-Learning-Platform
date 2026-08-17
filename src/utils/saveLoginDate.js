import { doc, setDoc, arrayUnion } from "firebase/firestore";
import { db } from "../firebase";

export const saveLoginDate = async (user) => {
  const today = new Date().toISOString().split("T")[0];

  await setDoc(
    doc(db, "users", user.uid),
    {
      loginDates: arrayUnion(today)
    },
    { merge: true }
  );
};