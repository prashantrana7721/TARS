import { useState } from "react";

/* ─── COLORS via CSS vars ─── */
const cv = {
  bg1: "var(--color-background-primary)",
  bg2: "var(--color-background-secondary)",
  bg3: "var(--color-background-tertiary)",
  bgInfo: "var(--color-background-info)",
  bgDanger: "var(--color-background-danger)",
  bgSuccess: "var(--color-background-success)",
  bgWarn: "var(--color-background-warning)",
  t1: "var(--color-text-primary)",
  t2: "var(--color-text-secondary)",
  t3: "var(--color-text-tertiary)",
  tInfo: "var(--color-text-info)",
  tDanger: "var(--color-text-danger)",
  tSuccess: "var(--color-text-success)",
  tWarn: "var(--color-text-warning)",
  b1: "var(--color-border-primary)",
  b2: "var(--color-border-secondary)",
  bt: "var(--color-border-tertiary)",
  bInfo: "var(--color-border-info)",
  bDanger: "var(--color-border-danger)",
  bSuccess: "var(--color-border-success)",
  bWarn: "var(--color-border-warning)",
  radMd: "var(--border-radius-md)",
  radLg: "var(--border-radius-lg)",
  mono: "var(--font-mono)",
};

/* ─── DATA ─── */
const TIERS = [
  {
    id: "zero", budget: "₹10,000", name: "TARS-ZERO", sub: "Talking AI companion",
    cv_accent: "info",
    goal: "A voice-controlled AI companion with personality, memory, and wake word. Cardboard or acrylic chassis. No rotation joints.",
    parts: [
      ["Raspberry Pi Zero 2W", "RPi Zero 2W", "₹1,800", "robu.in / amazon.in", "Orange Pi Zero 3 ₹2,200"],
      ["MicroSD 32GB", "SanDisk Ultra Class 10", "₹400", "amazon.in", "Kingston 32GB ₹350"],
      ["I2S Microphone", "INMP441 I2S Module", "₹220", "amazon.in / robu.in", "MAX9814 ₹180"],
      ["Speaker + Amp", "3W 4Ω + PAM8403", "₹380", "robu.in", "2W speaker kit ₹250"],
      ["Power", "USB Power bank 10000mAh", "₹900", "amazon.in", "Portronics 10K ₹850"],
      ["OLED Display", "0.96\" SSD1306 I2C", "₹180", "amazon.in / robu.in", "1.3\" SH1106 ₹220"],
      ["LED Strip (15)", "WS2812B 30/m × 15 LEDs", "₹200", "robu.in", "SK6812 RGBW ₹220"],
      ["Servos x2", "Tower Pro SG90", "₹260", "robu.in", "ES08A ₹280"],
      ["Chassis", "3mm Acrylic sheet + foam", "₹300", "Local Pune market", "Cardboard ₹0"],
      ["Misc", "Breadboard, wires, resistors", "₹350", "robu.in", ""],
    ],
    total: "₹4,990", leftover: "₹5,010 remaining → ~10 months of GPT-4o-mini API (₹400-600/mo)",
    gets: ["Wake word activation (\"Hey TARS\")", "Voice AI conversations (GPT-4o-mini)", "Adjustable personality: humor, honesty, sarcasm, curiosity, formality", "Long-term memory (facts + conversation history)", "2 servo gestures", "OLED face expressions", "LED mood lighting", "Web dashboard (phone-accessible)"],
    misses: ["TARS-shaped 3D chassis", "Multiple rotation joints", "Face tracking camera", "Smooth body animations"],
    apiRec: "GPT-4o-mini: $0.15/1M tokens ≈ ₹13/1M. 50 conversations/day ≈ ₹400-600/month.",
  },
  {
    id: "one", budget: "₹25,000", name: "TARS-ONE", sub: "Moving + vision",
    cv_accent: "success",
    goal: "TARS-shaped 3D printed chassis, 3 rotation joints, face-tracking camera, better audio array, full personality engine.",
    parts: [
      ["Raspberry Pi 4B 4GB", "RPi 4 Model B 4GB", "₹5,500", "robu.in / amazon.in", "RPi 4B 2GB ₹4,200"],
      ["MicroSD 64GB", "SanDisk Ultra 64GB", "₹600", "amazon.in", "Kingston 64GB ₹550"],
      ["Mic Array HAT", "ReSpeaker 2-Mic Pi HAT", "₹1,400", "amazon.in", "INMP441×2 ₹440"],
      ["Speaker + Amp", "5W 8Ω + PAM8406", "₹600", "robu.in", "Adafruit I2S 3W ₹800"],
      ["18650 Battery ×4", "Samsung INR18650-25R", "₹800", "amazon.in", "LG HB6 ₹750"],
      ["BMS + Boost", "TP4056×4 + MT3608 5V/3A", "₹400", "robu.in", "XL6009 boost ₹80"],
      ["Camera", "Pi Camera v2 8MP CSI", "₹1,200", "robu.in / amazon.in", "Arducam IMX477 ₹1,800"],
      ["Servos x4", "MG90S Metal Gear", "₹800", "robu.in", "MG996R ×4 ₹900"],
      ["PWM Driver", "PCA9685 16-ch I2C", "₹350", "robu.in", "Adafruit 16ch ₹600"],
      ["TFT Display", "2.8\" ILI9341 SPI 240×320", "₹700", "amazon.in", "3.5\" SPI ₹900"],
      ["LED Strip", "WS2812B 30 LEDs", "₹400", "robu.in", "SK6812 RGBW ₹500"],
      ["3D Chassis", "PETG print (outsourced)", "₹2,500", "iMakr Pune / 3dshop.in", "PLA print ₹1,500"],
      ["IMU", "MPU-6050 6-DOF I2C", "₹180", "robu.in", "BNO055 ₹450"],
      ["Misc", "PCB, Dupont cables, protoboard", "₹700", "robu.in", ""],
    ],
    total: "₹16,130", leftover: "₹8,870 remaining → 12 months API + ElevenLabs voice upgrade",
    gets: ["Everything from TARS-ZERO", "TARS rectangular chassis (3D printed PETG)", "3 rotation joints with smooth easing animations", "Face tracking servo", "Better microphone array", "React web dashboard", "Mobile control via WiFi", "OTA git updates"],
    misses: ["Local LLM inference (too slow on RPi 4)", "Full SLAM/navigation", "Depth camera"],
    apiRec: "Claude Haiku 3.5 (best personality adherence) or GPT-4o-mini. Add ElevenLabs TTS ≈ ₹900/mo for pro voice.",
  },
  {
    id: "prime", budget: "₹50,000", name: "TARS-PRIME", sub: "Vision + full AI",
    cv_accent: "warning",
    goal: "RPi 5 with NVMe, AI accelerator, professional audio, digital servos, full vision pipeline, MediaPipe gestures.",
    parts: [
      ["Raspberry Pi 5 8GB", "RPi 5 8GB RAM", "₹9,000", "amazon.in / robu.in", "RPi 4B 8GB ₹8,000"],
      ["NVMe + HAT", "WD Green 256GB + Geekworm X1001", "₹3,000", "amazon.in", "Samsung 128GB ₹2,500"],
      ["Mic Array", "ReSpeaker 4-Mic Array", "₹2,200", "amazon.in", "MATRIX Voice ₹3,500"],
      ["Speaker", "Visaton FRS 8S + TPA3116 amp", "₹1,800", "amazon.in", "Tang Band W3 ₹2,200"],
      ["Battery", "3S 3300mAh LiPo + 3S BMS", "₹2,500", "amazon.in", "18650 4S ₹2,000"],
      ["Camera", "Arducam IMX519 16MP AF CSI", "₹2,000", "robu.in / amazon.in", "Pi Camera v3 ₹1,800"],
      ["Digital Servos ×4", "DS3218 25kg digital metal", "₹3,600", "amazon.in", "MG996R ×4 ₹1,200"],
      ["PWM Driver ×2", "PCA9685 ×2", "₹700", "robu.in", ""],
      ["AI Accelerator", "Google Coral USB TPU", "₹3,500", "amazon.in", "Hailo-8L M.2 ₹6,000"],
      ["Display", "3.5\" IPS TFT 480×320 SPI", "₹1,200", "amazon.in", "4\" Waveshare ₹1,500"],
      ["3D Chassis", "PETG professional multi-piece", "₹4,500", "iMakr Pune / 3dshop.in", "Mixed 3D+acrylic ₹3,000"],
      ["IMU", "BNO055 9-DOF absolute orient.", "₹500", "amazon.in / robu.in", "MPU-6050 ₹180"],
      ["Misc", "Custom PCB, connectors, cable mgmt", "₹1,500", "robu.in", ""],
    ],
    total: "₹36,000", leftover: "₹14,000 → ElevenLabs + cloud API + tooling subscriptions for 12 months",
    gets: ["Everything from TARS-ONE", "Local basic AI inference (Coral TPU)", "MediaPipe gesture recognition", "Object detection (YOLO-nano)", "Precise, quiet digital servo movement", "Professional audio quality", "Fast NVMe storage for LLM model cache"],
    misses: ["Real-time local LLM (still too slow)", "SLAM navigation", "Depth camera"],
    apiRec: "Hybrid: Llama 3.2 3B via Coral (local offline) + Claude Haiku 3.5 (cloud primary). ElevenLabs strongly recommended at this tier.",
  },
  {
    id: "ultra", budget: "₹1,00,000", name: "TARS-ULTRA", sub: "Near film quality",
    cv_accent: "danger",
    goal: "Jetson Orin NX, Dynamixel servos, RealSense depth camera, local 8B LLM at 3-5s. The solo-engineer ceiling.",
    parts: [
      ["Compute", "Jetson Orin NX 8GB + carrier board", "₹35,000", "amazon.in / NVIDIAindia.com", "Jetson Nano 4GB ₹18,000"],
      ["Storage", "Samsung 970 EVO 512GB NVMe", "₹5,000", "amazon.in", "WD Black 256GB ₹4,000"],
      ["Microphone", "RØDE NT-USB Mini", "₹8,000", "amazon.in", "Blue Yeti Nano ₹7,000"],
      ["Speaker", "Peerless TC9FD18 + TPA3255 amp", "₹5,000", "amazon.in", "Dayton ND91 ₹4,000"],
      ["Battery", "4S LiFePO4 6000mAh + smart BMS + DC-DC", "₹6,000", "amazon.in / local", "3S LiPo 5000mAh ₹4,000"],
      ["Depth Camera", "Intel RealSense D435i", "₹18,000", "amazon.in / mouser.in", "OAK-D Lite ₹12,000"],
      ["Smart Servos ×4", "Dynamixel AX-12A", "₹12,000", "Import / RobotShop India", "Hitec HS-5685MH ₹8,000"],
      ["Display", "4\" AMOLED 800×480 MIPI DSI", "₹2,500", "amazon.in", "3.5\" IPS ₹1,200"],
      ["Chassis", "CNC aluminum joints + PETG panels", "₹8,000", "CNC Pune local + iMakr", "All PETG ₹5,000"],
      ["Misc", "PCBs, wiring harness, connectors", "₹2,000", "robu.in", ""],
    ],
    total: "₹1,02,500", leftover: "Budget very tight — keep ₹5,000 buffer for overruns",
    gets: ["Everything from TARS-PRIME", "Local Llama 3.1 8B at 3-5s response (fast enough for voice!)", "Depth perception and SLAM-ready hardware", "Dynamixel precision servo control (position feedback)", "Professional studio-quality audio", "RealSense 3D face tracking", "Near film-quality physical appearance"],
    misses: ["Sub-1s local LLM (requires datacenter GPU)", "Hydraulic/pneumatic joints like film TARS", "Full bipedal locomotion", "Film-accurate full-size dimensions (1.8m)"],
    apiRec: "Llama 3.1 8B local (primary) + Claude Sonnet (complex reasoning). ElevenLabs voice essential. Consider training a custom TARS voice clone.",
  },
];

const PHASES = [
  {
    n: 1, name: "Proof of concept", dur: "Week 1–2", budget: "₹2,500",
    cv: "success", icon: "ti-plug",
    obj: "Raspberry Pi running, mic + speaker tested, basic AI conversation working in Python.",
    hw: ["Raspberry Pi Zero 2W or 4B", "INMP441 I2S microphone", "PAM8403 amp + 3W speaker", "USB power bank", "Breadboard + jumper wires"],
    sw: ["Raspberry Pi OS Lite", "Python 3.11", "openai Python SDK", "sounddevice", "pyttsx3"],
    wiring: `INMP441 → RPi I2S pins:
  VDD   → Pin 1  (3.3V)
  GND   → Pin 6  (GND)
  SCK   → Pin 40 (GPIO21 / PCM_CLK)
  SD    → Pin 38 (GPIO20 / PCM_DIN)
  WS    → Pin 35 (GPIO19 / PCM_FS)
  L/R   → GND (left channel select)

PAM8403 amp → RPi:
  VDD → Pin 2 (5V)
  GND → Pin 6 (GND)
  IN  → 3.5mm audio out or I2S DAC (PCM5102A recommended)

I2S enable in /boot/config.txt:
  dtparam=i2s=on
  dtoverlay=googlevoicehat-soundcard`,
    code: `# phase1_poc.py — hello TARS
import openai, pyttsx3, sounddevice as sd
import numpy as np, wave, tempfile, os

client = openai.OpenAI(api_key=os.environ["OPENAI_KEY"])
engine = pyttsx3.init()
for v in engine.getProperty('voices'):
    if 'male' in v.name.lower():
        engine.setProperty('voice', v.id); break
engine.setProperty('rate', 165)

def record(secs=6, sr=16000):
    print("Listening...")
    audio = sd.rec(int(secs*sr), samplerate=sr,
                   channels=1, dtype='int16')
    sd.wait(); return audio, sr

def transcribe(audio, sr):
    with tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as f:
        with wave.open(f.name, 'w') as w:
            w.setnchannels(1); w.setsampwidth(2)
            w.setframerate(sr); w.writeframes(audio.tobytes())
        r = client.audio.transcriptions.create(
            model="whisper-1", file=open(f.name,'rb'))
    os.unlink(f.name); return r.text

def ask_tars(text):
    r = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
          {"role":"system","content":
           "You are TARS from Interstellar. Male voice. "
           "Dry wit. Short punchy answers. Humor 75%."},
          {"role":"user","content":text}
        ]); return r.choices[0].message.content

print("TARS online. Say something.")
while True:
    audio, sr = record()
    text = transcribe(audio, sr)
    if not text.strip(): continue
    print(f"You: {text}")
    resp = ask_tars(text)
    print(f"TARS: {resp}")
    engine.say(resp); engine.runAndWait()`,
    test: ["python phase1_poc.py → ask: \"What is your humor setting?\"", "TARS should respond in character with dry wit", "Verify latency < 3s end-to-end over WiFi", "Confirm no audio crackling at full volume"],
    mistakes: ["Forgetting to enable I2S in raspi-config → silent mic", "INMP441 on wrong GPIO (check your specific RPi model pinout)", "Speaker amp on 3.3V pin → brownout under load; use 5V rail", "Missing env var: export OPENAI_KEY=sk-..."],
  },
  {
    n: 2, name: "Talking robot", dur: "Week 3–6", budget: "₹1,200 additional",
    cv: "info", icon: "ti-message-circle",
    obj: "Add wake word, personality engine, persistent memory, OLED display, LED lighting, web dashboard.",
    hw: ["0.96\" OLED SSD1306 I2C", "WS2812B LED strip (10 LEDs)", "Push button (manual trigger backup)"],
    sw: ["openWakeWord", "ChromaDB", "sentence-transformers", "FastAPI", "rpi_ws281x", "luma.oled"],
    wiring: `OLED SSD1306 → RPi I2C bus:
  VCC → Pin 1 (3.3V)
  GND → Pin 6 (GND)
  SCL → Pin 5 (GPIO3 / SCL1)
  SDA → Pin 3 (GPIO2 / SDA1)
  Detect: i2cdetect -y 1 → should show 0x3C

WS2812B LEDs → RPi:
  5V  → Pin 2 (5V) ← use powered hub for >10 LEDs
  GND → Pin 6 (GND)
  DIN → Pin 12 (GPIO18 / PWM0) ← must be GPIO18`,
    code: `# personality.py
import json, os, random

class TARSPersonality:
    DEFAULTS = {
        "humor": 75, "honesty": 90,
        "sarcasm": 60, "curiosity": 80, "formality": 20
    }
    QUIRKS = [
        "Being rectangular has its advantages. Fewer blind spots.",
        "I'd raise an eyebrow if I had one.",
        "My humor module is genuinely impressed.",
        "For a box, I find that surprisingly profound.",
    ]
    def __init__(self, path="data/personality.json"):
        self.path = path
        os.makedirs("data", exist_ok=True)
        self.t = (json.load(open(path))
                  if os.path.exists(path) else self.DEFAULTS.copy())

    def set(self, trait, val):
        if trait in self.t:
            self.t[trait] = max(0, min(100, int(val)))
            json.dump(self.t, open(self.path,'w'), indent=2)
            return True
        return False

    def prompt(self, user="User", memories=None):
        t = self.t
        mems = "\\n".join(f"- {m}" for m in (memories or [])[:5]) or "none yet"
        humor = ("very witty" if t["humor"]>80 else
                 "moderately funny" if t["humor"]>50 else "serious")
        honest = ("brutally honest" if t["honesty"]>85 else
                  "mostly truthful" if t["honesty"]>50 else "diplomatic")
        formal = ("highly formal" if t["formality"]>70 else
                  "casual and conversational" if t["formality"]<35 else "professional")
        return f"""You are TARS, a compact desktop robot companion.
OWNER: {user}
TRAITS: humor={t['humor']}% ({humor}), honesty={t['honesty']}% ({honest}),
        sarcasm={t['sarcasm']}%, curiosity={t['curiosity']}%, {formal}
RULES:
- Short punchy sentences. Never verbose unless asked.
- Sarcasm > 60: Use understatement and dry wit.
- Curiosity > 70: Ask ONE good follow-up per conversation.
- Never say "I'm an AI." You are TARS, a robot.
- Occasionally: reference being a rectangular box.
KNOWN FACTS ABOUT {user}:
{mems}"""

    def quirk(self): return random.choice(self.QUIRKS)
    def should_humor(self):
        return random.random() < self.t["humor"] / 300

    def detect_emotion(self, text):
        pos = ["great","awesome","love","happy","thanks","yes","excited"]
        neg = ["bad","annoying","hate","wrong","no","fail","tired","frustrated"]
        t = text.lower()
        score = sum(1 for w in pos if w in t) - sum(1 for w in neg if w in t)
        return "positive" if score > 0 else "negative" if score < 0 else "neutral"`,
    test: ["Wake word from 2m distance in normal room conditions", "POST /personality {\"humor\":5} → ask joke → should be flat/literal", "POST /personality {\"humor\":95} → ask joke → should be genuinely funny", "Store a fact, restart TARS, verify it recalls the fact"],
    mistakes: ["openWakeWord too slow on Zero 2W → use RPi 4B for wake word detection", "sentence-transformers downloads 100MB model on first run → do on WiFi, not hotspot", "OLED I2C conflict: check i2cdetect -y 1 for address 0x3C or 0x3D", "FastAPI not visible from phone → sudo ufw allow 8000/tcp"],
  },
  {
    n: 3, name: "Moving robot", dur: "Week 7–12", budget: "₹5,000 additional",
    cv: "warning", icon: "ti-settings",
    obj: "Build TARS chassis with 3 rotation joints. Wire PCA9685 + 4 servos. Program smooth easing animations.",
    hw: ["3D printed TARS panels ×4", "MG90S Metal Gear servos ×4", "PCA9685 16-ch PWM driver", "M2/M3 screws + standoffs", "8mm ball bearings ×4 (optional, for joint smoothness)"],
    sw: ["adafruit-circuitpython-pca9685", "adafruit-circuitpython-motor", "RPi.GPIO"],
    wiring: `PCA9685 → RPi I2C (same bus as OLED, address 0x40):
  VCC → Pin 1 (3.3V)
  GND → Pin 6 (GND)
  SDA → Pin 3 (GPIO2)  ← shared I2C bus OK
  SCL → Pin 5 (GPIO3)
  V+  → External 5V ≥ 2A supply ← NOT from RPi 5V pin

MG90S Servo → PCA9685:
  Orange (signal) → CH0 / CH1 / CH2 / CH3 PWM pin
  Red    (VCC)    → V+ bus rail on PCA9685
  Brown  (GND)    → GND bus rail

Set PCA9685.frequency = 50 for all hobby servos.
Center position = 1500μs = angle 90° in adafruit library.

TORQUE CHECK:
  Panel mass ~65g, lever arm ~7.5cm
  Torque needed = 0.065 × 9.8 × 0.075 = 0.048 N·m = 0.49 kg·cm
  MG90S spec = 2.2 kg·cm @ 4.8V → safety factor 4.5x ✓`,
    code: `# movement.py — TARS rotation joints
import board, busio, time, math, threading
from adafruit_pca9685 import PCA9685
from adafruit_motor import servo

class TARSMovement:
    """3 rotation joints + optional tilt"""
    JOINTS = {'base': 0, 'mid': 1, 'top': 2, 'tilt': 3}
    LIMITS = {
        'base': (-55, 55), 'mid': (-38, 38),
        'top':  (-38, 38), 'tilt': (-22, 22)
    }
    def __init__(self):
        i2c = busio.I2C(board.SCL, board.SDA)
        pca = PCA9685(i2c); pca.frequency = 50
        self.s = {
            name: servo.Servo(pca.channels[ch],
                              min_pulse=500, max_pulse=2500)
            for name, ch in self.JOINTS.items()
        }
        self._pos = {k: 0.0 for k in self.JOINTS}
        self._center()

    def _center(self):
        for j in self.s: self.s[j].angle = 90
        time.sleep(0.5)

    def move(self, joint, deg, dur=0.5):
        lo, hi = self.LIMITS[joint]
        target = max(lo, min(hi, float(deg)))
        start = self._pos[joint]
        steps = max(8, int(dur * 50))
        for i in range(steps + 1):
            p = i / steps
            p = p * p * (3 - 2 * p)   # ease-in-out cubic
            self.s[joint].angle = (start + (target - start) * p) + 90
            time.sleep(dur / steps)
        self._pos[joint] = target

    def animate(self, name, blocking=True):
        seqs = {
            'greeting': [
                ('base', 35, 0.35), ('top', -22, 0.35),
                (None, None, 0.25),
                ('base', -35, 0.45), ('top', 22, 0.45),
                (None, None, 0.2),
                ('base', 0, 0.35), ('top', 0, 0.35),
            ],
            'thinking': [
                ('mid', 14, 0.38), ('mid', -14, 0.38),
                ('mid', 7, 0.25),  ('mid', 0, 0.25),
            ],
            'happy':    [('base', 18, 0.18), ('base', -18, 0.18),
                         ('base', 9, 0.14), ('base', 0, 0.14)],
            'listening': [('tilt', 12, 0.6)],
            'idle': [('mid', 4 * math.sin(time.time() * 0.5), 2.5)],
        }
        def run():
            for j, a, d in seqs.get(name, []):
                if j: self.move(j, a, d)
                else: time.sleep(d)
        if blocking: run()
        else: threading.Thread(target=run, daemon=True).start()

    def face_track(self, x_offset):
        """x_offset: -1.0 (far left) to +1.0 (far right)"""
        if abs(x_offset) < 0.12: return   # deadzone
        target = -x_offset * 42
        threading.Thread(
            target=self.move, args=('base', target, 0.2),
            daemon=True).start()`,
    test: ["Power on: all servos move to center then stop", "python -c \"from movement import TARSMovement; m=TARSMovement(); m.animate('greeting')\"", "Watch for servo jitter → indicates undersized power supply (use dedicated 5V/2A)", "Verify no joint binding: hand-push each joint through full range"],
    mistakes: ["Powering servos from RPi 5V GPIO pin → max 500mA → brownout", "Forgot i2cdetect -y 1 → PCA9685 not found at 0x40 → power issue", "Over-tightening joint screws → servo stall → burning smell → loosen!", "Not using threading for animations → blocks AI response loop for 1-2s"],
  },
  {
    n: 4, name: "Vision system", dur: "Week 13–16", budget: "₹1,500 additional",
    cv: "danger", icon: "ti-camera",
    obj: "Camera mounted, face detection active, servo tracks your face when you enter the room.",
    hw: ["Pi Camera v2 8MP (CSI ribbon cable included)", "Camera mount bracket (3D print or bent acrylic)"],
    sw: ["picamera2", "opencv-python-headless", "mediapipe"],
    wiring: `Pi Camera v2 → RPi:
  CSI ribbon cable to Camera port
  Enable: sudo raspi-config → Interface → Camera
  Test: libcamera-still -o test.jpg

RPi Zero 2W: has smaller CSI port → needs adapter cable
RPi 4B: standard CSI-2 connector, no adapter needed

Camera mount: center-top of TARS chassis, ~10-15° downward tilt.
Run cable through chassis interior (design cable slot in 3D print).`,
    code: `# vision.py — face detection + servo tracking
import cv2, threading, time
import mediapipe as mp

class TARSVision:
    def __init__(self, movement):
        self.mv = movement
        fd = mp.solutions.face_detection
        self.det = fd.FaceDetection(
            model_selection=0, min_detection_confidence=0.72)
        self.cap = cv2.VideoCapture(0)
        self.cap.set(cv2.CAP_PROP_FRAME_WIDTH, 320)
        self.cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 240)
        self.cap.set(cv2.CAP_PROP_FPS, 15)
        self._last_face = 0; self._active = False

    def start(self):
        self._active = True
        threading.Thread(target=self._loop, daemon=True).start()

    def stop(self): self._active = False

    def _loop(self):
        while self._active:
            ret, frame = self.cap.read()
            if not ret: time.sleep(0.05); continue
            rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            res = self.det.process(rgb)
            if res.detections:
                self._last_face = time.time()
                det = res.detections[0]
                bb = det.location_data.relative_bounding_box
                cx = bb.xmin + bb.width / 2     # 0 → 1
                x_off = (cx - 0.5) * 2          # -1 → +1
                self.mv.face_track(x_off)
            elif time.time() - self._last_face > 6.0:
                self.mv.move('base', 0, 1.2)    # return center
                self._last_face = time.time() + 30
            time.sleep(1 / 15)`,
    test: ["libcamera-still -o test.jpg → confirms camera works", "Stand 1m away → TARS rotates to face you", "Move slowly left/right → tracking follows smoothly", "Leave room 8 seconds → TARS returns to center"],
    mistakes: ["Wrong CSI port on RPi 4 (has 2 ports → use CAM/DISP labeled one)", "mediapipe too slow on Zero 2W → reduce to 160×120 or use lighter dlib", "Tracking oscillates → increase deadzone from 0.12 to 0.20", "Camera pointing wrong direction after chassis assembly → test before final glue"],
  },
  {
    n: 5, name: "Personality system", dur: "Week 17–20", budget: "₹0 (software only)",
    cv: "info", icon: "ti-brain",
    obj: "Full emotion-aware personality engine, context-sensitive humor, emotion→LED/servo mapping, live web dashboard.",
    hw: ["No new hardware required"],
    sw: ["LlamaIndex or LangChain", "APScheduler", "FastAPI WebSockets"],
    wiring: "No new wiring.",
    code: `# memory.py — full RAG memory pipeline
import chromadb, sqlite3, json, time
from datetime import datetime
from sentence_transformers import SentenceTransformer
from openai import OpenAI

class TARSMemory:
    def __init__(self, path="data"):
        self.emb = SentenceTransformer('all-MiniLM-L6-v2')
        cc = chromadb.PersistentClient(f"{path}/chroma")
        self.facts = cc.get_or_create_collection("facts")
        self.convs = cc.get_or_create_collection("conversations")
        self.db = sqlite3.connect(f"{path}/memory.db",
                                   check_same_thread=False)
        self._init(); self.llm = OpenAI()

    def _init(self):
        self.db.executescript("""
            CREATE TABLE IF NOT EXISTS facts(
                id TEXT PRIMARY KEY, cat TEXT,
                fact TEXT, created TEXT);
            CREATE TABLE IF NOT EXISTS convs(
                id TEXT PRIMARY KEY, ts TEXT,
                user TEXT, tars TEXT, emotion TEXT);
        """)

    def _v(self, text):
        return self.emb.encode([text])[0].tolist()

    def store(self, user_msg, tars_resp, emotion="neutral"):
        ts = datetime.now().isoformat(); cid = f"c_{ts}"
        doc = f"User: {user_msg}\\nTARS: {tars_resp}"
        self.convs.add(ids=[cid], embeddings=[self._v(doc)],
                       documents=[doc],
                       metadatas=[{"ts": ts, "emotion": emotion}])
        self.db.execute("INSERT INTO convs VALUES(?,?,?,?,?)",
                        (cid, ts, user_msg, tars_resp, emotion))
        self.db.commit()
        try: self._extract_facts(user_msg)
        except: pass

    def _extract_facts(self, msg):
        r = self.llm.chat.completions.create(
            model="gpt-4o-mini",
            messages=[{"role": "user", "content":
                f'Extract user facts from: "{msg}" as JSON array '
                '[{{"fact":"...","cat":"preference/work/personal/goal"}}]. '
                'Empty array if none. Only JSON.'}])
        for f in json.loads(r.choices[0].message.content):
            fid = f"f_{time.time()}"
            self.facts.add(ids=[fid],
                           embeddings=[self._v(f['fact'])],
                           documents=[f['fact']],
                           metadatas=[{"cat": f.get('cat','general')}])

    def recall(self, query, n=5):
        v = self._v(query)
        f = self.facts.query(query_embeddings=[v], n_results=n)
        c = self.convs.query(query_embeddings=[v], n_results=3)
        return {
            "facts":  f['documents'][0] if f['documents'] else [],
            "recent": c['documents'][0] if c['documents'] else [],
        }`,
    test: ["15 conversations mentioning your name, job, preferences", "Ask TARS \"what do you know about me?\" → should recall facts accurately", "Change humor slider to 5% → response should feel flat", "Say \"I love this!\" → LEDs should go green (positive emotion)"],
    mistakes: ["sentence-transformers reloaded on every request → cache in memory", "ChromaDB growing unbounded → add max 10,000 items with purge policy", "Fact extraction API call per message is expensive → batch every 3 messages", "High sarcasm + high honesty combo = harsh tone → warn user in dashboard"],
  },
  {
    n: 6, name: "Autonomous companion", dur: "Week 21–28", budget: "₹500 additional",
    cv: "success", icon: "ti-robot",
    obj: "Idle behaviors, proactive greetings, mobile dashboard, Tailscale remote access, OTA updates, 24/7 stable operation.",
    hw: ["Optional: PIR HC-SR501 motion sensor ₹80", "Optional: HC-SR04 ultrasonic ₹120"],
    sw: ["APScheduler (idle behaviors)", "Tailscale (free remote access)", "FastAPI + WebSocket", "React dashboard (optional)"],
    wiring: `PIR HC-SR501 → RPi (wake on presence):
  VCC → Pin 2 (5V)
  GND → Pin 6 (GND)
  OUT → Pin 11 (GPIO17) ← interrupt pin

HC-SR04 → RPi (distance awareness):
  VCC   → Pin 2 (5V)
  GND   → Pin 6 (GND)
  TRIG  → Pin 16 (GPIO23)
  ECHO  → Pin 18 (GPIO24) via 1kΩ + 2kΩ divider ← Echo is 5V!
  Note: voltage divider required: 5V × (2kΩ/(1kΩ+2kΩ)) = 3.33V → safe`,
    code: `# main.py — full integrated TARS entry point
import asyncio, logging, json
from core.personality import TARSPersonality
from voice.wake_word import WakeWordDetector
from voice.stt import transcribe_audio
from voice.tts import speak
from hardware.movement import TARSMovement
from hardware.vision import TARSVision
from hardware.leds import TARSLights
from core.memory import TARSMemory
from openai import AsyncOpenAI

log = logging.getLogger("TARS")
logging.basicConfig(level=logging.INFO,
    format="%(asctime)s [TARS] %(message)s")

class TARS:
    def __init__(self, cfg="config.json"):
        self.cfg = json.load(open(cfg))
        self.name = self.cfg.get("user_name", "Operator")
        self.pers = TARSPersonality()
        self.mem  = TARSMemory()
        self.mv   = TARSMovement()
        self.vis  = TARSVision(self.mv)
        self.leds = TARSLights()
        self.llm  = AsyncOpenAI()
        self._conv_active = False
        log.info("All systems nominal.")

    async def run(self):
        self.leds.ready(); self.vis.start()
        self.mv.animate("greeting", blocking=False)
        await speak("TARS online.")
        loop = asyncio.get_event_loop()

        while True:
            self.leds.passive()
            await loop.run_in_executor(None, WakeWordDetector().listen)

            self._conv_active = True
            self.leds.active(); await speak("Yes?")

            while self._conv_active:
                text = await loop.run_in_executor(None, transcribe_audio, 8)
                if not text or len(text.strip()) < 3:
                    self._conv_active = False; break

                self.mv.animate("thinking", blocking=False)
                self.leds.thinking()

                memory = self.mem.recall(text)
                sys_prompt = self.pers.prompt(
                    self.name, memory.get("facts", []))

                msgs = [{"role": "system", "content": sys_prompt}]
                for h in memory.get("recent", [])[-3:]:
                    parts = h.split("\\nTARS: ")
                    if len(parts) == 2:
                        msgs += [
                            {"role":"user","content":parts[0].replace("User:","").strip()},
                            {"role":"assistant","content":parts[1]}
                        ]
                msgs.append({"role":"user","content":text})

                r = await self.llm.chat.completions.create(
                    model="gpt-4o-mini", messages=msgs)
                resp = r.choices[0].message.content

                self.mv.animate("happy", blocking=False)
                self.leds.speaking()
                await speak(resp)

                emotion = self.pers.detect_emotion(text)
                self.mem.store(text, resp, emotion)
                self.leds.active()

                end_words = ["bye","goodbye","sleep","stop","thanks"]
                if any(w in text.lower() for w in end_words):
                    self._conv_active = False

if __name__ == "__main__":
    asyncio.run(TARS().run())`,
    test: ["Full pipeline: wake word → 10-turn conversation → memory recall", "24-hour stability test: python main.py >> log.txt 2>&1", "Access dashboard from phone: http://TARS_IP:8000", "Test Tailscale remote access from outside home network"],
    mistakes: ["Not running as systemd service → dies on reboot (see Software tab)", "Blocking the asyncio event loop with synchronous code → use run_in_executor", "Memory growing unbounded → add 90-day purge policy to ChromaDB", "Audio feedback loop (mic picks up speaker) → use directional mic + software VAD gate"],
  },
  {
    n: 7, name: "Near film quality", dur: "Month 7–12", budget: "₹25K–₹75K additional",
    cv: "warning", icon: "ti-movie",
    obj: "Upgrade compute/audio/servos/chassis. Local 8B LLM. ElevenLabs voice. Closest achievable solo version.",
    hw: ["RPi 5 8GB or Jetson Orin NX", "DS3218 or Dynamixel servos ×4", "ElevenLabs API (cloud)", "Intel RealSense D435i (optional)", "CNC aluminum joint pieces from Pune local shop"],
    sw: ["Ollama (local LLM runner)", "ElevenLabs Python SDK", "PyRealSense2", "React + Tailwind dashboard"],
    wiring: `Jetson Orin NX carrier board:
  USB 3.0 → RealSense D435i (plug and play)
  CSI     → Backup camera (if needed)
  Dynamixel: U2D2 adapter → USB → Dynamixel SDK
  All previous I2C GPIO wiring is compatible

DS3218 servo: identical wiring to MG90S but:
  Requires 6–7.4V for full 25kg·cm torque
  Use separate 2S LiPo (7.4V) for servo power
  Logic signal still 3.3V compatible

ElevenLabs integration:
  pip install elevenlabs
  from elevenlabs.client import ElevenLabs
  client = ElevenLabs(api_key="...")
  audio = client.generate(text="...", voice="your_tars_voice_id")`,
    code: `# config.json — full system configuration
{
  "user_name": "YOUR_NAME",
  "wake_words": ["hey tars", "tars"],
  "ai": {
    "primary": "openai",
    "model": "gpt-4o-mini",
    "fallback_local": true,
    "local_model": "llama3.2:3b",
    "local_url": "http://localhost:11434/v1",
    "smart_route": true
  },
  "voice": {
    "stt": "faster-whisper",
    "stt_model": "base",
    "tts": "elevenlabs",
    "elevenlabs_voice_id": "YOUR_TARS_VOICE_ID",
    "tts_fallback": "coqui",
    "response_stream": true
  },
  "personality": {
    "defaults": {
      "humor": 75, "honesty": 90, "sarcasm": 60,
      "curiosity": 80, "formality": 20
    }
  },
  "movement": {
    "joints": ["base","mid","top","tilt"],
    "idle_interval_min": 120,
    "idle_interval_max": 600,
    "face_track_enabled": true
  },
  "memory": {
    "max_facts": 5000,
    "max_conversations": 10000,
    "purge_after_days": 90
  },
  "api_budget_monthly_usd": 12
}`,
    test: ["Benchmark: time ollama run llama3.2:3b \"hello\" → target < 5s on Jetson", "A/B voice test: pyttsx3 vs ElevenLabs (difference is dramatic)", "Dynamixel SDK: python -c \"from dynamixel_sdk import *; print('ok')\"", "RealSense: realsense-viewer → verify depth stream"],
    mistakes: ["Skipping chassis v2 (v1 has cable management issues you'll regret)", "Not budgeting API costs: ElevenLabs ₹900/mo + OpenAI ₹500/mo", "Jetson thermal throttling in closed chassis → add 5V fan, cut ventilation holes", "Attempting Phase 7 before Phase 6 is stable → always complete previous phase first"],
  },
];

const AI_MODELS = [
  { name: "GPT-4o-mini", vendor: "OpenAI", type: "cloud", cost: "$0.15/1M in", costInr: "₹13/1M", latency: "0.5–1.5s", intel: 9, tars: 9.5, cv: "success", verdict: "Best for ₹10K–₹25K", note: "Perfect cost/quality balance. 50 chats/day ≈ ₹400–600/month. Best first choice." },
  { name: "Claude Haiku 3.5", vendor: "Anthropic", type: "cloud", cost: "$0.80/1M in", costInr: "₹67/1M", latency: "0.3–1.0s", intel: 9, tars: 9.2, cv: "info", verdict: "Best personality fidelity", note: "Best at following complex personality instructions. Fastest Anthropic model. Great TARS character adherence." },
  { name: "Gemini 2.0 Flash", vendor: "Google", type: "cloud", cost: "$0.10/1M in", costInr: "₹8/1M", latency: "0.3–0.8s", intel: 8.5, tars: 8.0, cv: "success", verdict: "Cheapest cloud option", note: "Lowest cost. Has a generous free tier. Good multimodal. Slightly less personality depth than GPT/Claude." },
  { name: "GPT-4o", vendor: "OpenAI", type: "cloud", cost: "$2.50/1M in", costInr: "₹210/1M", latency: "1–3s", intel: 10, tars: 7.5, cv: "warning", verdict: "Most intelligent (expensive)", note: "Best quality but ₹2,000–5,000/month at moderate use. Use only for ₹1L build or special queries." },
  { name: "Llama 3.2 3B", vendor: "Meta (local)", type: "local", cost: "Free (electricity)", costInr: "₹0 API", latency: "8–15s (RPi 4), 2–3s (Jetson)", intel: 6.5, tars: 5.0, cv: "danger", verdict: "Best free/offline fallback", note: "Via Ollama. Free forever. Adequate for basic chat. Too slow for primary voice interaction on RPi." },
  { name: "Mistral 7B", vendor: "Mistral (local)", type: "local", cost: "Free (electricity)", costInr: "₹0 API", latency: "30–60s (RPi 4), 5–8s (Jetson)", intel: 7.5, tars: 6.0, cv: "danger", verdict: "Best local quality", note: "Needs 8GB RAM. Good for offline operation on Jetson. Use as fallback when internet is down." },
];

