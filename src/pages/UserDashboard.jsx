import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "/src/styles/dashboard.css";

import {
  FaSignOutAlt,
  FaKey,
  FaQuestionCircle,
  FaCommentDots,
  FaTimes,
} from "react-icons/fa";

import CalendarHeatmap from "react-calendar-heatmap";
import "react-calendar-heatmap/dist/styles.css";

import { auth, db, storage } from "../firebase";
import { doc, getDoc, updateDoc, setDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { EmailAuthProvider, reauthenticateWithCredential, updatePassword } from "firebase/auth";

const UserDashboard = () => {
  const navigate = useNavigate();

  const user = auth.currentUser;

  // 🔹 User data
  const [userData, setUserData] = useState({
    name: "User Name",
    profilePic: "",
    loginDates: [],
    about: "",
  });

  // 🔹 Feedback modal
  const [feedbackModalOpen, setFeedbackModalOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [feedbackMsg, setFeedbackMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // 🔹 Help modal
  const [helpModalOpen, setHelpModalOpen] = useState(false);

  // 🔹 Change Password modal
  const [changePassModalOpen, setChangePassModalOpen] = useState(false);
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passError, setPassError] = useState("");
  const [passSuccess, setPassSuccess] = useState("");

  // 🔹 Greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    if (hour < 21) return "Good Evening";
    return "Good Night";
  };

  // 🔹 Fetch user data
  useEffect(() => {
    const fetchUser = async () => {
      if (!user) return;
      const docRef = doc(db, "users", user.uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        setUserData({
          name: data.name || user.displayName || user.email,
          profilePic: data.profilePic || "",
          loginDates: data.loginDates || [],
          about: data.about || "Write something about yourself...",
        });
      } else {
        setUserData({
          name: user.displayName || user.email,
          profilePic: user.photoURL || "",
          loginDates: [],
          about: "",
        });
      }
    };
    fetchUser();
  }, [user]);

  // 🔹 Upload Profile Image
  // 🔥 Upload Profile Image (fixed)
const handleImageChange = async (e) => {
  const file = e.target.files[0];
  if (!file || !user) return;

  try {
    // Create a unique storage reference to avoid caching issues
    const storageRef = ref(storage, `profileImages/${user.uid}_${Date.now()}.jpg`);

    // Upload the file
    await uploadBytes(storageRef, file);

    // Get the download URL
    const downloadURL = await getDownloadURL(storageRef);

    // Save the new profilePic URL in Firestore
    await setDoc(
      doc(db, "users", user.uid),
      { profilePic: downloadURL },
      { merge: true }
    );

    // Update local state
    setUserData((prev) => ({
      ...prev,
      profilePic: downloadURL,
    }));

  } catch (err) {
    console.error("Profile image upload failed:", err);
    alert("Failed to upload profile image. Make sure your Firebase Storage rules allow write/read.");
  }
};

  // 🔹 Change Name
  const handleNameChange = async () => {
    const newName = prompt("Enter new name:");
    if (!newName || !user) return;
    await updateDoc(doc(db, "users", user.uid), { name: newName });
    setUserData((prev) => ({ ...prev, name: newName }));
  };

  // 🔹 About Me
  const handleAboutChange = async () => {
    const newAbout = prompt("Update your About Me:");
    if (!newAbout || !user) return;
    await setDoc(doc(db, "users", user.uid), { about: newAbout }, { merge: true });
    setUserData((prev) => ({ ...prev, about: newAbout }));
  };

  // 🔹 Feedback Submit
  const handleFeedbackSubmit = async () => {
    if (!user) return;
    try {
      await setDoc(doc(db, "feedbacks", user.uid + "_" + Date.now()), {
        userId: user.uid,
        rating,
        message: feedbackMsg,
        createdAt: new Date().toISOString(),
      });
      setSubmitted(true);
      setRating(0);
      setFeedbackMsg("");
      setTimeout(() => setSubmitted(false), 3000);
      setFeedbackModalOpen(false);
    } catch (err) {
      console.error(err);
      alert("Failed to submit feedback");
    }
  };

  // 🔹 Change Password
  const handleChangePassword = async () => {
    setPassError("");
    setPassSuccess("");

    if (!oldPassword || !newPassword || !confirmPassword) {
      setPassError("Please fill all fields.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPassError("New passwords do not match.");
      return;
    }

    try {
      const credential = EmailAuthProvider.credential(user.email, oldPassword);
      await reauthenticateWithCredential(user, credential);
      await updatePassword(user, newPassword);

      setPassSuccess("✅ Password changed successfully!");
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");

      setTimeout(() => setChangePassModalOpen(false), 2000);
    } catch (err) {
      console.error(err);
      setPassError("❌ Failed to change password. " + err.message);
    }
  };

  return (
    <div className="dashboard-wrapper">
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          <img src="../src/assets/logo.png" alt="logo" className="logo-img" />
          <span className="logo-text">CYBERFORGE</span>
        </div>
        <div className="nav-links">
          <button onClick={() => navigate("/main")}>← back</button>
        </div>
      </nav>

      {/* Main Layout */}
      <div className="dashboard-container">
        {/* Sidebar */}
        <div className="left-panel">
          <div className="profile-section">
            <label htmlFor="upload-img">
              <img
                src={userData.profilePic || "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
                alt="profile"
                className="profile-img"
              />
            </label>
            <input type="file" id="upload-img" hidden onChange={handleImageChange} />
            <div className="user-text">
              <h2 className="greeting">{getGreeting()} 👋</h2>
              <h3 className="username" onClick={handleNameChange}>{userData.name}</h3>
            </div>
          </div>

          {/* Sidebar Menu */}
          <div className="sidebar-menu">
            <button onClick={() => setFeedbackModalOpen(true)}>
              <FaCommentDots /> Feedback
            </button>

            <button onClick={() => setHelpModalOpen(true)}>
              <FaQuestionCircle /> Help / Contact
            </button>

            <button onClick={() => setChangePassModalOpen(true)}>
              <FaKey /> Change Password
            </button>

           <button
  className="logout-btn"
  onClick={async () => {
    try {
      await auth.signOut();       // Sign out from Firebase
      navigate("/");         // Redirect to login page
    } catch (err) {
      console.error("Logout failed:", err);
      alert("Failed to logout. Try again!");
    }
  }}
>
  <FaSignOutAlt /> Logout
</button>
          </div>
        </div>

        {/* Right Panel */}
        <div className="right-panel">
          {/* About Me */}
          <div className="about-card">
            <div className="about-header">
              <h3>About Me</h3>
              <span className="edit-icon" onClick={handleAboutChange}>✏️</span>
            </div>
            <p className="about-text">{userData.about}</p>
          </div>

          {/* Calendar Graph */}
          <div className="graph-container">
            <CalendarHeatmap
              startDate={new Date(new Date().setMonth(new Date().getMonth() - 6))}
              endDate={new Date()}
              values={(userData.loginDates || []).map((date) => ({ date, count: 1 }))}
              classForValue={(value) => (!value ? "color-empty" : "color-filled")}
            />
          </div>
        </div>
      </div>

      {/* Feedback Modal */}
      {feedbackModalOpen && (
        <div className="feedback-modal-overlay">
          <div className="feedback-modal">
            <div className="modal-header">
              <h2>🚀 Your Feedback</h2>
              <button className="close-btn" onClick={() => setFeedbackModalOpen(false)}>
                <FaTimes />
              </button>
            </div>
            <p>How was your experience on CyberForge?</p>

            <div className="emoji-rating">
              {[1, 2, 3, 4, 5].map((val) => (
                <span
                  key={val}
                  className={rating === val ? "active" : ""}
                  onClick={() => setRating(val)}
                >
                  {["😡", "😕", "😐", "🙂", "🤩"][val - 1]}
                </span>
              ))}
            </div>

            <textarea
              placeholder="Write a short message..."
              maxLength="200"
              value={feedbackMsg}
              onChange={(e) => setFeedbackMsg(e.target.value)}
            />

            <button className="submit-btn" onClick={handleFeedbackSubmit}>
              Submit Feedback
            </button>

            {submitted && <p className="thank-you">🛡 Thanks! Your feedback helps us improve.</p>}
          </div>
        </div>
      )}

      {/* Help Modal */}
      {helpModalOpen && (
        <div className="feedback-modal-overlay">
          <div className="feedback-modal">
            <div className="modal-header">
              <h2>❓ Help / Contact</h2>
              <button className="close-btn" onClick={() => setHelpModalOpen(false)}>
                <FaTimes />
              </button>
            </div>
            <p>
              Welcome to CyberForge Help! <br />
              For support, contact us at: <strong>support@cyberforge.com</strong> <br />
              Or call: <strong>+91 12345 67890</strong>
            </p>
            <p>You can also leave feedback using the Feedback button.</p>
          </div>
        </div>
      )}

      {/* Change Password Modal */}
      {changePassModalOpen && (
        <div className="feedback-modal-overlay">
          <div className="feedback-modal">
            <div className="modal-header">
              <h2>🔑 Change Password</h2>
              <button className="close-btn" onClick={() => setChangePassModalOpen(false)}>
                <FaTimes />
              </button>
            </div>

            <input
              type="password"
              placeholder="Old Password"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
            />

            <input
              type="password"
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />

            <input
              type="password"
              placeholder="Confirm New Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />

            {passError && <p className="thank-you" style={{ color: "red" }}>{passError}</p>}
            {passSuccess && <p className="thank-you" style={{ color: "green" }}>{passSuccess}</p>}

            <button className="submit-btn" onClick={handleChangePassword}>
              Change Password
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDashboard;