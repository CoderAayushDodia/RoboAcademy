import { useState, useEffect } from "react";
import {
  FaWhatsapp,
  FaPhone,
  FaMapMarkerAlt,
  FaUsers,
  FaChalkboardTeacher,
  FaCheckCircle,
  FaStar,
  FaBars,
  FaTimes,
  FaWifi,
  FaEye,
  FaBluetoothB,
  FaHandPaper,
  FaBrain,
  FaHome,
  FaMicrochip,
} from "react-icons/fa";
import { SiArduino, SiEspressif } from "react-icons/si";
import { MdSensors } from "react-icons/md";
import { GiCircuitry, GiRobotAntennas, GiProcessor } from "react-icons/gi";
import { IoIosAdd } from "react-icons/io";
import { BsFillCircleFill, BsLightningChargeFill } from "react-icons/bs";
import { TbDrone, TbCarCrash } from "react-icons/tb";

// ─────────────────────────────────────────────────────────────────────────────
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;900&family=Syne:wght@400;500;600;700&family=JetBrains+Mono:wght@300;400;500&display=swap');

  :root {
    --cyan:#00e5ff; --amber:#ffab00; --green:#25d366;
    --bg:#030712; --bg2:#060d1a; --bg3:#0a1628;
    --text:#e2e8f0; --muted:#64748b;
  }
  *{box-sizing:border-box;margin:0;padding:0;}
  html{scroll-behavior:smooth;}
  body{background:var(--bg);color:var(--text);font-family:'Syne',sans-serif;overflow-x:hidden;}
  ::-webkit-scrollbar{width:4px;}
  ::-webkit-scrollbar-track{background:var(--bg);}
  ::-webkit-scrollbar-thumb{background:var(--cyan);border-radius:2px;}

  .grid-bg{
    background-image:
      linear-gradient(rgba(0,229,255,0.04) 1px,transparent 1px),
      linear-gradient(90deg,rgba(0,229,255,0.04) 1px,transparent 1px);
    background-size:40px 40px;
  }
  .glow-cyan {box-shadow:0 0 30px rgba(0,229,255,.25),0 0 60px rgba(0,229,255,.1);}
  .glow-amber{box-shadow:0 0 30px rgba(255,171,0,.3), 0 0 60px rgba(255,171,0,.1);}
  .glow-green{box-shadow:0 0 30px rgba(37,211,102,.35),0 0 60px rgba(37,211,102,.15);}
  .text-cyan {color:var(--cyan);}
  .text-amber{color:var(--amber);}
  .text-glow-cyan {text-shadow:0 0 20px rgba(0,229,255,.6),0 0 40px rgba(0,229,255,.3);}

  .font-orb {font-family:'Orbitron',monospace;}
  .font-mono{font-family:'JetBrains Mono',monospace;}

  /* Scanline overlay */
  .scanline{position:relative;}
  .scanline::after{
    content:'';position:absolute;inset:0;pointer-events:none;
    background:repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,.07) 2px,rgba(0,0,0,.07) 4px);
  }

  /* Gradient border card — uses outline trick, NO pseudo that covers content */
  .grad-card{
    background:var(--bg3);
    border:1px solid rgba(0,229,255,.18);
    border-radius:10px;
    position:relative;
    transition:transform .3s,box-shadow .3s,border-color .3s;
  }
  .grad-card:hover{
    transform:translateY(-6px);
    box-shadow:0 20px 60px rgba(0,229,255,.15);
    border-color:rgba(0,229,255,.45);
  }
  .grad-card-amber{border-color:rgba(255,171,0,.18);}
  .grad-card-amber:hover{border-color:rgba(255,171,0,.45);box-shadow:0 20px 60px rgba(255,171,0,.12);}

  /* Enroll card */
  .enroll-card{
    background:var(--bg3);
    border:1px solid rgba(0,229,255,.2);
    border-radius:16px;
  }

  /* Animations */
  @keyframes float{0%,100%{transform:translateY(0);}50%{transform:translateY(-12px);}}
  .float-anim{animation:float 4s ease-in-out infinite;}

  @keyframes ticker{0%{transform:translateX(0);}100%{transform:translateX(-50%);}}
  .ticker-inner{animation:ticker 22s linear infinite;}

  @keyframes fadeInUp{from{opacity:0;transform:translateY(28px);}to{opacity:1;transform:translateY(0);}}

  @keyframes dash{to{stroke-dashoffset:0;}}

  @keyframes rotateSlow{0%{transform:rotate(0deg);}100%{transform:rotate(360deg);}}

  @keyframes pulse-ring{0%{transform:scale(1);opacity:.5;}100%{transform:scale(1.7);opacity:0;}}
  .pulse-ring{animation:pulse-ring 2.4s ease-out infinite;}

  @keyframes wa-pulse{0%,100%{box-shadow:0 0 0 0 rgba(37,211,102,.5);}70%{box-shadow:0 0 0 14px rgba(37,211,102,0);}}

  /* Buttons */
  .btn-wa{
    display:inline-flex;align-items:center;gap:10px;
    background:linear-gradient(135deg,#25d366,#128c5e);
    color:#fff;font-family:'Orbitron',monospace;font-weight:700;
    font-size:12px;letter-spacing:2px;text-transform:uppercase;
    border:none;cursor:pointer;text-decoration:none;
    transition:transform .3s,box-shadow .3s;
    animation:wa-pulse 2.5s infinite;
  }
  .btn-wa:hover{transform:translateY(-3px);box-shadow:0 12px 40px rgba(37,211,102,.45);}

  .btn-outline{
    display:inline-flex;align-items:center;gap:8px;
    background:transparent;border:1px solid var(--cyan);color:var(--cyan);
    font-family:'Orbitron',monospace;font-size:11px;letter-spacing:2px;text-transform:uppercase;
    cursor:pointer;text-decoration:none;transition:all .3s;
  }
  .btn-outline:hover{background:rgba(0,229,255,.08);box-shadow:0 0 20px rgba(0,229,255,.2);}

  .btn-primary{
    display:inline-flex;align-items:center;gap:8px;
    background:linear-gradient(135deg,var(--cyan),#0077ff);
    color:#000;font-family:'Orbitron',monospace;font-weight:700;
    font-size:12px;letter-spacing:2px;text-transform:uppercase;
    border:none;cursor:pointer;text-decoration:none;transition:all .3s;
  }
  .btn-primary:hover{transform:translateY(-2px);box-shadow:0 10px 40px rgba(0,229,255,.4);}

  /* Section label */
  .sec-label{font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:4px;text-transform:uppercase;color:var(--cyan);}

  /* Level tag */
  .tag{font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:1.5px;text-transform:uppercase;padding:3px 10px;border-radius:2px;}

  /* FAQ */
  .faq-body{max-height:0;overflow:hidden;transition:max-height .4s ease;}
  .faq-body.open{max-height:300px;}

  /* Cyber divider */
  .divider{height:1px;background:linear-gradient(90deg,transparent,var(--cyan),transparent);opacity:.2;}

  /* Float buttons */
  .float-btn{
    position:fixed;width:52px;height:52px;border-radius:50%;
    display:flex;align-items:center;justify-content:center;
    cursor:pointer;z-index:999;text-decoration:none;transition:transform .3s;
  }
  .float-btn:hover{transform:scale(1.12);}

  /* Nav link */
  .nav-link{
    font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:2px;
    color:#94a3b8;text-decoration:none;text-transform:uppercase;transition:color .2s;
  }
  .nav-link:hover{color:var(--cyan);}

  /* Responsive */
  @media(max-width:768px){
    .hero-h1{font-size:2.2rem!important;}
    .hero-grid{grid-template-columns:1fr!important;}
    .hero-right{display:none!important;}
    .stats-grid{grid-template-columns:repeat(2,1fr)!important;}
    .nav-desktop{display:none!important;}
    .prog-grid{grid-template-columns:repeat(2,1fr)!important;}
    .ws-grid{grid-template-columns:1fr!important;}
    .proj-grid{grid-template-columns:repeat(2,1fr)!important;}
    .testi-grid{grid-template-columns:1fr!important;}
    .about-grid{grid-template-columns:1fr!important;}
    .enroll-grid{grid-template-columns:1fr!important;}
    .footer-grid{grid-template-columns:1fr!important;}
    .enroll-preview{display:none!important;}
  }
`;

// ─── Constants ────────────────────────────────────────────────────────────────
const WA_MSG = encodeURIComponent(
  `*Enrollment Inquiry — Techno DVP RoBo.AI Academy*\n\n` +
    `👤 Name: [Name]\n🎂 Age: [Age]\n🎓 Standard / Year: [Standard]\n📍 Location: [Location]\n\n` +
    `I'm interested in joining the academy. Please share details about upcoming batches.`,
);
const WA_ENROLL = `https://wa.me/919004949946?text=${WA_MSG}`;
const WA_GROUP = "https://chat.whatsapp.com/KXZexEjWyHZBanVWpEJMtJ";

// ─── Data ────────────────────────────────────────────────────────────────────
const PROGRAMS = [
  {
    Icon: GiRobotAntennas,
    title: "Robotics",
    desc: "From basic concepts to building real robots. Mechanics, electronics & programming unified.",
  },
  {
    Icon: GiCircuitry,
    title: "Electronics",
    desc: "Circuit making, embedded systems, Arduino programming & IoT with ESP32.",
  },
  {
    Icon: FaBrain,
    title: "AI Robotics",
    desc: "Robot vision, machine learning integration & smart automation projects.",
  },
  {
    Icon: TbDrone,
    title: "Drones",
    desc: "Complete drone engineering — from PCB circuit design to autonomous sky flight.",
  },
  {
    Icon: FaHome,
    title: "Home Automation",
    desc: "Smart home systems, mechatronics projects & industrial control automation.",
  },
];

const WORKSHOPS = [
  {
    Icon: SiArduino,
    title: "Arduino Bootcamp",
    level: "Beginner",
    desc: "Master microcontrollers from zero. Program real circuits and build your first working robot from scratch.",
    color: "#00e5ff",
  },
  {
    Icon: SiEspressif,
    title: "IoT with ESP32",
    level: "Intermediate",
    desc: "Connect devices to the internet. Build smart dashboards, sensors & cloud-linked automation systems.",
    color: "#ffab00",
  },
  {
    Icon: FaEye,
    title: "AI Robot Vision",
    level: "Advanced",
    desc: "Computer vision meets hardware. Object detection, tracking & neural networks running on a real robot.",
    color: "#b054ff",
  },
  {
    Icon: MdSensors,
    title: "Line Follower Robot",
    level: "Beginner",
    desc: "Build an autonomous robot that navigates tracks using IR sensors and PID control algorithms.",
    color: "#00e5ff",
  },
  {
    Icon: FaBluetoothB,
    title: "Bluetooth Robot",
    level: "Beginner",
    desc: "Build and control a Bluetooth-powered bot wirelessly from your smartphone in real time.",
    color: "#ffab00",
  },
  {
    Icon: TbCarCrash,
    title: "Obstacle Avoider",
    level: "Intermediate",
    desc: "Ultrasonic sensing, real-time decisions & autonomous navigation. The bot drives itself around obstacles.",
    color: "#00ff88",
  },
  {
    Icon: FaHandPaper,
    title: "Gesture Robot",
    level: "Advanced",
    desc: "Gyroscope & accelerometer gesture recognition. Control your robot's every move with hand motions alone.",
    color: "#ff6b6b",
  },
  {
    Icon: TbDrone,
    title: "Drone Circuit to Sky",
    level: "Advanced",
    desc: "Build drones from the ground up. Circuit design, motor control & autonomous flight controller programming.",
    color: "#b054ff",
  },
];

const PROJECTS = [
  {
    Icon: GiProcessor,
    title: "Smart Dustbin",
    author: "Aryan M.",
    tags: ["Arduino", "Ultrasonic"],
  },
  {
    Icon: TbDrone,
    title: "Hand Gesture Drone",
    author: "Priya S.",
    tags: ["ESP32", "Gyro", "AI"],
  },
  {
    Icon: FaEye,
    title: "Face Tracking Bot",
    author: "Rohan D.",
    tags: ["AI Vision", "Servo"],
  },
  {
    Icon: FaWifi,
    title: "Weather Station IoT",
    author: "Sneha P.",
    tags: ["ESP32", "Cloud"],
  },
  {
    Icon: GiRobotAntennas,
    title: "Maze Solving Robot",
    author: "Karan V.",
    tags: ["PID", "IR Sensors"],
  },
  {
    Icon: FaMicrochip,
    title: "Voice Controlled Car",
    author: "Meera J.",
    tags: ["Bluetooth", "Arduino"],
  },
];

const TESTIMONIALS = [
  {
    name: "Aryan Mehta",
    role: "Engineering Student",
    text: "Built my first obstacle-avoiding robot in week 2. The hands-on approach here is unlike any other institute I've tried. Absolutely game-changing.",
  },
  {
    name: "Priya Sharma",
    role: "Class 10 Student",
    text: "I never thought I'd understand IoT at my age. Now I've built a fully working smart home automation system for my own room. Mind blown!",
  },
  {
    name: "Rohan Desai",
    role: "Diploma Student",
    text: "The AI Robot Vision workshop was incredible. We built a system that detects and sorts objects in real-time using a camera and Raspberry Pi.",
  },
  {
    name: "Sneha Patil",
    role: "B.E. Electronics",
    text: "Prof. Payal's teaching style makes complex topics feel simple. The weekly projects keep you sharp and always working on something new.",
  },
];

const FAQS = [
  {
    q: "Who can join Techno DVP RoBo.AI Academy?",
    a: "Open to school students (Class 6+), diploma & engineering students. Zero prior knowledge needed — we start from absolute scratch with full guidance.",
  },
  {
    q: "When do new batches start?",
    a: "New batches commence in the first week of February every year. Message us on WhatsApp to reserve your seat for the upcoming batch.",
  },
  {
    q: "What will I actually build in workshops?",
    a: "Real, working robots you take home! Line followers, obstacle avoiders, gesture bots, drones, IoT devices & AI vision systems — all physical builds.",
  },
  {
    q: "Do I need to bring any equipment or tools?",
    a: "Nothing at all. Every component, microcontroller, sensor & tool is provided at the academy. Just bring curiosity and enthusiasm!",
  },
  {
    q: "Are there new projects every week?",
    a: "Yes! Fresh projects are uploaded weekly by different students. You'll always have new challenges, builds & learning opportunities to explore.",
  },
  {
    q: "How do I register or enquire?",
    a: "Tap the 'Enroll via WhatsApp' button — it opens a pre-filled message. Fill in your Name, Age, Standard & Location, then hit send. Simple!",
  },
];

const STATS = [
  { val: "500+", label: "Students Trained" },
  { val: "50+", label: "Projects Built" },
  { val: "8+", label: "Workshop Types" },
  { val: "100%", label: "Hands-On Learning" },
];

const LEVEL_COL = {
  Beginner: "#00ff88",
  Intermediate: "#ffab00",
  Advanced: "#ff6b6b",
};

// ─── Navbar ──────────────────────────────────────────────────────────────────
function Navbar({ scrolled }) {
  const [mob, setMob] = useState(false);
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 200,
        padding: "0 24px",
        background: scrolled ? "rgba(3,7,18,.96)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(0,229,255,.1)" : "none",
        transition: "all .4s",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 68,
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 36,
              height: 36,
              border: "2px solid #00e5ff",
              borderRadius: 6,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 0 14px rgba(0,229,255,.4)",
            }}
          >
            <BsLightningChargeFill color="#00e5ff" size={17} />
          </div>
          <div>
            <div
              className="font-orb"
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: "#00e5ff",
                letterSpacing: 1,
              }}
            >
              TECHNO DVP
            </div>
            <div
              className="font-mono"
              style={{ fontSize: 9, color: "#64748b", letterSpacing: 2 }}
            >
              RoBo.AI ACADEMY
            </div>
          </div>
        </div>

        {/* Desktop nav */}
        <div
          className="nav-desktop"
          style={{ display: "flex", gap: 28, alignItems: "center" }}
        >
          {["programs", "workshops", "projects", "about", "enroll"].map((l) => (
            <a key={l} href={`#${l}`} className="nav-link">
              {l}
            </a>
          ))}
          <a
            href={WA_ENROLL}
            target="_blank"
            rel="noreferrer"
            className="btn-wa"
            style={{ padding: "10px 18px", borderRadius: 6, fontSize: 11 }}
          >
            <FaWhatsapp size={15} /> Enroll Now
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMob(!mob)}
          style={{
            background: "none",
            border: "1px solid rgba(0,229,255,.3)",
            color: "#00e5ff",
            padding: "8px 11px",
            borderRadius: 4,
            cursor: "pointer",
            display: "none",
          }}
          className="mob-toggle"
        >
          {mob ? <FaTimes size={15} /> : <FaBars size={15} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mob && (
        <div
          style={{
            background: "rgba(6,13,26,.98)",
            borderTop: "1px solid rgba(0,229,255,.1)",
            padding: "16px 24px",
          }}
        >
          {["programs", "workshops", "projects", "about", "enroll"].map((l) => (
            <a
              key={l}
              href={`#${l}`}
              onClick={() => setMob(false)}
              className="nav-link"
              style={{
                display: "block",
                padding: "12px 0",
                borderBottom: "1px solid rgba(255,255,255,.04)",
              }}
            >
              {l}
            </a>
          ))}
          <a
            href={WA_ENROLL}
            target="_blank"
            rel="noreferrer"
            className="btn-wa"
            style={{
              marginTop: 14,
              padding: "13px 20px",
              borderRadius: 6,
              width: "100%",
              justifyContent: "center",
            }}
          >
            <FaWhatsapp size={17} /> Enroll via WhatsApp
          </a>
        </div>
      )}
      <style>{`@media(max-width:768px){.mob-toggle{display:flex!important;}}`}</style>
    </nav>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setPct((p) => (p < 78 ? p + 1 : 78)), 22);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      id="home"
      className="grid-bg scanline"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        paddingTop: 80,
      }}
    >
      {/* Glow blobs */}
      <div
        style={{
          position: "absolute",
          top: "30%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: 700,
          height: 700,
          background:
            "radial-gradient(circle,rgba(0,229,255,.07) 0%,transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "65%",
          right: "8%",
          width: 320,
          height: 320,
          background:
            "radial-gradient(circle,rgba(255,171,0,.05) 0%,transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Circuit SVG decorations */}
      <svg
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          opacity: 0.1,
          pointerEvents: "none",
        }}
        width="280"
        height="280"
        viewBox="0 0 300 300"
      >
        <path
          d="M0 150 L80 150 L80 80 L160 80 L160 200 L240 200"
          fill="none"
          stroke="#00e5ff"
          strokeWidth="1.5"
          strokeDasharray="400"
          strokeDashoffset="400"
          style={{ animation: "dash 3s ease forwards .5s" }}
        />
        <circle cx="80" cy="150" r="4" fill="#00e5ff" />
        <circle cx="160" cy="80" r="4" fill="#00e5ff" />
        <circle cx="240" cy="200" r="4" fill="#ffab00" />
      </svg>
      <svg
        style={{
          position: "absolute",
          right: 0,
          bottom: 0,
          opacity: 0.1,
          pointerEvents: "none",
        }}
        width="260"
        height="260"
        viewBox="0 0 300 300"
      >
        <path
          d="M300 100 L220 100 L220 200 L120 200 L120 100 L40 100"
          fill="none"
          stroke="#ffab00"
          strokeWidth="1.5"
          strokeDasharray="400"
          strokeDashoffset="400"
          style={{ animation: "dash 3s ease forwards 1s" }}
        />
        <circle cx="220" cy="100" r="4" fill="#00e5ff" />
        <circle cx="120" cy="200" r="4" fill="#ffab00" />
      </svg>

      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "60px 24px",
          width: "100%",
        }}
      >
        <div
          className="hero-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto",
            gap: 48,
            alignItems: "center",
          }}
        >
          {/* Left copy */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 22,
                opacity: 0,
                animation: "fadeInUp .6s ease forwards",
              }}
            >
              <BsFillCircleFill
                color="#00ff88"
                size={8}
                style={{ filter: "drop-shadow(0 0 6px #00ff88)" }}
              />
              <span className="sec-label">
                Mumbai's Premier Robotics & AI Academy
              </span>
              <div
                style={{
                  flex: 1,
                  height: 1,
                  background:
                    "linear-gradient(90deg,rgba(0,229,255,.4),transparent)",
                }}
              />
            </div>

            <h1
              className="font-orb hero-h1 text-glow-cyan"
              style={{
                fontSize: "3.8rem",
                fontWeight: 900,
                lineHeight: 1.1,
                color: "#fff",
                marginBottom: 12,
                opacity: 0,
                animation: "fadeInUp .6s ease forwards .15s",
              }}
            >
              TECHNO DVP
            </h1>
            <h1
              className="font-orb hero-h1"
              style={{
                fontSize: "3.8rem",
                fontWeight: 900,
                lineHeight: 1.1,
                background: "linear-gradient(135deg,#00e5ff,#ffab00)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                marginBottom: 22,
                opacity: 0,
                animation: "fadeInUp .6s ease forwards .25s",
              }}
            >
              RoBo.AI ACADEMY
            </h1>

            <p
              style={{
                fontSize: "1.1rem",
                color: "#94a3b8",
                lineHeight: 1.75,
                maxWidth: 560,
                marginBottom: 26,
                opacity: 0,
                animation: "fadeInUp .6s ease forwards .35s",
              }}
            >
              Hands-on robotics, electronics & AI education for kids and
              engineering students. Build real robots. Learn real skills.{" "}
              <span style={{ color: "#ffab00", fontWeight: 600 }}>
                Aim High, Aim IIT.
              </span>
            </p>

            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "8px 16px",
                background: "rgba(0,229,255,.05)",
                border: "1px solid rgba(0,229,255,.15)",
                borderRadius: 4,
                marginBottom: 34,
                opacity: 0,
                animation: "fadeInUp .6s ease forwards .42s",
              }}
            >
              <FaMapMarkerAlt color="#00e5ff" size={12} />
              <span
                className="font-mono"
                style={{ fontSize: 11, color: "#64748b", letterSpacing: 1 }}
              >
                Mahavir Nagar, Kandivali West, Mumbai
              </span>
            </div>

            <div
              style={{
                display: "flex",
                gap: 14,
                flexWrap: "wrap",
                opacity: 0,
                animation: "fadeInUp .6s ease forwards .5s",
              }}
            >
              <a
                href={WA_ENROLL}
                target="_blank"
                rel="noreferrer"
                className="btn-wa"
                style={{ padding: "14px 28px", borderRadius: 8, fontSize: 12 }}
              >
                <FaWhatsapp size={18} /> Enroll via WhatsApp
              </a>
              <a
                href={WA_GROUP}
                target="_blank"
                rel="noreferrer"
                className="btn-outline"
                style={{ padding: "14px 22px", borderRadius: 8 }}
              >
                <FaUsers size={14} /> Join WA Group
              </a>
            </div>
          </div>

          {/* Right emblem */}
          <div
            className="float-anim hero-right"
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 14,
              minWidth: 200,
            }}
          >
            <div
              style={{
                width: 220,
                height: 220,
                borderRadius: "50%",
                border: "2px solid rgba(0,229,255,.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                margin: "0 auto",
              }}
              className="glow-cyan"
            >
              <div
                style={{
                  position: "absolute",
                  inset: 8,
                  borderRadius: "50%",
                  border: "1px solid rgba(0,229,255,.12)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 18,
                  borderRadius: "50%",
                  border: "1px dashed rgba(255,171,0,.18)",
                }}
                className="pulse-ring"
              />
              <div
                style={{ textAlign: "center", position: "relative", zIndex: 1 }}
              >
                <GiRobotAntennas
                  color="#00e5ff"
                  size={64}
                  style={{ filter: "drop-shadow(0 0 16px rgba(0,229,255,.5))" }}
                />
                <div
                  className="font-orb"
                  style={{
                    fontSize: 9,
                    color: "#00e5ff",
                    letterSpacing: 3,
                    marginTop: 6,
                  }}
                >
                  ONLINE
                </div>
              </div>
              {/* Orbit dot */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "50%",
                  animation: "rotateSlow 6s linear infinite",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: -5,
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    background: "#00e5ff",
                    boxShadow: "0 0 10px #00e5ff",
                  }}
                />
              </div>
            </div>

            <div
              style={{
                background: "rgba(0,229,255,.04)",
                border: "1px solid rgba(0,229,255,.14)",
                borderRadius: 8,
                padding: "14px 18px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 8,
                }}
              >
                <span
                  className="font-mono"
                  style={{ fontSize: 10, color: "#64748b" }}
                >
                  BATCH FILLING
                </span>
                <span
                  className="font-mono"
                  style={{ fontSize: 10, color: "#00e5ff" }}
                >
                  {pct}%
                </span>
              </div>
              <div
                style={{
                  height: 4,
                  background: "rgba(255,255,255,.07)",
                  borderRadius: 2,
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${pct}%`,
                    background: "linear-gradient(90deg,#00e5ff,#0077ff)",
                    borderRadius: 2,
                    transition: "width .1s",
                  }}
                />
              </div>
              <div
                className="font-mono"
                style={{ fontSize: 9, color: "#475569", marginTop: 8 }}
              >
                Feb 2026 batch — limited seats
              </div>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div
          className="stats-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            marginTop: 56,
            borderRadius: 8,
            overflow: "hidden",
            border: "1px solid rgba(0,229,255,.1)",
          }}
        >
          {STATS.map((s, i) => (
            <div
              key={i}
              style={{
                background: "rgba(6,13,26,.9)",
                padding: "22px 14px",
                textAlign: "center",
                borderRight: i < 3 ? "1px solid rgba(0,229,255,.08)" : "none",
              }}
            >
              <div
                className="font-orb"
                style={{
                  fontSize: "1.8rem",
                  fontWeight: 700,
                  color: i % 2 === 0 ? "#00e5ff" : "#ffab00",
                }}
              >
                {s.val}
              </div>
              <div
                className="font-mono"
                style={{
                  fontSize: 10,
                  color: "#64748b",
                  letterSpacing: 1,
                  marginTop: 4,
                }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Ticker ───────────────────────────────────────────────────────────────────
function Ticker() {
  const items = [
    { Icon: GiRobotAntennas, label: "Robotics" },
    { Icon: GiCircuitry, label: "Electronics" },
    { Icon: FaBrain, label: "AI Vision" },
    { Icon: TbDrone, label: "Drones" },
    { Icon: SiEspressif, label: "IoT ESP32" },
    { Icon: FaHome, label: "Automation" },
    { Icon: SiArduino, label: "Arduino" },
    { Icon: FaHandPaper, label: "Gesture Control" },
  ];
  const doubled = [...items, ...items];
  return (
    <div
      style={{
        background: "rgba(0,229,255,.03)",
        borderTop: "1px solid rgba(0,229,255,.1)",
        borderBottom: "1px solid rgba(0,229,255,.1)",
        padding: "13px 0",
        overflow: "hidden",
      }}
    >
      <div
        className="ticker-inner"
        style={{
          display: "flex",
          gap: 40,
          whiteSpace: "nowrap",
          width: "200%",
        }}
      >
        {doubled.map(({ Icon, label }, i) => (
          <span
            key={i}
            className="font-mono"
            style={{
              fontSize: 11,
              color: "#00e5ff",
              letterSpacing: 2,
              textTransform: "uppercase",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <Icon size={13} /> {label}
            <span style={{ color: "rgba(0,229,255,.22)", margin: "0 10px" }}>
              —
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── Programs ─────────────────────────────────────────────────────────────────
function Programs() {
  return (
    <section
      id="programs"
      style={{ padding: "90px 24px", background: "var(--bg2)" }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div className="sec-label" style={{ marginBottom: 10 }}>
            // CORE_PROGRAMS
          </div>
          <h2
            className="font-orb"
            style={{ fontSize: "2.3rem", fontWeight: 700, color: "#fff" }}
          >
            What You'll <span style={{ color: "#00e5ff" }}>Build & Learn</span>
          </h2>
        </div>
        <div
          className="prog-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(5,1fr)",
            gap: 16,
          }}
        >
          {PROGRAMS.map(({ Icon, title, desc }, i) => (
            <div
              key={i}
              className="grad-card"
              style={{ padding: "28px 20px", textAlign: "center" }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  marginBottom: 18,
                }}
              >
                <Icon
                  size={42}
                  color="#00e5ff"
                  style={{
                    filter: "drop-shadow(0 0 10px rgba(0,229,255,.45))",
                  }}
                />
              </div>
              <h3
                className="font-orb"
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#ffffff",
                  marginBottom: 10,
                  letterSpacing: 0.5,
                }}
              >
                {title}
              </h3>
              <p style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.65 }}>
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Workshops ────────────────────────────────────────────────────────────────
function Workshops() {
  return (
    <section
      id="workshops"
      style={{ padding: "90px 24px", background: "var(--bg)" }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div className="sec-label" style={{ marginBottom: 10 }}>
            // WORKSHOP_MODULES
          </div>
          <h2
            className="font-orb"
            style={{ fontSize: "2.3rem", fontWeight: 700, color: "#fff" }}
          >
            Hands-On <span style={{ color: "#ffab00" }}>Workshops</span>
          </h2>
          <p
            className="font-mono"
            style={{
              color: "#64748b",
              marginTop: 10,
              fontSize: 11,
              letterSpacing: 1,
            }}
          >
            New projects uploaded every week by students
          </p>
        </div>
        <div
          className="ws-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))",
            gap: 20,
          }}
        >
          {WORKSHOPS.map(({ Icon, title, level, desc, color }, i) => {
            const lc = LEVEL_COL[level];
            return (
              <div
                key={i}
                className="grad-card"
                style={{ padding: "24px", border: `1px solid ${color}28` }}
              >
                {/* Top accent bar */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 3,
                    background: `linear-gradient(90deg,${color},transparent)`,
                    borderRadius: "10px 10px 0 0",
                  }}
                />
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: 14,
                  }}
                >
                  <Icon
                    size={30}
                    color={color}
                    style={{ filter: `drop-shadow(0 0 8px ${color}88)` }}
                  />
                  <span
                    className="tag"
                    style={{
                      background: `${lc}18`,
                      color: lc,
                      border: `1px solid ${lc}40`,
                    }}
                  >
                    {level}
                  </span>
                </div>
                <h3
                  className="font-orb"
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: "#ffffff",
                    marginBottom: 10,
                    letterSpacing: 0.5,
                  }}
                >
                  {title}
                </h3>
                <p style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.65 }}>
                  {desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── Projects ─────────────────────────────────────────────────────────────────
function Projects() {
  return (
    <section
      id="projects"
      style={{ padding: "90px 24px", background: "var(--bg2)" }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div className="sec-label" style={{ marginBottom: 10 }}>
            // STUDENT_PROJECTS
          </div>
          <h2
            className="font-orb"
            style={{ fontSize: "2.3rem", fontWeight: 700, color: "#fff" }}
          >
            What Students <span style={{ color: "#00e5ff" }}>Build</span>
          </h2>
          <p style={{ color: "#64748b", marginTop: 10, fontSize: 14 }}>
            Real projects. Real hardware. Real learning.
          </p>
        </div>
        <div
          className="proj-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3,1fr)",
            gap: 20,
          }}
        >
          {PROJECTS.map(({ Icon, title, author, tags }, i) => (
            <div key={i} className="grad-card" style={{ overflow: "hidden" }}>
              {/* Icon banner */}
              <div
                style={{
                  height: 110,
                  background:
                    "linear-gradient(135deg,rgba(0,229,255,.07),rgba(255,171,0,.04))",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderBottom: "1px solid rgba(0,229,255,.08)",
                }}
              >
                <Icon
                  size={52}
                  color="#00e5ff"
                  style={{
                    filter: "drop-shadow(0 0 14px rgba(0,229,255,.45))",
                  }}
                />
              </div>
              <div style={{ padding: "18px 20px" }}>
                <h3
                  className="font-orb"
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: "#ffffff",
                    marginBottom: 6,
                  }}
                >
                  {title}
                </h3>
                <p
                  className="font-mono"
                  style={{ fontSize: 11, color: "#64748b", marginBottom: 12 }}
                >
                  by {author}
                </p>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {tags.map((t, j) => (
                    <span
                      key={j}
                      className="tag"
                      style={{
                        background: "rgba(0,229,255,.07)",
                        color: "#00e5ff",
                        border: "1px solid rgba(0,229,255,.2)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
function Testimonials() {
  return (
    <section style={{ padding: "90px 24px", background: "var(--bg)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div className="sec-label" style={{ marginBottom: 10 }}>
            // STUDENT_FEEDBACK
          </div>
          <h2
            className="font-orb"
            style={{ fontSize: "2.3rem", fontWeight: 700, color: "#fff" }}
          >
            What Students <span style={{ color: "#ffab00" }}>Say</span>
          </h2>
        </div>
        <div
          className="testi-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2,1fr)",
            gap: 20,
          }}
        >
          {TESTIMONIALS.map(({ name, role, text }, i) => (
            <div
              key={i}
              className="grad-card grad-card-amber"
              style={{ padding: "28px 24px" }}
            >
              {/* Stars */}
              <div style={{ display: "flex", gap: 3, marginBottom: 14 }}>
                {Array(5)
                  .fill(0)
                  .map((_, j) => (
                    <FaStar key={j} size={13} color="#ffab00" />
                  ))}
              </div>
              {/* Quote */}
              <p
                style={{
                  fontSize: 15,
                  color: "#c8d8e8",
                  lineHeight: 1.75,
                  marginBottom: 22,
                  fontStyle: "italic",
                }}
              >
                "{text}"
              </p>
              {/* Author */}
              <div
                style={{
                  borderTop: "1px solid rgba(255,171,0,.12)",
                  paddingTop: 16,
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: "50%",
                    background:
                      "linear-gradient(135deg,rgba(255,171,0,.2),rgba(0,229,255,.2))",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <span
                    className="font-orb"
                    style={{ fontSize: 14, color: "#ffab00", fontWeight: 700 }}
                  >
                    {name[0]}
                  </span>
                </div>
                <div>
                  <div
                    className="font-orb"
                    style={{ fontSize: 12, fontWeight: 700, color: "#ffffff" }}
                  >
                    {name}
                  </div>
                  <div
                    className="font-mono"
                    style={{ fontSize: 10, color: "#64748b", marginTop: 2 }}
                  >
                    {role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────
function About() {
  const contacts = [
    {
      Icon: FaChalkboardTeacher,
      name: "Prof. Payal Parekh",
      role: "Lead Instructor",
      phone: "+919004949946",
      disp: "90049 49946",
    },
    {
      Icon: FaUsers,
      name: "Dhairya Parekh",
      role: "Academy Contact",
      phone: "+918779711929",
      disp: "87797 11929",
    },
  ];
  return (
    <section
      id="about"
      style={{ padding: "90px 24px", background: "var(--bg2)" }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div
          className="about-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 60,
            alignItems: "center",
          }}
        >
          <div>
            <div className="sec-label" style={{ marginBottom: 10 }}>
              // ABOUT_US
            </div>
            <h2
              className="font-orb"
              style={{
                fontSize: "2.1rem",
                fontWeight: 700,
                color: "#fff",
                marginBottom: 18,
                lineHeight: 1.2,
              }}
            >
              Building <span style={{ color: "#00e5ff" }}>Engineers</span>
              <br />
              of Tomorrow
            </h2>
            <p
              style={{
                color: "#94a3b8",
                lineHeight: 1.8,
                marginBottom: 14,
                fontSize: 15,
              }}
            >
              Located in the heart of Kandivali West, Techno DVP RoBo.AI Academy
              has been transforming curious minds into skilled engineers through
              practical, project-based learning.
            </p>
            <p
              style={{
                color: "#94a3b8",
                lineHeight: 1.8,
                marginBottom: 28,
                fontSize: 15,
              }}
            >
              Every student walks out with a real robot they built with their
              own hands. We believe in learning by doing — our motto says it
              all:{" "}
              <strong style={{ color: "#ffab00" }}>AIM HIGH, AIM IIT.</strong>
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {contacts.map(({ Icon, name, role, phone, disp }, i) => (
                <a
                  key={i}
                  href={`tel:${phone}`}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    padding: "14px 16px",
                    background: "rgba(0,229,255,.04)",
                    border: "1px solid rgba(0,229,255,.12)",
                    borderRadius: 8,
                    textDecoration: "none",
                    transition: "border-color .2s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.borderColor = "rgba(0,229,255,.35)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.borderColor = "rgba(0,229,255,.12)")
                  }
                >
                  <Icon size={22} color="#00e5ff" />
                  <div>
                    <div
                      className="font-orb"
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        color: "#ffffff",
                      }}
                    >
                      {name}
                    </div>
                    <div
                      className="font-mono"
                      style={{ fontSize: 10, color: "#64748b", marginTop: 2 }}
                    >
                      {role} • {disp}
                    </div>
                  </div>
                  <FaPhone
                    size={11}
                    color="#475569"
                    style={{ marginLeft: "auto" }}
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div style={{ position: "relative", height: 360 }}>
            <div
              style={{
                position: "absolute",
                top: 0,
                right: 0,
                width: "85%",
                height: "85%",
                background:
                  "linear-gradient(135deg,rgba(0,229,255,.05),rgba(255,171,0,.03))",
                border: "1px solid rgba(0,229,255,.14)",
                borderRadius: 12,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 14,
              }}
            >
              <TbDrone
                size={72}
                color="#00e5ff"
                style={{ filter: "drop-shadow(0 0 20px rgba(0,229,255,.45))" }}
              />
              <div
                className="font-orb"
                style={{ fontSize: 14, color: "#00e5ff", letterSpacing: 3 }}
              >
                BASE TO SKY
              </div>
              <div
                className="font-mono"
                style={{ fontSize: 11, color: "#64748b", letterSpacing: 1 }}
              >
                is the limit
              </div>
            </div>
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                background: "rgba(255,171,0,.07)",
                border: "1px solid rgba(255,171,0,.2)",
                borderRadius: 10,
                padding: "16px 20px",
                backdropFilter: "blur(10px)",
              }}
            >
              <div
                className="font-orb"
                style={{
                  fontSize: 9,
                  color: "#ffab00",
                  letterSpacing: 2,
                  marginBottom: 4,
                }}
              >
                MOTTO
              </div>
              <div
                className="font-orb"
                style={{ fontWeight: 700, fontSize: 13, color: "#fff" }}
              >
                AIM HIGH, AIM IIT
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────
function FAQ() {
  const [open, setOpen] = useState(null);
  return (
    <section style={{ padding: "90px 24px", background: "var(--bg)" }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div className="sec-label" style={{ marginBottom: 10 }}>
            // FAQ
          </div>
          <h2
            className="font-orb"
            style={{ fontSize: "2.2rem", fontWeight: 700, color: "#fff" }}
          >
            Common <span style={{ color: "#00e5ff" }}>Questions</span>
          </h2>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {FAQS.map((f, i) => (
            <div
              key={i}
              style={{
                background: "var(--bg3)",
                border: `1px solid ${open === i ? "rgba(0,229,255,.3)" : "rgba(0,229,255,.1)"}`,
                borderRadius: 8,
                overflow: "hidden",
                transition: "border-color .3s",
              }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                style={{
                  width: "100%",
                  background: "none",
                  border: "none",
                  padding: "20px 22px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  cursor: "pointer",
                  textAlign: "left",
                  gap: 16,
                }}
              >
                <span
                  style={{
                    fontFamily: "'Syne',sans-serif",
                    fontWeight: 600,
                    color: "#e2e8f0",
                    fontSize: 15,
                  }}
                >
                  {f.q}
                </span>
                <div
                  style={{
                    color: "#00e5ff",
                    flexShrink: 0,
                    transition: "transform .3s",
                    transform: open === i ? "rotate(45deg)" : "none",
                  }}
                >
                  <IoIosAdd size={22} />
                </div>
              </button>
              <div className={`faq-body${open === i ? " open" : ""}`}>
                <p
                  style={{
                    padding: "0 22px 20px",
                    color: "#94a3b8",
                    lineHeight: 1.72,
                    fontSize: 14,
                  }}
                >
                  {f.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Enroll (WhatsApp CTA — no form) ─────────────────────────────────────────
function Enroll() {
  const preview = [
    { label: "Name", ph: "[Name]" },
    { label: "Age", ph: "[Age]" },
    { label: "Standard", ph: "[Standard]" },
    { label: "Location", ph: "[Location]" },
  ];
  return (
    <section
      id="enroll"
      style={{ padding: "90px 24px", background: "var(--bg2)" }}
    >
      <div style={{ maxWidth: 920, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <div className="sec-label" style={{ marginBottom: 10 }}>
            // ENROLL_NOW
          </div>
          <h2
            className="font-orb"
            style={{
              fontSize: "2.3rem",
              fontWeight: 700,
              color: "#fff",
              marginBottom: 12,
            }}
          >
            Start Your <span style={{ color: "#25d366" }}>Journey</span>
          </h2>
          <p
            style={{
              color: "#64748b",
              fontSize: 14,
              maxWidth: 460,
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            Tap the button below — a WhatsApp message with your enrollment
            template opens instantly. Just fill in your details and hit send.
          </p>
        </div>

        <div className="enroll-card">
          <div
            className="enroll-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              alignItems: "stretch",
            }}
          >
            {/* Left: message preview */}
            <div
              className="enroll-preview"
              style={{
                padding: "40px 36px",
                borderRight: "1px solid rgba(0,229,255,.08)",
              }}
            >
              <div
                className="font-mono"
                style={{
                  fontSize: 10,
                  color: "#64748b",
                  letterSpacing: 3,
                  textTransform: "uppercase",
                  marginBottom: 18,
                }}
              >
                Pre-filled Message Preview
              </div>
              <div
                style={{
                  background: "rgba(37,211,102,.04)",
                  border: "1px solid rgba(37,211,102,.16)",
                  borderRadius: 10,
                  padding: "22px 20px",
                }}
              >
                <div
                  className="font-orb"
                  style={{
                    fontSize: 11,
                    color: "#25d366",
                    fontWeight: 700,
                    marginBottom: 14,
                    letterSpacing: 0.5,
                    lineHeight: 1.5,
                  }}
                >
                  Enrollment Inquiry —<br />
                  Techno DVP RoBo.AI Academy
                </div>
                {preview.map(({ label, ph }) => (
                  <div
                    key={label}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      marginBottom: 10,
                    }}
                  >
                    <span
                      className="font-mono"
                      style={{ color: "#64748b", fontSize: 12, minWidth: 72 }}
                    >
                      {label}:
                    </span>
                    <span
                      style={{
                        background: "rgba(255,171,0,.1)",
                        border: "1px dashed rgba(255,171,0,.4)",
                        color: "#ffab00",
                        padding: "2px 10px",
                        borderRadius: 4,
                        fontSize: 11,
                        fontFamily: "'JetBrains Mono',monospace",
                      }}
                    >
                      {ph}
                    </span>
                  </div>
                ))}
                <div
                  className="font-mono"
                  style={{
                    marginTop: 14,
                    color: "#475569",
                    fontSize: 11,
                    lineHeight: 1.65,
                  }}
                >
                  I'm interested in joining the academy.
                  <br />
                  Please share details about upcoming batches.
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginTop: 16,
                }}
              >
                <FaCheckCircle color="#25d366" size={13} />
                <span
                  className="font-mono"
                  style={{ fontSize: 10, color: "#475569", letterSpacing: 0.5 }}
                >
                  Opens in WhatsApp — fill fields, tap send
                </span>
              </div>
            </div>

            {/* Right: CTA */}
            <div
              style={{
                padding: "44px 36px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 22,
                textAlign: "center",
                position: "relative",
              }}
            >
              {/* Glow rings */}
              <div
                style={{
                  position: "absolute",
                  width: 160,
                  height: 160,
                  borderRadius: "50%",
                  border: "1px solid rgba(37,211,102,.15)",
                }}
                className="pulse-ring"
              />
              <div
                style={{
                  position: "absolute",
                  width: 210,
                  height: 210,
                  borderRadius: "50%",
                  border: "1px solid rgba(37,211,102,.08)",
                  animation: "pulse-ring 2.8s ease-out infinite .7s",
                }}
              />

              <GiRobotAntennas
                size={54}
                color="#25d366"
                style={{
                  filter: "drop-shadow(0 0 18px rgba(37,211,102,.55))",
                  position: "relative",
                  zIndex: 1,
                }}
              />

              <div style={{ position: "relative", zIndex: 1 }}>
                <div
                  className="font-orb"
                  style={{
                    fontSize: 14,
                    color: "#fff",
                    fontWeight: 700,
                    marginBottom: 6,
                  }}
                >
                  Ready to Build Robots?
                </div>
                <div
                  className="font-mono"
                  style={{ fontSize: 10, color: "#64748b", letterSpacing: 1 }}
                >
                  Batches start Feb 2026 • Limited seats
                </div>
              </div>

              <a
                href={WA_ENROLL}
                target="_blank"
                rel="noreferrer"
                className="btn-wa"
                style={{
                  padding: "16px 28px",
                  borderRadius: 10,
                  fontSize: 13,
                  position: "relative",
                  zIndex: 1,
                }}
              >
                <FaWhatsapp size={22} /> Enroll via WhatsApp
              </a>

              <div
                style={{
                  width: "80%",
                  height: 1,
                  background: "rgba(255,255,255,.06)",
                  position: "relative",
                  zIndex: 1,
                }}
              />

              <a
                href={WA_GROUP}
                target="_blank"
                rel="noreferrer"
                className="btn-outline"
                style={{
                  padding: "12px 20px",
                  borderRadius: 8,
                  fontSize: 10,
                  position: "relative",
                  zIndex: 1,
                }}
              >
                <FaUsers size={13} /> Join WhatsApp Group
              </a>

              <a
                href="tel:+919004949946"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  textDecoration: "none",
                  position: "relative",
                  zIndex: 1,
                }}
              >
                <FaPhone size={11} color="#475569" />
                <span
                  className="font-mono"
                  style={{ fontSize: 10, color: "#475569", letterSpacing: 0.5 }}
                >
                  90049 49946 · Prof. Payal
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer
      style={{
        background: "var(--bg)",
        borderTop: "1px solid rgba(0,229,255,.07)",
        padding: "52px 24px 32px",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div
          className="footer-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr",
            gap: 40,
            marginBottom: 40,
          }}
        >
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 14,
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  border: "2px solid #00e5ff",
                  borderRadius: 4,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <BsLightningChargeFill color="#00e5ff" size={14} />
              </div>
              <div>
                <div
                  className="font-orb"
                  style={{ fontSize: 12, color: "#00e5ff" }}
                >
                  TECHNO DVP RoBo.AI
                </div>
                <div
                  className="font-mono"
                  style={{ fontSize: 8, color: "#475569", letterSpacing: 2 }}
                >
                  ACADEMY
                </div>
              </div>
            </div>
            <p
              style={{
                fontSize: 13,
                color: "#475569",
                lineHeight: 1.75,
                maxWidth: 280,
              }}
            >
              Hands-on robotics & AI education in Kandivali West, Mumbai.
              Building engineers, one robot at a time.
            </p>
          </div>

          <div>
            <div
              className="font-orb"
              style={{
                fontSize: 10,
                color: "#00e5ff",
                letterSpacing: 2,
                marginBottom: 16,
              }}
            >
              PROGRAMS
            </div>
            {[
              "Robotics",
              "Electronics",
              "AI Vision",
              "Drones",
              "IoT ESP32",
            ].map((p) => (
              <div
                key={p}
                style={{ fontSize: 13, color: "#475569", marginBottom: 8 }}
              >
                {p}
              </div>
            ))}
          </div>

          <div>
            <div
              className="font-orb"
              style={{
                fontSize: 10,
                color: "#00e5ff",
                letterSpacing: 2,
                marginBottom: 16,
              }}
            >
              CONTACT
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontSize: 13,
                color: "#475569",
                marginBottom: 10,
              }}
            >
              <FaMapMarkerAlt size={11} color="#64748b" /> Mahavir Nagar,
              Kandivali W.
            </div>
            <a
              href="tel:+919004949946"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontSize: 13,
                color: "#475569",
                marginBottom: 10,
                textDecoration: "none",
              }}
            >
              <FaPhone size={10} color="#64748b" /> 90049 49946 (Prof. Payal)
            </a>
            <a
              href="tel:+918779711929"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontSize: 13,
                color: "#475569",
                marginBottom: 12,
                textDecoration: "none",
              }}
            >
              <FaPhone size={10} color="#64748b" /> 87797 11929 (Dhairya)
            </a>
            <a
              href={WA_GROUP}
              target="_blank"
              rel="noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontSize: 13,
                color: "#25d366",
                textDecoration: "none",
              }}
            >
              <FaWhatsapp size={13} /> Join WhatsApp Group
            </a>
          </div>
        </div>

        <div className="divider" />
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: 22,
            flexWrap: "wrap",
            gap: 10,
          }}
        >
          <div
            className="font-mono"
            style={{ fontSize: 10, color: "#2d3f55", letterSpacing: 1 }}
          >
            © 2025 TECHNO DVP ROBO.AI ACADEMY • ALL RIGHTS RESERVED
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span
              className="font-orb"
              style={{ fontSize: 10, color: "#2d3f55", letterSpacing: 2 }}
            >
              AIM HIGH, AIM IIT
            </span>
            <BsLightningChargeFill size={10} color="#ffab00" />
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <>
      <style>{CSS}</style>
      <Navbar scrolled={scrolled} />
      <Hero />
      <Ticker />
      <Programs />
      <Workshops />
      <Projects />
      <Testimonials />
      <About />
      <FAQ />
      <Enroll />
      <Footer />

      {/* Floating WhatsApp */}
      <a
        href={WA_ENROLL}
        target="_blank"
        rel="noreferrer"
        className="float-btn glow-green"
        style={{ bottom: 90, right: 24, background: "#25d366" }}
      >
        <FaWhatsapp size={26} color="#fff" />
      </a>
      {/* Floating Call */}
      <a
        href="tel:+919004949946"
        className="float-btn glow-amber"
        style={{ bottom: 24, right: 24, background: "#ffab00" }}
      >
        <FaPhone size={20} color="#000" />
      </a>
    </>
  );
}