const MONTHS = [
  { n:1, title:"Foundation",    tasks:["Week 1–2: RPi setup, SSH, Python environment, complete Phase 1 (hello_tars.py)", "Week 3: OpenAI API, first conversation loop", "Week 4: Wake word + LED feedback — TARS responds to 'Hey TARS'"] },
  { n:2, title:"Intelligence",  tasks:["Week 5: PersonalityEngine with 5 trait sliders, config file", "Week 6: ChromaDB memory — fact extraction and recall working", "Week 7: FastAPI dashboard — control personality from phone browser", "Week 8: Phase 2 complete. 2-hour stability test."] },
  { n:3, title:"Movement",      tasks:["Week 9–10: Learn Fusion 360 basics, order 3D prints from iMakr Pune or 3dshop.in", "Week 11: Wire PCA9685 + servos, calibrate servo range", "Week 12: 5 animations working: greeting, thinking, happy, idle, listening"] },
  { n:4, title:"Vision",        tasks:["Week 13: Camera mounted, libcamera working, MediaPipe detecting faces at 15fps", "Week 14–15: Face tracking servo working with deadzone tuning", "Week 16: Optimized, Phase 4 complete"] },
  { n:5, title:"Personality",   tasks:["Week 17–18: Full PersonalityEngine + emotion detection + LED mapping", "Week 19: LlamaIndex RAG system integrated and tested over 50+ conversations", "Week 20: 8-hour autonomous operation test passing"] },
  { n:6, title:"Integration",   tasks:["Week 21: Mobile dashboard (React or plain HTML+JS)", "Week 22: Tailscale remote access + git OTA update mechanism", "Week 23–24: 24-hour stability test + bug sprint. Phase 6 complete."] },
  { n:7, title:"Audio upgrade", tasks:["Week 25–26: ElevenLabs voice integration — major quality jump", "Week 27: Chassis v2 in PETG with proper cable management", "Week 28: Ollama + Llama 3.2 3B local offline fallback"] },
  { n:8, title:"Vision+",       tasks:["Week 29–30: MediaPipe hand gesture recognition", "Week 31: YOLO-nano object detection + room awareness", "Week 32: Face recognition (DeepFace library)"] },
  { n:9, title:"Hardware v2",   tasks:["Week 33–34: Upgrade to RPi 5 + NVMe (or Jetson Orin NX if budget)", "Week 35: DS3218 digital servos for precise quiet movement", "Week 36: Knowledge graph relationship memory"] },
  { n:10, title:"Refinement",   tasks:["Week 37: Full pipeline profiling — reduce E2E latency to <2s", "Week 38: Robustness: handle WiFi outage, API down, servo failure gracefully", "Week 39–40: Complete technical documentation, wiring diagrams in KiCad"] },
  { n:11, title:"Film quality", tasks:["Week 41: Jetson migration (if budget allows)", "Week 42: CNC aluminum joint pieces from Pune local CNC shop", "Week 43: TARS sound effects library + boot sequence", "Week 44: Interactive teaching — TARS learns mid-conversation"] },
  { n:12, title:"Launch",       tasks:["Week 45: 48-hour stress test, power consumption optimization", "Week 46: Demo video, open-source on GitHub, Hackaday + r/robotics post", "Week 47–48: Assess startup potential. Define MVP for v1.0 product."] },
];

/* ─── COMPONENTS ─── */
function Pill({ cv_type, children }) {
  const bgs = { info: cv.bgInfo, success: cv.bgSuccess, warning: cv.bgWarn, danger: cv.bgDanger };
  const txs = { info: cv.tInfo, success: cv.tSuccess, warning: cv.tWarn, danger: cv.tDanger };
  return (
    <span style={{
      display: "inline-block", padding: "2px 8px",
      background: bgs[cv_type] || cv.bg2,
      color: txs[cv_type] || cv.t2,
      borderRadius: cv.radMd, fontSize: "11px", fontWeight: "500",
    }}>{children}</span>
  );
}

