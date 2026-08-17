import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import "/src/styles/attack.css";

/* ================= DATA ================= */
const attacksData = [
  { title: "Brute Force", short: "Password cracking", level: "Easy", video: "https://www.youtube.com/embed/9TRR6lHviQc" },
   { title: "SQL Injection", short: "Database attack", level: "Medium", video: "https://www.youtube.com/embed/ciNHn38EyRc" },
  { title: "Dictionary Attack", short: "Wordlist password attack", level: "Easy", video: "https://www.youtube.com/embed/7U-RbOKanYs" },
  { title: "Phishing", short: "Fake email scam", level: "Easy", video: "https://www.youtube.com/embed/3QzO8q6YJ6Y" },
  { title: "Spear Phishing", short: "Targeted phishing", level: "Medium", video: "https://www.youtube.com/embed/1L2ef1CP-yw" },
  { title: "Whaling", short: "CEO fraud attack", level: "Medium", video: "https://www.youtube.com/embed/Z6O2bYk7W9Q" },

 
  { title: "Blind SQL Injection", short: "Hidden DB attack", level: "Hard", video: "https://www.youtube.com/embed/8s5z3yE8z7k" },
  { title: "XSS", short: "Script injection", level: "Medium", video: "https://www.youtube.com/embed/EoaDgUgS6QA" },
  { title: "Stored XSS", short: "Persistent script attack", level: "Hard", video: "https://www.youtube.com/embed/zv0kZKC6GAM" },
  { title: "DOM XSS", short: "Client-side attack", level: "Hard", video: "https://www.youtube.com/embed/lG7Uxts9SXs" },

  { title: "CSRF", short: "Unauthorized request", level: "Medium", video: "https://www.youtube.com/embed/2NfJ6k8e2kA" },
  { title: "Clickjacking", short: "UI redress attack", level: "Medium", video: "https://www.youtube.com/embed/3mkqQ3k7k7k" },
  { title: "Session Hijacking", short: "Session theft", level: "Medium", video: "https://www.youtube.com/embed/fL9l1nQf3qE" },
  { title: "Man-in-the-Middle", short: "Intercept communication", level: "Medium", video: "https://www.youtube.com/embed/Dg4Jt1sF2vY" },
  { title: "Replay Attack", short: "Repeated transmission", level: "Hard", video: "https://www.youtube.com/embed/e8zZp3r0ZkM" },

  { title: "DNS Spoofing", short: "Fake DNS response", level: "Hard", video: "https://www.youtube.com/embed/zF6m8F9vZ8g" },
  { title: "ARP Poisoning", short: "Network spoofing", level: "Hard", video: "https://www.youtube.com/embed/0kM1P8kH5kE" },
  { title: "DDoS", short: "Traffic flood attack", level: "Medium", video: "https://www.youtube.com/embed/0r4tL5nFv9g" },
  { title: "DoS", short: "Service disruption", level: "Easy", video: "https://www.youtube.com/embed/lk2r7s0k0kA" },
  { title: "Botnet Attack", short: "Zombie network", level: "Hard", video: "https://www.youtube.com/embed/4nF6Fh3l6uE" },

  { title: "Ransomware", short: "File encryption attack", level: "Medium", video: "https://www.youtube.com/embed/1kK3lK9V6lY" },
  { title: "Trojan Horse", short: "Malicious software", level: "Easy", video: "https://www.youtube.com/embed/6vJ0xU9d9Xg" },
  { title: "Spyware", short: "Steals data", level: "Easy", video: "https://www.youtube.com/embed/0Xk8gZ5k8XQ" },
  { title: "Adware", short: "Unwanted ads", level: "Easy", video: "https://www.youtube.com/embed/3F4l9F4kF0Y" },
  { title: "Rootkit", short: "Hidden access", level: "Hard", video: "https://www.youtube.com/embed/2k3k5l8f0kM" },

  { title: "Keylogger", short: "Records keystrokes", level: "Medium", video: "https://www.youtube.com/embed/9Xk9v0F0k8Y" },
  { title: "Zero-Day Attack", short: "Unknown exploit", level: "Hard", video: "https://www.youtube.com/embed/3k9lF0lF0kM" },
  { title: "Privilege Escalation", short: "Gain higher access", level: "Hard", video: "https://www.youtube.com/embed/6k8lF0kF0kM" },
  { title: "Backdoor Attack", short: "Hidden entry", level: "Medium", video: "https://www.youtube.com/embed/8k0F0kF0kF0" },
  { title: "Credential Stuffing", short: "Reuse passwords", level: "Medium", video: "https://www.youtube.com/embed/7kF0kF0kF0k" },

  { title: "Watering Hole", short: "Compromised site", level: "Hard", video: "https://www.youtube.com/embed/0kF0kF0kF0k" },
  { title: "Drive-by Download", short: "Auto malware install", level: "Medium", video: "https://www.youtube.com/embed/9kF0kF0kF0k" },
  { title: "Malvertising", short: "Malicious ads", level: "Medium", video: "https://www.youtube.com/embed/8kF0kF0kF0k" },
  { title: "Evil Twin Attack", short: "Fake WiFi", level: "Hard", video: "https://www.youtube.com/embed/7kF0kF0kF0k" },
  { title: "Sniffing Attack", short: "Packet capture", level: "Medium", video: "https://www.youtube.com/embed/6kF0kF0kF0k" },

  { title: "Password Spraying", short: "Common passwords", level: "Medium", video: "https://www.youtube.com/embed/5kF0kF0kF0k" },
  { title: "Insider Threat", short: "Internal attack", level: "Hard", video: "https://www.youtube.com/embed/4kF0kF0kF0k" },
  { title: "Data Exfiltration", short: "Data theft", level: "Hard", video: "https://www.youtube.com/embed/3kF0kF0kF0k" },
  { title: "Cryptojacking", short: "Crypto mining malware", level: "Medium", video: "https://www.youtube.com/embed/2kF0kF0kF0k" },
  { title: "File Inclusion", short: "Remote file attack", level: "Hard", video: "https://www.youtube.com/embed/1kF0kF0kF0k" },

  { title: "Command Injection", short: "Execute system commands", level: "Hard", video: "https://www.youtube.com/embed/0kF0kF0kF0k" },
  { title: "Buffer Overflow", short: "Memory exploit", level: "Hard", video: "https://www.youtube.com/embed/9kF0kF0kF0k" },
  { title: "Race Condition", short: "Timing attack", level: "Hard", video: "https://www.youtube.com/embed/8kF0kF0kF0k" },
  { title: "Logic Bomb", short: "Triggered malware", level: "Medium", video: "https://www.youtube.com/embed/7kF0kF0kF0k" },
  { title: "Supply Chain Attack", short: "Third-party compromise", level: "Hard", video: "https://www.youtube.com/embed/6kF0kF0kF0k" },

  { title: "Session Fixation", short: "Fix session ID", level: "Medium", video: "https://www.youtube.com/embed/5kF0kF0kF0k" },
  { title: "DNS Tunneling", short: "Data via DNS", level: "Hard", video: "https://www.youtube.com/embed/4kF0kF0kF0k" },
  { title: "Email Spoofing", short: "Fake sender", level: "Easy", video: "https://www.youtube.com/embed/3kF0kF0kF0k" },
  { title: "Typosquatting", short: "Fake domains", level: "Easy", video: "https://www.youtube.com/embed/2kF0kF0kF0k" },
  { title: "Social Engineering", short: "Human manipulation", level: "Easy", video: "https://www.youtube.com/embed/1kF0kF0kF0k" }
];

export default function AttackPage() {

  /* ================= STATES ================= */
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState(attacksData);

  const [currentAttack, setCurrentAttack] = useState(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const [labOpen, setLabOpen] = useState(false);

  const [step, setStep] = useState(1);
  const [output, setOutput] = useState("Waiting for input...");
  const [isSuccess, setIsSuccess] = useState(false);
  const [explanation, setExplanation] = useState("");

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  /* ================= BRUTE FORCE STATES ================= */
  const [bfStep, setBfStep] = useState(1);
  const [bfInput, setBfInput] = useState("");
  const [bfHistory, setBfHistory] = useState([]);

  /* ================= EFFECT ================= */
  useEffect(() => {
    document.body.classList.toggle("panel-open", panelOpen);
  }, [panelOpen]);

  useEffect(() => {
    setFiltered(
      attacksData.filter(a =>
        a.title.toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search]);

  /* CTRL + S SAVE */
  useEffect(() => {
    const handleKey = (e) => {
      if (bfStep === 2 && e.ctrlKey && e.key === "s") {
        e.preventDefault();
        setBfHistory(prev => [...prev, "Hash saved to file"]);
        setBfStep(3);
        setBfInput("");
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [bfStep]);

  /* ================= PANEL ================= */
  const openPanel = (attack) => {
    setCurrentAttack(attack);
    setPanelOpen(true);
  };

  const closePanel = () => setPanelOpen(false);

  /* ================= LAB ================= */
  const openLab = () => {
    setLabOpen(true);

    setStep(1);
    setOutput("Waiting for input...");
    setExplanation("");
    setIsSuccess(false);
    setUsername("");
    setPassword("");

    setBfStep(1);
    setBfInput("");
    setBfHistory([]);
  };

  const closeLab = () => setLabOpen(false);

  /* ================= SQL ================= */
  const getStepText = () => {
    if (step === 1) return "Step 1: Try normal login (admin/admin)";
    if (step === 2) return "Step 2: Try SQL Injection → ' OR '1'='1";
    if (step === 3) return "Step 3: Exploit successful 🎉";
  };

  const handleLogin = () => {
    if (step === 1) {
      setOutput("❌ Normal login failed");
      setStep(2);
    } 
    else if (step === 2 && password.includes("' OR '1'='1")) {
      setIsSuccess(true);
      setStep(3);
      setOutput("🎉 Exploit Successful!\nAccess Granted");
    } 
    else {
      setOutput("❌ Try again");
    }
  };

  /* ================= BRUTE FORCE ================= */
  const handleBFCommand = () => {
    let command = bfInput.trim();

    setBfHistory(prev => [...prev, `kali@kali:~$ ${command}`]);

    if (bfStep === 1) {
      if (command === "nano hash.txt") {
        setBfHistory(prev => [...prev, "[nano editor opened]"]);
        setBfStep(2);
      } else {
        setBfHistory(prev => [...prev, "command not found"]);
      }
    }

    else if (bfStep === 3) {
      if (command === "john --format=raw-md5 hash.txt") {
        setBfHistory(prev => [
          ...prev,
          "Loaded 1 password hash (MD5)",
          "Cracking...",
          "password (admin)"
        ]);
        setBfStep(4);
      } else {
        setBfHistory(prev => [...prev, "Invalid command"]);
      }
    }

    else if (bfStep === 4) {
      if (command === "john --show hash.txt") {
        setBfHistory(prev => [
          ...prev,
          "admin:password",
          "1 password cracked"
        ]);
        setBfStep(5);
      } else {
        setBfHistory(prev => [...prev, "Use correct show command"]);
      }
    }

    setBfInput("");
  };

  /* ================= UI ================= */
  return (
    <div className="attack-page">

      <header className="header">
        <h1>Attack Intelligence</h1>
        <p>Explore real-world cyber attacks</p>
        <div className="nav-right">
          <Link to="/main">Home</Link>
        </div>
      </header>

 <SearchBar search={search} setSearch={setSearch} />

      <div className="grid">
        {filtered.map((a, i) => (
          <div key={i} className="attack-card" onClick={() => openPanel(a)}>
            <h3>{a.title}</h3>
            <p>{a.short}</p>
            <span className="badge">{a.level}</span>
          </div>
        ))}
      </div>

      <div className="side-panel">
        {panelOpen && currentAttack && (
          <>
            <div className="panel-header">
              <h2>{currentAttack.title}</h2>
              <button className="close-btn" onClick={closePanel}>✕</button>
            </div>

            <div className="panel-content">
              <iframe src={currentAttack.video} title="video" />
              <button className="try-btn" onClick={openLab}>Try Now</button>
            </div>
          </>
        )}
      </div>

      {labOpen && (
        <div className="lab-panel open">

          <div className="lab-header">
            <h3>
              {currentAttack.title === "Brute Force"
                ? "Brute Force Lab"
                : "SQL Injection Lab"}
            </h3>
            <button className="close-btn" onClick={closeLab}>✕</button>
          </div>

          <div className="lab-body">

            {currentAttack.title !== "Brute Force" && (
              <>
                <p className="step">{getStepText()}</p>

                <input
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />

                <input
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />

                <button onClick={handleLogin}>Login</button>

                <pre className={`lab-output ${isSuccess ? "success" : ""}`}>
                  {output}
                </pre>
              </>
            )}

            {currentAttack.title === "Brute Force" && (
  <>
    {/* STEP TEXT */}
    <p className="step">
      Step {bfStep}:
      {bfStep === 1 && " Create hash file using nano"}
      {bfStep === 2 && " Paste hash & save"}
      {bfStep === 3 && " Run John the Ripper"}
      {bfStep === 4 && " Show cracked password"}
      {bfStep === 5 && " Completed 🎉"}
    </p>

    <div className="terminal-box">

      {/* HEADER */}
      <div className="terminal-header">kali@kali:~$</div>

      {/* INFO */}
      <div>Target : admin</div>
      <div>Hash Type : MD5</div>
      <div>
        Hash :
        <span className="hash">
          5f4dcc3b5aa765d61d8327deb882cf99
        </span>
      </div>

      <br />

      {/* GUIDE (COMMAND SHOW) */}
      {bfStep === 1 && (
        <div className="guide">
          👉 Run: <span className="cmd">nano hash.txt</span>
        </div>
      )}

      {bfStep === 3 && (
        <div className="guide">
          👉 Run: <span className="cmd">john --format=raw-md5 hash.txt</span>
        </div>
      )}

      {bfStep === 4 && (
        <div className="guide">
          👉 Run: <span className="cmd">john --show hash.txt</span>
        </div>
      )}

      <br />

      {/* TERMINAL HISTORY */}
      {bfHistory.map((line, i) => (
        <div key={i}>{line}</div>
      ))}

      {/* NANO EDITOR */}
      {bfStep === 2 && (
        <div className="nano-editor">
          <div className="nano-header">GNU nano - hash.txt</div>

          <textarea
            placeholder="Paste hash here..."
            value={bfInput}
            onChange={(e) => setBfInput(e.target.value)}
          />

          <div className="nano-footer">
            Press Ctrl + S to save
          </div>
        </div>
      )}

      {/* TERMINAL INPUT */}
      {bfStep !== 2 && bfStep !== 5 && (
        <div className="terminal-input">
          <span>kali@kali:~$ </span>
          <input
            value={bfInput}
            onChange={(e) => setBfInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleBFCommand();
            }}
          />
        </div>
      )}

      {/* SUCCESS */}
      {bfStep === 5 && (
        <div className="success-text">
          🎉 Password Cracked → password
        </div>
      )}

    </div>
  </>
)}
{/* ===== EXPLANATION ===== */}
{bfStep >= 2 && (
  <div className="explanation-box">

    <h4>💡 Explanation</h4>

    {bfStep === 2 && (
      <p>
        Nano editor is used to create and edit files.
        Here we store the hash inside <b>hash.txt</b> so that tools can read it.
      </p>
    )}

    {bfStep === 3 && (
      <p>
        John the Ripper is a password cracking tool.
        It applies a <b>dictionary attack</b> and converts words into hashes
        to match with the given hash.
      </p>
    )}

    {bfStep === 4 && (
      <p>
        The <b>--show</b> command displays cracked passwords.
        Now we can see the real password behind the hash.
      </p>
    )}

    {bfStep === 5 && (
      <p>
        Password cracked successfully because:
        <br />• MD5 is weak
        <br />• No salting used
        <br />• Password exists in wordlist
      </p>
    )}

  </div>
)}

          </div>
        </div>
      )}

    </div>
  );
}