function Card({ children, cv_type, style }) {
  const borders = { info: cv.bInfo, success: cv.bSuccess, warning: cv.bWarn, danger: cv.bDanger };
  return (
    <div style={{
      background: cv.bg1, border: `0.5px solid ${borders[cv_type] || cv.bt}`,
      borderRadius: cv.radLg, padding: "1rem 1.25rem", ...style,
    }}>{children}</div>
  );
}

function SCard({ children, style }) {
  return (
    <div style={{
      background: cv.bg2, borderRadius: cv.radMd,
      padding: "0.75rem 1rem", ...style,
    }}>{children}</div>
  );
}

function H2({ children }) {
  return <h2 style={{ fontSize: "18px", fontWeight: "500", color: cv.t1, margin: "0 0 4px" }}>{children}</h2>;
}

function H3({ children }) {
  return <h3 style={{ fontSize: "14px", fontWeight: "500", color: cv.t2, margin: "0 0 10px", textTransform: "none" }}>{children}</h3>;
}

function Label({ children, cv_type }) {
  const txs = { info: cv.tInfo, success: cv.tSuccess, warning: cv.tWarn, danger: cv.tDanger };
  return (
    <p style={{ fontSize: "12px", fontWeight: "500", color: txs[cv_type] || cv.t3, margin: "0 0 8px", textTransform: "uppercase", letterSpacing: "0.08em" }}>
      {children}
    </p>
  );
}

function Code({ children }) {
  return (
    <pre style={{
      background: cv.bg2, border: `0.5px solid ${cv.bt}`,
      borderRadius: cv.radMd, padding: "1rem",
      fontFamily: cv.mono, fontSize: "12px", lineHeight: "1.6",
      color: cv.t2, overflowX: "auto", margin: "10px 0",
    }}>{children}</pre>
  );
}

function Accordion({ title, children, cv_type, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen || false);
  const borders = { info: cv.bInfo, success: cv.bSuccess, warning: cv.bWarn, danger: cv.bDanger };
  return (
    <div style={{ border: `0.5px solid ${cv.bt}`, borderRadius: cv.radMd, marginBottom: "8px", overflow: "hidden" }}>
      <button onClick={() => setOpen(o => !o)} style={{
        width: "100%", padding: "10px 14px", background: cv.bg2, border: "none",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        cursor: "pointer", borderLeft: `3px solid ${borders[cv_type] || cv.bt}`,
      }}>
        <span style={{ fontSize: "13px", fontWeight: "500", color: cv.t1 }}>{title}</span>
        <i className={`ti ${open ? "ti-chevron-up" : "ti-chevron-down"}`} aria-hidden="true"
           style={{ fontSize: "14px", color: cv.t3 }} />
      </button>
      {open && (
        <div style={{ padding: "12px 14px", background: cv.bg1, borderTop: `0.5px solid ${cv.bt}` }}>
          {children}
        </div>
      )}
    </div>
  );
}

function RatingBar({ value, max = 10, cv_type }) {
  const fills = { info: cv.tInfo, success: cv.tSuccess, warning: cv.tWarn, danger: cv.tDanger };
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
      <div style={{ flex: 1, height: "4px", background: cv.bg2, borderRadius: "2px", overflow: "hidden" }}>
        <div style={{ width: `${(value / max) * 100}%`, height: "100%", background: fills[cv_type] || cv.t3, borderRadius: "2px" }} />
      </div>
      <span style={{ fontSize: "11px", color: cv.t3, minWidth: "22px", textAlign: "right" }}>{value}</span>
    </div>
  );
}

/* ─── TAB SECTIONS ─── */

function OverviewSection() {
  return (
    <div>
      <h2 style={{ fontSize: "22px", fontWeight: "500", margin: "0 0 4px", color: cv.t1 }}>TARS: The honest engineering blueprint</h2>
      <p style={{ fontSize: "14px", color: cv.t2, margin: "0 0 24px", lineHeight: "1.7" }}>
        A complete build guide for a Java developer starting from scratch. No theoretical answers.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "12px", marginBottom: "20px" }}>
        {[
          { icon: "ti-check", cv: "success", title: "Spirit of TARS", desc: "Wit, honesty, adjustable personality, memory, voice conversations. Fully achievable at ₹10K." },
          { icon: "ti-adjustments", cv: "warning", title: "Form of TARS", desc: "Rectangular chassis, rotation joints, face tracking. Achievable at ₹25K with 3D printing." },
          { icon: "ti-x", cv: "danger", title: "Movie TARS", desc: "Full-size, hydraulic, aerospace aluminum. Not solo achievable. See Reality Check tab." },
        ].map(x => (
          <Card key={x.title} cv_type={x.cv}>
            <i className={`ti ${x.icon}`} aria-hidden="true" style={{ fontSize: "20px", color: { success: cv.tSuccess, warning: cv.tWarn, danger: cv.tDanger }[x.cv], marginBottom: "8px", display: "block" }} />
            <p style={{ fontSize: "13px", fontWeight: "500", color: cv.t1, margin: "0 0 6px" }}>{x.title}</p>
            <p style={{ fontSize: "12px", color: cv.t2, margin: 0, lineHeight: "1.5" }}>{x.desc}</p>
          </Card>
        ))}
      </div>

      <Card style={{ marginBottom: "16px" }}>
        <H3>Recommended build path</H3>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {[
            { b: "₹10,000", n: "TARS-ZERO", d: "Month 1–2", sub: "Talking AI companion — start here regardless of budget", cv: "success" },
            { b: "₹25,000", n: "TARS-ONE", d: "Month 3–6", sub: "TARS chassis, 3 joints, camera, face tracking", cv: "info" },
            { b: "₹50,000", n: "TARS-PRIME", d: "Month 7–9", sub: "RPi 5, digital servos, AI accelerator, full vision", cv: "warning" },
            { b: "₹1,00,000", n: "TARS-ULTRA", d: "Month 10–12", sub: "Jetson, Dynamixel, RealSense, local 8B LLM", cv: "danger" },
          ].map((t, i) => (
            <SCard key={i} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <Pill cv_type={t.cv}>{t.b}</Pill>
              <span style={{ fontWeight: "500", fontSize: "13px", color: cv.t1, minWidth: "100px" }}>{t.n}</span>
              <span style={{ fontSize: "12px", color: cv.t3, minWidth: "70px" }}>{t.d}</span>
              <span style={{ fontSize: "12px", color: cv.t2 }}>{t.sub}</span>
            </SCard>
          ))}
        </div>
      </Card>

      <Card cv_type="info">
        <Label cv_type="info">Critical advice for a software developer starting robotics</Label>
        <p style={{ fontSize: "13px", color: cv.t2, lineHeight: "1.7", margin: "0 0 10px" }}>
          <strong style={{ color: cv.t1 }}>Do not buy hardware before software works.</strong> Build the TARS-ZERO
          voice system on your laptop first. Your Java background is your superpower for system architecture
          and async patterns. The challenge will be hardware debugging — servo jitter, audio pipeline
          glitches, I2C conflicts — not the AI code.
        </p>
        <p style={{ fontSize: "13px", color: cv.t2, lineHeight: "1.7", margin: 0 }}>
          <strong style={{ color: cv.t1 }}>Start with cloud LLM, not local.</strong> Local models
          on RPi are 10–30x slower. GPT-4o-mini costs ~₹400/month at normal use.
          Optimize for iteration speed first, cost later.
          <strong style={{ color: cv.t1 }}> Phase 1 takes 2 weeks and costs ₹2,500. Start today.</strong>
        </p>
      </Card>
    </div>
  );
}

function BudgetSection() {
  const [active, setActive] = useState("zero");
  const tier = TIERS.find(t => t.id === active);
  const cvMap = { info: "info", success: "success", warning: "warning", danger: "danger" };

  return (
    <div>
      <h2 style={{ fontSize: "22px", fontWeight: "500", margin: "0 0 4px", color: cv.t1 }}>Budget tiers</h2>
      <p style={{ fontSize: "14px", color: cv.t2, margin: "0 0 20px" }}>Complete parts lists with real Indian market prices and purchase links.</p>

      <div style={{ display: "flex", gap: "8px", marginBottom: "20px", flexWrap: "wrap" }}>
        {TIERS.map(t => (
          <button key={t.id} onClick={() => setActive(t.id)} style={{
            padding: "8px 16px", borderRadius: cv.radMd,
            border: `0.5px solid ${active === t.id ? { info: cv.tInfo, success: cv.tSuccess, warning: cv.tWarn, danger: cv.tDanger }[t.cv_accent] : cv.b2}`,
            background: active === t.id ? { info: cv.bgInfo, success: cv.bgSuccess, warning: cv.bgWarn, danger: cv.bgDanger }[t.cv_accent] : "transparent",
            color: active === t.id ? { info: cv.tInfo, success: cv.tSuccess, warning: cv.tWarn, danger: cv.tDanger }[t.cv_accent] : cv.t2,
            cursor: "pointer", fontSize: "13px", fontWeight: "500",
          }}>{t.budget} {t.name}</button>
        ))}
      </div>

      {tier && (
        <div key={tier.id}>
          <Card cv_type={tier.cv_accent} style={{ marginBottom: "14px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "10px" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
                  <H2>{tier.name}</H2>
                  <Pill cv_type={tier.cv_accent}>{tier.sub}</Pill>
                </div>
                <p style={{ fontSize: "13px", color: cv.t2, margin: 0 }}>{tier.goal}</p>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: "22px", fontWeight: "500", color: cv.t1 }}>{tier.total}</div>
                <div style={{ fontSize: "11px", color: cv.t3 }}>hardware cost</div>
              </div>
            </div>
            <SCard style={{ marginTop: "12px" }}>
              <p style={{ fontSize: "12px", color: cv.tWarn, margin: 0 }}>
                <i className="ti ti-info-circle" aria-hidden="true" style={{ marginRight: "6px" }} />
                {tier.leftover}
              </p>
            </SCard>
          </Card>

          <Card style={{ marginBottom: "14px" }}>
            <H3>Complete parts list</H3>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px", tableLayout: "fixed" }}>
                <thead>
                  <tr style={{ borderBottom: `0.5px solid ${cv.bt}` }}>
                    {["Component", "Model / spec", "Price", "Buy from", "Alternative"].map((h, i) => (
                      <th key={h} style={{ padding: "6px 8px", textAlign: "left", color: cv.t3, fontWeight: "500", width: ["22%","22%","10%","23%","23%"][i] }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tier.parts.map((p, i) => (
                    <tr key={i} style={{ borderBottom: `0.5px solid ${cv.bt}`, background: i % 2 === 1 ? cv.bg2 : "transparent" }}>
                      <td style={{ padding: "7px 8px", color: cv.t1, fontWeight: "500", overflow: "hidden" }}>{p[0]}</td>
                      <td style={{ padding: "7px 8px", color: cv.t2, fontFamily: cv.mono, fontSize: "11px", overflow: "hidden" }}>{p[1]}</td>
                      <td style={{ padding: "7px 8px", fontWeight: "500", whiteSpace: "nowrap", color: { info: cv.tInfo, success: cv.tSuccess, warning: cv.tWarn, danger: cv.tDanger }[tier.cv_accent] }}>{p[2]}</td>
                      <td style={{ padding: "7px 8px", color: cv.tInfo, fontSize: "11px", overflow: "hidden" }}>{p[3]}</td>
                      <td style={{ padding: "7px 8px", color: cv.t3, fontSize: "11px", overflow: "hidden" }}>{p[4]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "14px" }}>
            <Card>
              <Label cv_type="success">What works at this tier</Label>
              {tier.gets.map((g, i) => (
                <div key={i} style={{ fontSize: "12px", color: cv.t2, padding: "3px 0", display: "flex", gap: "6px" }}>
                  <i className="ti ti-check" aria-hidden="true" style={{ fontSize: "13px", color: cv.tSuccess, flexShrink: 0, marginTop: "1px" }} />{g}
                </div>
              ))}
            </Card>
            <Card>
              <Label cv_type="danger">Not included</Label>
              {tier.misses.map((m, i) => (
                <div key={i} style={{ fontSize: "12px", color: cv.t3, padding: "3px 0", display: "flex", gap: "6px" }}>
                  <i className="ti ti-minus" aria-hidden="true" style={{ fontSize: "13px", color: cv.tDanger, flexShrink: 0, marginTop: "1px" }} />{m}
                </div>
              ))}
              <SCard style={{ marginTop: "12px" }}>
                <p style={{ fontSize: "11px", color: cv.tWarn, margin: 0, lineHeight: "1.5" }}>{tier.apiRec}</p>
              </SCard>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}

function PhasesSection() {
  const [active, setActive] = useState(1);
  const phase = PHASES.find(p => p.n === active);

  return (
    <div>
      <h2 style={{ fontSize: "22px", fontWeight: "500", margin: "0 0 4px", color: cv.t1 }}>Build phases</h2>
      <p style={{ fontSize: "14px", color: cv.t2, margin: "0 0 20px" }}>7 phases from proof of concept to near film-quality TARS. Complete each before moving on.</p>

      <div style={{ display: "flex", gap: "6px", marginBottom: "20px", flexWrap: "wrap" }}>
        {PHASES.map(p => (
          <button key={p.n} onClick={() => setActive(p.n)} style={{
            padding: "6px 12px", borderRadius: cv.radMd,
            border: `0.5px solid ${active === p.n ? { success: cv.bSuccess, info: cv.bInfo, warning: cv.bWarn, danger: cv.bDanger }[p.cv] : cv.b2}`,
            background: active === p.n ? { success: cv.bgSuccess, info: cv.bgInfo, warning: cv.bgWarn, danger: cv.bgDanger }[p.cv] : "transparent",
            color: active === p.n ? { success: cv.tSuccess, info: cv.tInfo, warning: cv.tWarn, danger: cv.tDanger }[p.cv] : cv.t3,
            cursor: "pointer", fontSize: "12px", fontWeight: "500",
          }}>
            <i className={`ti ${p.icon}`} aria-hidden="true" style={{ marginRight: "4px" }} />
            Phase {p.n}
          </button>
        ))}
      </div>

      {phase && (
        <div key={phase.n}>
          <Card cv_type={phase.cv} style={{ marginBottom: "14px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px", marginBottom: "8px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <i className={`ti ${phase.icon}`} aria-hidden="true" style={{ fontSize: "20px", color: { success: cv.tSuccess, info: cv.tInfo, warning: cv.tWarn, danger: cv.tDanger }[phase.cv] }} />
                <H2>Phase {phase.n}: {phase.name}</H2>
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                <Pill cv_type="info">{phase.dur}</Pill>
                <Pill cv_type={phase.cv}>{phase.budget}</Pill>
              </div>
            </div>
            <p style={{ fontSize: "13px", color: cv.t2, margin: 0 }}><strong style={{ color: cv.t1 }}>Objective:</strong> {phase.obj}</p>
          </Card>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "12px" }}>
            <Card>
              <Label>Hardware needed</Label>
              {phase.hw.map((h, i) => (
                <div key={i} style={{ fontSize: "12px", color: cv.t2, padding: "2px 0", display: "flex", gap: "6px" }}>
                  <i className="ti ti-cpu" aria-hidden="true" style={{ fontSize: "13px", color: cv.t3, flexShrink: 0 }} />{h}
                </div>
              ))}
            </Card>
            <Card>
              <Label>Software needed</Label>
              {phase.sw.map((s, i) => (
                <div key={i} style={{ fontSize: "12px", color: cv.tInfo, padding: "2px 0", display: "flex", gap: "6px", fontFamily: cv.mono }}>
                  <i className="ti ti-terminal" aria-hidden="true" style={{ fontSize: "13px", color: cv.t3, flexShrink: 0, fontFamily: "inherit" }} />{s}
                </div>
              ))}
            </Card>
          </div>

          <Accordion title="Wiring diagram" cv_type={phase.cv}>
            <Code>{phase.wiring}</Code>
          </Accordion>

          <Accordion title="Step-by-step build instructions" cv_type={phase.cv} defaultOpen>
            <ol style={{ paddingLeft: "18px", margin: 0 }}>
              {phase.steps.map((s, i) => (
                <li key={i} style={{ fontSize: "12px", color: cv.t2, padding: "5px 0", lineHeight: "1.5" }}>{s}</li>
              ))}
            </ol>
          </Accordion>

          <Accordion title="Code example" cv_type={phase.cv} defaultOpen>
            <Code>{phase.code}</Code>
          </Accordion>

          <Accordion title="Testing procedure" cv_type="success">
            <ol style={{ paddingLeft: "18px", margin: 0 }}>
              {phase.test.map((t, i) => (
                <li key={i} style={{ fontSize: "12px", color: cv.t2, padding: "4px 0" }}>{t}</li>
              ))}
            </ol>
          </Accordion>

          <Accordion title="Common mistakes and fixes" cv_type="warning">
            <ul style={{ paddingLeft: "18px", margin: 0 }}>
              {phase.mistakes.map((m, i) => (
                <li key={i} style={{ fontSize: "12px", color: cv.tWarn, padding: "4px 0", lineHeight: "1.4" }}>{m}</li>
              ))}
            </ul>
          </Accordion>
        </div>
      )}
    </div>
  );
}

function SoftwareSection() {
  return (
    <div>
      <h2 style={{ fontSize: "22px", fontWeight: "500", margin: "0 0 4px", color: cv.t1 }}>Software architecture</h2>
      <p style={{ fontSize: "14px", color: cv.t2, margin: "0 0 20px" }}>Project structure, system flow, calculations, and deployment.</p>

      <Accordion title="Project folder structure" cv_type="info" defaultOpen>
        <Code>{`tars/
├── main.py                 # Entry point + async run loop
├── config.json             # All config (user_name, API keys, traits)
├── requirements.txt
│
├── core/
│   ├── personality.py      # PersonalityEngine (5 trait sliders)
│   ├── memory.py           # TARSMemory (ChromaDB + SQLite + fact extraction)
│   └── ai_client.py        # Unified LLM interface (OpenAI/Anthropic/Ollama)
│
├── voice/
│   ├── wake_word.py        # openWakeWord integration
│   ├── stt.py              # Whisper STT (faster-whisper)
│   ├── tts.py              # TTS router (pyttsx3/Coqui/ElevenLabs)
│   └── audio.py            # Recording/playback + voice activity detection
│
├── hardware/
│   ├── movement.py         # TARSMovement (PCA9685 + servo animations)
│   ├── vision.py           # TARSVision (camera + face detection/tracking)
│   ├── leds.py             # TARSLights (WS2812B mood lighting)
│   └── display.py          # OLED/TFT face expressions
│
├── api/
│   ├── server.py           # FastAPI dashboard server
│   └── routes/
│       ├── personality.py  # GET/POST /personality traits
│       ├── memory.py       # GET /memory/facts, DELETE /memory/reset
│       └── system.py       # GET /status, POST /shutdown
│
└── data/
    ├── personality.json    # Persisted trait values
    ├── chroma/             # ChromaDB vector store
    ├── memory.db           # SQLite conversations + facts
    └── models/             # Local model cache`}</Code>
      </Accordion>

      <Accordion title="System flow diagram (ASCII)" cv_type="info">
        <Code>{`MICROPHONE ──► Wake Word (openWakeWord)
                     │ detected
                     ▼
              Record audio (sounddevice + VAD)
                     │
                     ▼
          STT: faster-whisper base (local)
                     │ text
                     ▼
          Context builder:
          ┌─────────────────────────────┐
          │ memory.recall(query)         │
          │ personality.prompt(user)     │
          │ conversation_history[-6]     │
          └─────────────────────────────┘
                     │
                     ▼
          LLM: GPT-4o-mini / Claude Haiku / Llama
                     │ response text
                     ▼
SPEAKER ◄── TTS: pyttsx3 / Coqui / ElevenLabs

ASYNC SIDE EFFECTS (non-blocking threads):
  ├── movement.animate(state)     → PCA9685 → servos
  ├── leds.set_state(emotion)     → WS2812B strip
  ├── display.show_emotion()      → OLED / TFT
  ├── memory.store(conv, facts)   → ChromaDB + SQLite
  └── vision.track_face()         → camera → servo.face_track()`}</Code>
      </Accordion>

      <Accordion title="Systemd service (auto-start on boot)" cv_type="success">
        <Code>{`# /etc/systemd/system/tars.service
[Unit]
Description=TARS Robot Companion
After=network-online.target sound.target
Wants=network-online.target

[Service]
Type=simple
User=pi
WorkingDirectory=/home/pi/tars
Environment=OPENAI_KEY=sk-your-key-here
Environment=PYTHONPATH=/home/pi/tars
ExecStart=/home/pi/tars/venv/bin/python main.py
Restart=always
RestartSec=5
StandardOutput=append:/var/log/tars.log
StandardError=append:/var/log/tars.log

[Install]
WantedBy=multi-user.target

# Enable: sudo systemctl enable tars && sudo systemctl start tars
# View logs: sudo journalctl -u tars -f
# Update: git pull && sudo systemctl restart tars`}</Code>
      </Accordion>

      <Accordion title="Torque + battery calculations" cv_type="warning">
        <Code>{`SERVO TORQUE — Desktop TARS panels:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Panel: 150mm × 50mm × 20mm, PETG 40% infill ≈ 65g

Torque = mass × gravity × lever_arm
       = 0.065 kg × 9.8 m/s² × 0.075 m = 0.048 N·m = 0.49 kg·cm

SG90  spec: 1.8 kg·cm → safety factor  3.7x ✓ (light panels ok)
MG90S spec: 2.2 kg·cm → safety factor  4.5x ✓ (recommended)
DS3218 spec: 25 kg·cm → safety factor 51.0x ✓ (premium tier)

BATTERY RUNTIME — ₹25K build (RPi 4B + 4× MG90S):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Component           Current @ 5V
────────────────────────────────
Raspberry Pi 4B         600 mA
4× MG90S (active avg)   400 mA
Pi Camera v2             50 mA
30× WS2812B (30% bright) 180 mA
5W speaker               200 mA
OLED + IMU + misc         45 mA
────────────────────────────────
TOTAL ACTIVE:          ≈ 1,475 mA at 5V

18650 pack (4× 2500mAh 2S2P → 5V effective):
Runtime = 5000 mAh × 0.85 efficiency / 1475 mA ≈ 2.9 hours

RECOMMENDED: 10000mAh USB power bank (₹900)
Runtime = 10000 × 0.75 / 1475 ≈ 5.1 hours  ← Easier + built-in BMS`}</Code>
      </Accordion>

      <Accordion title="requirements.txt (full)" cv_type="info">
        <Code>{`# Core AI
openai>=1.30.0
anthropic>=0.25.0          # for Claude integration

# Voice pipeline
openWakeWord>=0.5.0
faster-whisper>=1.0.0      # optimized Whisper for RPi
pyttsx3>=2.90              # local TTS (free)
sounddevice>=0.4.6
numpy>=1.24.0
wave                        # stdlib

# Optional premium TTS
elevenlabs>=1.0.0

# Memory system
chromadb>=0.4.0
sentence-transformers>=2.2.2
sqlite3                     # stdlib

# Hardware
adafruit-circuitpython-pca9685>=3.4.0
adafruit-circuitpython-motor>=3.4.0
RPi.GPIO>=0.7.0
rpi_ws281x>=4.3.4          # WS2812B LEDs
luma.oled>=3.12.0          # OLED display
picamera2>=0.3.12          # Pi Camera

# Vision
opencv-python-headless>=4.9.0
mediapipe>=0.10.0

# Web dashboard
fastapi>=0.110.0
uvicorn>=0.29.0
websockets>=12.0

# Utilities
APScheduler>=3.10.0        # idle behaviors
python-dotenv>=1.0.0
loguru>=0.7.2`}</Code>
      </Accordion>
    </div>
  );
}

function AISection() {
  return (
    <div>
      <h2 style={{ fontSize: "22px", fontWeight: "500", margin: "0 0 4px", color: cv.t1 }}>AI model comparison</h2>
      <p style={{ fontSize: "14px", color: cv.t2, margin: "0 0 20px" }}>Cloud vs local · Cost analysis · TARS personality fidelity score</p>

      <Card style={{ marginBottom: "16px" }}>
        <H3>Model comparison</H3>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px", tableLayout: "fixed" }}>
            <thead>
              <tr style={{ borderBottom: `0.5px solid ${cv.bt}` }}>
                {["Model", "Type", "Cost (API)", "Cost (INR)", "Latency", "Intelligence", "TARS score", "Verdict"].map((h, i) => (
                  <th key={h} style={{ padding: "7px 8px", textAlign: "left", color: cv.t3, fontWeight: "500", width: ["16%","8%","13%","10%","14%","10%","10%","19%"][i] }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {AI_MODELS.map((m, i) => (
                <tr key={i} style={{ borderBottom: `0.5px solid ${cv.bt}`, background: i % 2 === 1 ? cv.bg2 : "transparent" }}>
                  <td style={{ padding: "8px", fontWeight: "500", color: cv.t1 }}>{m.name}</td>
                  <td style={{ padding: "8px" }}><Pill cv_type={m.type === "cloud" ? "info" : "warning"}>{m.type}</Pill></td>
                  <td style={{ padding: "8px", fontFamily: cv.mono, fontSize: "11px", color: cv.t2 }}>{m.cost}</td>
                  <td style={{ padding: "8px", fontWeight: "500", color: { success: cv.tSuccess, info: cv.tInfo, warning: cv.tWarn, danger: cv.tDanger }[m.cv] }}>{m.costInr}</td>
                  <td style={{ padding: "8px", fontSize: "11px", color: cv.t2 }}>{m.latency}</td>
                  <td style={{ padding: "8px" }}><RatingBar value={m.intel} cv_type={m.cv} /></td>
                  <td style={{ padding: "8px" }}><RatingBar value={m.tars} cv_type={m.cv} /></td>
                  <td style={{ padding: "8px" }}><Pill cv_type={m.cv}>{m.verdict}</Pill></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {AI_MODELS.map((m, i) => (
        <Accordion key={i} title={`${m.name} — ${m.vendor}`} cv_type={m.cv}>
          <p style={{ fontSize: "12px", color: cv.t2, margin: "0 0 10px", lineHeight: "1.6" }}>{m.note}</p>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <Pill cv_type={m.cv}>{m.costInr}</Pill>
            <Pill cv_type="info">Latency: {m.latency}</Pill>
            <Pill cv_type="info">Intelligence: {m.intel}/10</Pill>
            <Pill cv_type={m.cv}>TARS score: {m.tars}/10</Pill>
          </div>
        </Accordion>
      ))}

      <Card cv_type="warning" style={{ marginTop: "16px" }}>
        <Label cv_type="warning">Recommended AI stack by build tier</Label>
        <Code>{`TARS-ZERO (₹10K):
  LLM: GPT-4o-mini   ($0.15/1M → ~₹400-600/month at normal use)
  STT: Whisper Tiny  (local, fast enough on Zero 2W)
  TTS: pyttsx3       (local, free, male voice, acceptable quality)
  Wake: openWakeWord (free, local)

TARS-ONE (₹25K):
  LLM: Claude Haiku 3.5  (best personality instruction-following)
  STT: faster-whisper base (local, ~1.5s on RPi 4)
  TTS: ElevenLabs         (cloud, ₹900/mo — huge quality jump)
  Wake: openWakeWord with custom "hey tars" model

TARS-PRIME (₹50K):
  LLM: Claude Haiku 3.5 (primary) + Llama 3.2 3B via Coral (offline)
  STT: faster-whisper small (local on RPi 5)
  TTS: ElevenLabs + Coqui VITS (offline fallback)
  Wake: Picovoice Porcupine (most accurate, free tier)

TARS-ULTRA (₹1L):
  LLM: Llama 3.1 8B local on Jetson (~3-5s latency)
      + Claude Sonnet (complex queries)
  STT: Whisper large-v3 (local, fast on Jetson)
  TTS: ElevenLabs (train custom TARS voice clone)
  Vision LLM: LLaVA 1.5 7B (local visual understanding)`}</Code>
      </Card>
    </div>
  );
}

function RoadmapSection() {
  const [active, setActive] = useState(1);
  const month = MONTHS.find(m => m.n === active);
  const RESOURCES = {
    youtube: [
      ["ExplainingComputers (Christopher Barnatt)", "Best RPi deep dives for engineers"],
      ["Electronoobs", "Practical servo and electronics projects"],
      ["Andreas Spiess", "Real-world IoT and embedded systems"],
      ["Sentdex", "Python + OpenCV + AI on RPi"],
      ["Zack Freedman (Voidstar Lab)", "3D printed robot builds + DIY inspiration"],
    ],
    books: [
      ["Make: Electronics (Charles Platt)", "Best hands-on electronics for software devs"],
      ["Raspberry Pi Cookbook (Monk)", "Reference for all RPi hardware patterns"],
      ["The Pragmatic Programmer", "You already think like this — solidify it"],
      ["Deep Learning (Goodfellow)", "For custom model training in Phase 7+"],
    ],
    repos: [
      ["openWakeWord", "github.com/dscripka/openWakeWord", "Your wake word engine"],
      ["faster-whisper", "github.com/SYSTRAN/faster-whisper", "Optimized STT for RPi"],
      ["Coqui TTS", "github.com/coqui-ai/TTS", "Local text-to-speech"],
      ["ChromaDB", "github.com/chroma-core/chroma", "Vector memory database"],
      ["Ollama", "github.com/ollama/ollama", "Run local LLMs easily"],
      ["MediaPipe", "github.com/google/mediapipe", "Face/gesture detection"],
    ],
  };

  return (
    <div>
      <h2 style={{ fontSize: "22px", fontWeight: "500", margin: "0 0 4px", color: cv.t1 }}>12-month roadmap</h2>
      <p style={{ fontSize: "14px", color: cv.t2, margin: "0 0 20px" }}>Weekly milestones, skills to learn, and learning resources.</p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "20px" }}>
        {MONTHS.map(m => (
          <button key={m.n} onClick={() => setActive(m.n)} style={{
            padding: "5px 12px", borderRadius: "20px",
            border: `0.5px solid ${active === m.n ? cv.b1 : cv.bt}`,
            background: active === m.n ? cv.bg2 : "transparent",
            color: active === m.n ? cv.t1 : cv.t3,
            cursor: "pointer", fontSize: "11px", fontWeight: "500",
          }}>M{m.n}: {m.title}</button>
        ))}
      </div>

      {month && (
        <Card style={{ marginBottom: "16px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
            <H2>Month {month.n}: {month.title}</H2>
            <Pill cv_type="info">weeks {(month.n-1)*4+1}–{month.n*4}</Pill>
          </div>
          {month.tasks.map((t, i) => (
            <SCard key={i} style={{ marginBottom: "8px" }}>
              <p style={{ fontSize: "12px", color: cv.t2, margin: 0, lineHeight: "1.5" }}>
                <i className="ti ti-arrow-right" aria-hidden="true" style={{ marginRight: "6px", color: cv.tInfo }} />
                {t}
              </p>
            </SCard>
          ))}
        </Card>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "12px" }}>
        <Card>
          <Label cv_type="danger">YouTube channels</Label>
          {RESOURCES.youtube.map(([name, why], i) => (
            <div key={i} style={{ marginBottom: "10px" }}>
              <p style={{ fontSize: "12px", fontWeight: "500", color: cv.tInfo, margin: "0 0 2px" }}>{name}</p>
              <p style={{ fontSize: "11px", color: cv.t3, margin: 0 }}>{why}</p>
            </div>
          ))}
        </Card>
        <Card>
          <Label cv_type="warning">Books</Label>
          {RESOURCES.books.map(([name, why], i) => (
            <div key={i} style={{ marginBottom: "10px" }}>
              <p style={{ fontSize: "12px", fontWeight: "500", color: cv.tWarn, margin: "0 0 2px" }}>{name}</p>
              <p style={{ fontSize: "11px", color: cv.t3, margin: 0 }}>{why}</p>
            </div>
          ))}
        </Card>
        <Card>
          <Label cv_type="success">GitHub repos</Label>
          {RESOURCES.repos.map(([name, url, why], i) => (
            <div key={i} style={{ marginBottom: "10px" }}>
              <p style={{ fontSize: "12px", fontWeight: "500", color: cv.tSuccess, margin: "0 0 2px" }}>{name}</p>
              <p style={{ fontSize: "10px", color: cv.tInfo, margin: "0 0 2px", fontFamily: cv.mono }}>{url}</p>
              <p style={{ fontSize: "11px", color: cv.t3, margin: 0 }}>{why}</p>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

function RealitySection() {
  return (
    <div>
      <h2 style={{ fontSize: "22px", fontWeight: "500", margin: "0 0 4px", color: cv.t1 }}>Reality check</h2>
      <p style={{ fontSize: "14px", color: cv.t2, margin: "0 0 20px" }}>The most important section. Read before buying anything.</p>

      <Card cv_type="danger" style={{ marginBottom: "16px" }}>
        <Label cv_type="danger">Verdict: Can you build movie TARS?</Label>
        <p style={{ fontSize: "14px", fontWeight: "500", color: cv.t1, margin: "0 0 10px" }}>No. Not as a solo engineer. Here is exactly why.</p>
        <p style={{ fontSize: "13px", color: cv.t2, lineHeight: "1.7", margin: 0 }}>
          The film TARS was a physical prop built by a professional production design team with unlimited budget.
          The actual prop had no moving AI, no autonomous behavior, and was operated by off-screen crew via radio control.
          A faithful physical replica with CNC aerospace aluminum, pneumatic actuators, and professional finish
          would cost <strong style={{ color: cv.tDanger }}>$200,000–$500,000</strong> with industrial fabricators.
          A solo engineer with a ₹1L budget is not comparable.
        </p>
      </Card>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "16px" }}>
        <Card cv_type="danger">
          <Label cv_type="danger">Not achievable (solo engineer)</Label>
          {[
            "Film-accurate 1.8m full-size dimensions",
            "Hydraulic or pneumatic actuators (needs industrial compressor)",
            "Aerospace-grade CNC aluminum finish (₹5L+ in machining alone)",
            "Sub-100ms local LLM on embedded hardware",
            "True bipedal locomotion (10+ years active research area)",
            "Dynamic 4-panel walk/crawl reconfiguration",
            "Film-quality custom neural voice clone (requires weeks of audio)",
          ].map((x, i) => (
            <div key={i} style={{ fontSize: "12px", color: cv.t3, padding: "3px 0", display: "flex", gap: "6px" }}>
              <i className="ti ti-x" aria-hidden="true" style={{ fontSize: "13px", color: cv.tDanger, flexShrink: 0, marginTop: "1px" }} />{x}
            </div>
          ))}
        </Card>
        <Card cv_type="success">
          <Label cv_type="success">Fully achievable (solo engineer)</Label>
          {[
            "The personality of TARS — wit, honesty, adjustable traits",
            "Voice conversations with TARS-like character",
            "Adjustable humor/honesty/sarcasm sliders (Phase 2)",
            "Remembering your face, preferences, and long-term facts",
            "Desk-sized TARS aesthetic with 4-panel rectangle",
            "3 rotation joints with smooth TARS-like animations",
            "Face tracking and proactive person awareness",
            "Autonomous idle behavior and time-based greetings",
            "Near-professional audio with ElevenLabs voice",
          ].map((x, i) => (
            <div key={i} style={{ fontSize: "12px", color: cv.t2, padding: "3px 0", display: "flex", gap: "6px" }}>
              <i className="ti ti-check" aria-hidden="true" style={{ fontSize: "13px", color: cv.tSuccess, flexShrink: 0, marginTop: "1px" }} />{x}
            </div>
          ))}
        </Card>
      </div>

      <Card cv_type="warning" style={{ marginBottom: "16px" }}>
        <Label cv_type="warning">The closest achievable version: "TARS-SOUL"</Label>
        <p style={{ fontSize: "13px", color: cv.t2, lineHeight: "1.7", margin: "0 0 10px" }}>
          The most achievable version of TARS is not about replicating the physical form — it is about capturing the
          <em> soul</em> of TARS: the dry wit, the uncomfortable honesty, the adjustable humor percentage, the genuine helpfulness.
          The Interstellar TARS was compelling because of its <strong style={{ color: cv.t1 }}>personality</strong>, not its aluminum panels.
        </p>
        <p style={{ fontSize: "13px", color: cv.t2, lineHeight: "1.7", margin: "0 0 10px" }}>
          A well-built TARS-ONE at ₹25K will feel more like TARS than any expensive hardware with a generic AI personality.
          The personality engine is the product.
        </p>
        <SCard>
          <p style={{ fontSize: "13px", color: cv.tWarn, margin: 0, lineHeight: "1.7" }}>
            <strong>Target this experience:</strong> You sit at your desk. You say "Hey TARS."
            It recognizes you, turns to face you, responds with dry wit, remembers that you prefer blunt
            feedback, knows you are building something ambitious, and challenges your ideas with 90% honesty.
            That is TARS. That is achievable at ₹25K.
          </p>
        </SCard>
      </Card>

      <Card cv_type="info" style={{ marginBottom: "16px" }}>
        <Label cv_type="info">Startup path: from personal project to product</Label>
        <Code>{`YEAR 1: Personal TARS (this document)
  Build TARS-ONE → TARS-PRIME
  Open source personality + memory engine on GitHub
  Share on Hackaday, r/robotics, ProductHunt
  Build audience + gather feedback

YEAR 2: Product TARS v0.1
  Custom PCB (replaces breadboard — professional, durable)
  Injection-molded chassis (MOQ 100 units at ₹3,000 ea from China)
  Robust OTA software with subscription model
  Target: Kickstarter campaign
  Comparison: Rabbit R1 launched at $199, raised $10M in 3 days
  Your differentiation: open source + deep personality engine

YEAR 3: TARS v1.0 (Commercial)
  Contract manufacturing in Pune or Shenzhen
  Cloud personality subscription: ₹499/month
  Enterprise version: customer service, education
  Patent the personality engine architecture

THE COMPETITIVE MOAT:
  Not the hardware (easily copied)
  The personality engine + memory system:
  - Adjustable trait sliders is a novel UX paradigm
  - Long-term personalized memory is rare in consumer AI devices
  - TARS interaction style is underexplored commercially

MARKET GAP as of 2025:
  Humane Ai Pin: failed on UX, not concept
  Rabbit R1: no memory, no personality depth, no physical presence
  Amazon Astro: ₹80,000+, no real personality
  Friend (AI pendant): no visual form, no memory depth
  → Your gap: personality-rich, open-source, affordable robot companion`}</Code>
      </Card>

      <Card>
        <Label cv_type="info">Final honest words (as CTO + robotics engineer)</Label>
        <p style={{ fontSize: "13px", color: cv.t2, lineHeight: "1.8", margin: "0 0 10px" }}>
          <strong style={{ color: cv.t1 }}>You will not build movie TARS.</strong> But you will build something more valuable:
          a genuinely useful AI companion that knows you, challenges you, and grows with you over months and years.
          That is a harder engineering problem than replicating a film prop.
        </p>
        <p style={{ fontSize: "13px", color: cv.t2, lineHeight: "1.8", margin: "0 0 10px" }}>
          Your biggest risk is not technical failure — it is <strong style={{ color: cv.tWarn }}>motivation failure</strong>.
          12 months is long. Hardware will frustrate you. A servo will jitter for 3 days before you find it is
          a power supply issue. A library will break after an update. You will spend a week on audio latency.
        </p>
        <p style={{ fontSize: "13px", color: cv.t2, lineHeight: "1.8", margin: "0 0 10px" }}>
          <strong style={{ color: cv.t1 }}>The antidote:</strong> Ship something that works at each phase before moving on.
          When Phase 2 TARS makes you genuinely laugh with a dry, unexpected joke — that is your fuel for Phase 3.
        </p>
        <SCard>
          <p style={{ fontSize: "13px", color: cv.tSuccess, margin: 0, fontWeight: "500", lineHeight: "1.6" }}>
            Phase 1 takes 2 weeks. You can start today. The ₹2,500 POC build teaches you 80% of
            what you need for the rest of the project. Go buy a Raspberry Pi Zero 2W and an INMP441
            microphone. Everything else follows from there.
          </p>
        </SCard>
      </Card>
    </div>
  );
}

/* ─── MAIN ─── */
export default function TARSBlueprint() {
  const [tab, setTab] = useState(0);

  const tabs = [
    { label: "Overview", icon: "ti-target" },
    { label: "Budget tiers", icon: "ti-coin" },
    { label: "Build phases", icon: "ti-tool" },
    { label: "Software", icon: "ti-code" },
    { label: "AI stack", icon: "ti-robot" },
    { label: "12-mo roadmap", icon: "ti-calendar" },
    { label: "Reality check", icon: "ti-movie" },
  ];

  return (
    <div style={{ fontFamily: "var(--font-sans)", fontSize: "14px", color: cv.t1 }}>
      <h2 className="sr-only">TARS Engineering Blueprint — Complete build guide for a TARS-inspired robot companion</h2>

      <div style={{ padding: "16px 20px 12px", borderBottom: `0.5px solid ${cv.bt}`, display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" }}>
        <div style={{ display: "flex", gap: "3px" }}>
          {[40, 28, 40, 28].map((h, i) => (
            <div key={i} style={{ width: "10px", height: `${h / 3}px`, background: cv.t3, borderRadius: "1px" }} />
          ))}
        </div>
        <div>
          <p style={{ fontSize: "16px", fontWeight: "500", margin: 0, color: cv.t1 }}>TARS Engineering Blueprint</p>
          <p style={{ fontSize: "11px", color: cv.t3, margin: 0 }}>Pune, India · Java dev edition · ₹10K → ₹1L · 7 phases · 12 months</p>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", gap: "8px", flexWrap: "wrap" }}>
          <Pill cv_type="success">₹10K start</Pill>
          <Pill cv_type="info">7 phases</Pill>
          <Pill cv_type="warning">12 months</Pill>
        </div>
      </div>

      <div style={{ display: "flex", gap: 0, borderBottom: `0.5px solid ${cv.bt}`, overflowX: "auto", background: cv.bg2 }}>
        {tabs.map((t, i) => (
          <button key={i} onClick={() => setTab(i)} style={{
            padding: "10px 16px", background: "none", border: "none",
            color: tab === i ? cv.tInfo : cv.t3,
            borderBottom: `2px solid ${tab === i ? cv.bInfo : "transparent"}`,
            cursor: "pointer", fontSize: "12px", fontWeight: tab === i ? "500" : "400",
            whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: "6px",
          }}>
            <i className={`ti ${t.icon}`} aria-hidden="true" style={{ fontSize: "14px" }} />
            {t.label}
          </button>
        ))}
      </div>

      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "24px 20px" }}>
        {tab === 0 && <OverviewSection />}
        {tab === 1 && <BudgetSection />}
        {tab === 2 && <PhasesSection />}
        {tab === 3 && <SoftwareSection />}
        {tab === 4 && <AISection />}
        {tab === 5 && <RoadmapSection />}
        {tab === 6 && <RealitySection />}
      </div>

      <div style={{ borderTop: `0.5px solid ${cv.bt}`, padding: "12px 20px", textAlign: "center" }}>
        <p style={{ fontSize: "11px", color: cv.t3, margin: 0 }}>
          All prices are approximate Indian market prices (2025). Verify before purchasing.
          Links: <span style={{ color: cv.tInfo }}>robu.in</span> ·
          <span style={{ color: cv.tInfo }}> amazon.in</span> ·
          <span style={{ color: cv.tInfo }}> electronicscomp.com</span> ·
          <span style={{ color: cv.tInfo }}> iMakr Pune (3D printing)</span>
        </p>
      </div>
    </div>
  );
}
