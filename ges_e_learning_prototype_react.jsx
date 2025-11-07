import React, { useMemo, useState } from "react";

/**
 * GES e‑Learning Prototype (React, single file)
 *
 * Fixes
 * - Removed dangling/incomplete code after <footer> (cause of SyntaxError at line ~73)
 * - Ensured sampleCourses array is fully closed and syntactically valid
 * - Deduplicated multiple default exports and restored missing types/consts
 * - All JSX tags properly paired
 *
 * UI
 * - Professional Ghana‑themed palette (blue/indigo with gold accents)
 * - Role dashboards + course player (video/notes/quiz/certificate)
 * - MoMo checkout (mock), roster import (CSV), standards mapper (mock), certificate verify
 *
 * Dev tests
 * - Lightweight runtime assertions to catch regressions
 */

// ---------------- Types & helpers ----------------
type Role = "Guest" | "Student" | "Teacher" | "School Admin" | "GES QA";
const roles: Role[] = ["Guest", "Student", "Teacher", "School Admin", "GES QA"];

const CERT_KEY = "ges_cert_issued";
function simpleHash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h << 5) - h + s.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h).toString(36);
}

const categories = [
  { id: "ict", name: "ICT & Computing" },
  { id: "math", name: "Mathematics" },
  { id: "science", name: "Science" },
  { id: "english", name: "English Language" },
  { id: "ghstudies", name: "Ghanaian Studies" },
  { id: "tvets", name: "TVET & Skills" }
];

const sampleCourses = [
  {
    id: 1,
    title: "Intro to Cybersecurity (SHS)",
    category: "ICT & Computing",
    level: "SHS 1",
    hours: 8,
    rating: 4.8,
    instructor: "Dr. V. K. Afortor",
    video: "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
  },
  {
    id: 2,
    title: "Core Mathematics: Algebra Essentials",
    category: "Mathematics",
    level: "JHS 3",
    hours: 10,
    rating: 4.6,
    instructor: "GES Master Teacher",
    video: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"
  },
  {
    id: 3,
    title: "Basic Science: Energy & Matter",
    category: "Science",
    level: "JHS 2",
    hours: 6,
    rating: 4.7,
    instructor: "GES Master Teacher",
    video: "https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
  },
  {
    id: 4,
    title: "English Writing: Argument & Evidence",
    category: "English Language",
    level: "SHS 2",
    hours: 7,
    rating: 4.5,
    instructor: "GES Master Teacher",
    video: "https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4"
  },
  {
    id: 5,
    title: "Ghanaian Studies: History & Culture",
    category: "Ghanaian Studies",
    level: "JHS 1",
    hours: 5,
    rating: 4.9,
    instructor: "GES Master Teacher",
    video: "https://storage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4"
  },
  {
    id: 6,
    title: "TVET: Electrical Wiring Basics",
    category: "TVET & Skills",
    level: "SHS 3",
    hours: 12,
    rating: 4.4,
    instructor: "Industry Instructor",
    video: "https://storage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4"
  }
];

const sampleQuiz = {
  passMark: 70,
  questions: [
    {
      id: "q1",
      text: "Which is NOT part of the CIA triad?",
      options: ["Confidentiality", "Integrity", "Availability", "Anonymity"],
      answer: 3
    },
    {
      id: "q2",
      text: "In Algebra, the solution to 2x + 6 = 10 is?",
      options: ["x=1", "x=2", "x=3", "x=4"],
      answer: 1
    },
    {
      id: "q3",
      text: "Which device measures electric current?",
      options: ["Ammeter", "Voltmeter", "Ohmmeter", "Thermometer"],
      answer: 0
    }
  ]
};

// ---------------- UI primitives ----------------
function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium">
      {children}
    </span>
  );
}

function CourseCard({ course, onOpen }: { course: any; onOpen: (c: any) => void }) {
  return (
    <div className="group rounded-2xl border bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold leading-snug group-hover:underline">{course.title}</h3>
        <Pill>{course.level}</Pill>
      </div>
      <p className="mt-1 text-sm text-gray-600">{course.category}</p>
      <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-gray-700">
        <Pill>⏱ {course.hours} hrs</Pill>
        <Pill>⭐ {course.rating}</Pill>
        <Pill>👤 {course.instructor}</Pill>
      </div>
      <div className="mt-4 flex items-center gap-2">
        <button onClick={() => onOpen(course)} className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500">Preview</button>
        <button onClick={() => onOpen(course)} className="rounded-xl border px-4 py-2 text-sm font-semibold transition hover:bg-gray-50">Enroll</button>
      </div>
    </div>
  );
}

function ArchitectureDiagram() {
  return (
    <svg viewBox="0 0 1200 520" role="img" aria-label="Architecture diagram for GES e-learning platform" className="w-full rounded-2xl border bg-white p-4 shadow">
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" /></marker>
        <filter id="soft" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.2" /></filter>
        <style>{`.box{fill:#fff;stroke:#111827;stroke-width:2;rx:16;filter:url(#soft);} .title{font:600 14px ui-sans-serif,system-ui;} .sub{font:12px ui-sans-serif,system-ui;fill:#374151;} .lane{fill:#F3F4F6;}`}</style>
      </defs>
      <rect x="20" y="20" width="1160" height="140" className="lane" />
      <text x="30" y="40" className="sub">Client Apps</text>
      <rect x="20" y="180" width="1160" height="150" className="lane" />
      <text x="30" y="200" className="sub">APIs & Services</text>
      <rect x="20" y="350" width="1160" height="150" className="lane" />
      <text x="30" y="370" className="sub">Infra & Data</text>
      <g>
        <rect x="80" y="60" width="220" height="80" className="box" /><text x="95" y="90" className="title">Student Web/App</text><text x="95" y="110" className="sub">Learning, quizzes, certificates</text>
        <rect x="340" y="60" width="220" height="80" className="box" /><text x="355" y="90" className="title">Teacher Studio</text><text x="355" y="110" className="sub">Authoring, grading, analytics</text>
        <rect x="600" y="60" width="220" height="80" className="box" /><text x="615" y="90" className="title">Admin Portal (GES)</text><text x="615" y="110" className="sub">Curriculum, QA, approvals</text>
        <rect x="860" y="60" width="220" height="80" className="box" /><text x="875" y="90" className="title">Partner/School Portal</text><text x="875" y="110" className="sub">School roster & SSO</text>
      </g>
      <g>
        <rect x="80" y="220" width="220" height="80" className="box" /><text x="95" y="250" className="title">API Gateway</text><text x="95" y="270" className="sub">REST/GraphQL, rate‑limit</text>
        <rect x="340" y="220" width="220" height="80" className="box" /><text x="355" y="250" className="title">Auth & SSO</text><text x="355" y="270" className="sub">GES ID, OAuth2/OIDC</text>
        <rect x="600" y="220" width="220" height="80" className="box" /><text x="615" y="250" className="title">Content Service</text><text x="615" y="270" className="sub">Lessons, media, quizzes</text>
        <rect x="860" y="220" width="220" height="80" className="box" /><text x="875" y="250" className="title">Payments</text><text x="875" y="270" className="sub">MoMo, scholarships</text>
      </g>
      <g>
        <rect x="80" y="390" width="220" height="80" className="box" /><text x="95" y="420" className="title">CDN & Media</text><text x="95" y="440" className="sub">Low‑bandwidth, offline</text>
        <rect x="340" y="390" width="220" height="80" className="box" /><text x="355" y="420" className="title">Databases</text><text x="355" y="440" className="sub">Users, courses, grades</text>
        <rect x="600" y="390" width="220" height="80" className="box" /><text x="615" y="420" className="title">Analytics & BI</text><text x="615" y="440" className="sub">Learning & usage data</text>
        <rect x="860" y="390" width="220" height="80" className="box" /><text x="875" y="420" className="title">Monitoring & Audit</text><text x="875" y="440" className="sub">Logs, SIEM, alerts</text>
      </g>
      <g stroke="#111827" strokeWidth="2" fill="none" markerEnd="url(#arrow)">
        <line x1="190" y1="140" x2="190" y2="220" />
        <line x1="450" y1="140" x2="450" y2="220" />
        <line x1="710" y1="140" x2="710" y2="220" />
        <line x1="970" y1="140" x2="970" y2="220" />
        <line x1="190" y1="300" x2="450" y2="300" />
        <line x1="190" y1="300" x2="710" y2="300" />
        <line x1="190" y1="300" x2="970" y2="300" />
        <line x1="450" y1="300" x2="450" y2="390" />
        <line x1="710" y1="300" x2="710" y2="390" />
        <line x1="970" y1="300" x2="970" y2="390" />
        <line x1="190" y1="300" x2="190" y2="390" />
      </g>
      <g>
        <rect x="1030" y="18" width="130" height="20" fill="#CE1126" />
        <rect x="1030" y="38" width="130" height="20" fill="#FCD116" />
        <rect x="1030" y="58" width="130" height="20" fill="#006B3F" />
        <polygon points="1045,38 1057,38 1060,26 1063,38 1075,38 1066,45 1069,57 1060,49 1051,57 1054,45" fill="#000" />
      </g>
    </svg>
  );
}

function RoleSwitcher({ role, setRole }: { role: Role; setRole: (r: Role) => void }) {
  return (
    <div className="flex items-center gap-2">
      <label className="text-xs text-gray-600">Role</label>
      <select value={role} onChange={(e) => setRole(e.target.value as Role)} className="rounded-xl border px-3 py-1.5 text-sm" aria-label="Select role">
        {roles.map((r) => (<option key={r} value={r}>{r}</option>))}
      </select>
    </div>
  );
}

function StudentDashboard({ onOpenCourse }: { onOpenCourse: (c: any) => void }) {
  const myCourses = sampleCourses.slice(0, 3);
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {myCourses.map((c) => (
        <div key={c.id} className="rounded-2xl border bg-white p-5">
          <div className="text-sm text-gray-500">Enrolled</div>
          <div className="mt-1 font-semibold">{c.title}</div>
          <div className="mt-2 flex items-center justify-between text-xs text-gray-600">
            <span>Progress: 40%</span>
            <button onClick={() => onOpenCourse(c)} className="rounded-lg bg-indigo-600 px-3 py-1.5 font-semibold text-white">Resume</button>
          </div>
        </div>
      ))}
      <div className="rounded-2xl border bg-white p-5 md:col-span-3">
        <div className="font-semibold">Upcoming deadlines</div>
        <ul className="mt-2 list-disc pl-6 text-sm text-gray-700">
          <li>Algebra quiz due Friday 5pm</li>
          <li>Cybersecurity lab report due Monday</li>
        </ul>
      </div>
    </div>
  );
}

function TeacherDashboard() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <div className="rounded-2xl border bg-white p-5">
        <div className="font-semibold">Authoring</div>
        <p className="mt-1 text-sm text-gray-700">Create lessons, upload videos, build quizzes.</p>
        <div className="mt-3 flex gap-2">
          <button className="rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-semibold text-white">New course</button>
          <button className="rounded-lg border px-3 py-1.5 text-sm font-semibold">Import SCORM/xAPI</button>
        </div>
      </div>
      <div className="rounded-2xl border bg-white p-5">
        <div className="font-semibold">Grading & feedback</div>
        <p className="mt-1 text-sm text-gray-700">10 submissions to review</p>
        <button className="mt-3 rounded-lg border px-3 py-1.5 text-sm font-semibold">Open queue</button>
      </div>
      <div className="rounded-2xl border bg-white p-5">
        <div className="font-semibold">Analytics</div>
        <p className="mt-1 text-sm text-gray-700">Average quiz score: 78%</p>
        <button className="mt-3 rounded-lg border px-3 py-1.5 text-sm font-semibold">View reports</button>
      </div>
    </div>
  );
}

function SchoolAdminDashboard() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <div className="rounded-2xl border bg-white p-5">
        <div className="font-semibold">Rosters</div>
        <p className="mt-1 text-sm text-gray-700">Sync from EMIS/CSV</p>
        <button className="mt-3 rounded-lg border px-3 py-1.5 text-sm font-semibold">Manage students</button>
      </div>
      <div className="rounded-2xl border bg-white p-5">
        <div className="font-semibold">Licensing</div>
        <p className="mt-1 text-sm text-gray-700">120/500 seats used</p>
        <button className="mt-3 rounded-lg border px-3 py-1.5 text-sm font-semibold">Allocate</button>
      </div>
      <div className="rounded-2xl border bg-white p-5">
        <div className="font-semibold">Compliance</div>
        <p className="mt-1 text-sm text-gray-700">Teacher PD coverage 63%</p>
        <button className="mt-3 rounded-lg border px-3 py-1.5 text-sm font-semibold">View compliance</button>
      </div>
    </div>
  );
}

function GESQADashboard() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <div className="rounded-2xl border bg-white p-5">
        <div className="font-semibold">Course approvals</div>
        <p className="mt-1 text-sm text-gray-700">5 pending QA checks</p>
        <button className="mt-3 rounded-lg border px-3 py-1.5 text-sm font-semibold">Open review</button>
      </div>
      <div className="rounded-2xl border bg-white p-5">
        <div className="font-semibold">Standards mapping</div>
        <p className="mt-1 text-sm text-gray-700">Map to NaCCA/NCBPT standards</p>
        <button className="mt-3 rounded-lg border px-3 py-1.5 text-sm font-semibold">Open mapper</button>
      </div>
      <div className="rounded-2xl border bg-white p-5">
        <div className="font-semibold">System health</div>
        <p className="mt-1 text-sm text-gray-700">Uptime 99.98%</p>
        <button className="mt-3 rounded-lg border px-3 py-1.5 text-sm font-semibold">View dashboard</button>
      </div>
    </div>
  );
}

function Certificate({ course, name }: { course: any; name: string }) {
  return (
    <div className="rounded-3xl border-2 border-dashed p-6 text-center">
      <div className="text-2xl font-extrabold">Certificate of Completion</div>
      <div className="mt-2 text-sm text-gray-600">This certifies that</div>
      <div className="mt-1 text-xl font-semibold">{name || "Student Name"}</div>
      <div className="mt-2 text-sm">has successfully completed</div>
      <div className="mt-1 font-semibold">{course.title}</div>
      <div className="mt-3 text-xs text-gray-500">Issued by GES Learn • {new Date().toLocaleDateString()}</div>
    </div>
  );
}

function CoursePlayer({ course, onClose }: { course: any; onClose: () => void }) {
  const [tab, setTab] = useState<"video" | "notes" | "quiz" | "certificate">("video");
  const [notes, setNotes] = useState("");
  const [answers, setAnswers] = useState<number[]>(Array(sampleQuiz.questions.length).fill(-1));
  const [score, setScore] = useState<number | null>(null);
  const [passed, setPassed] = useState(false);
  const [learnerName, setLearnerName] = useState("");

  function grade() {
    let correct = 0;
    sampleQuiz.questions.forEach((q, i) => { if (answers[i] === q.answer) correct += 1; });
    const pct = Math.round((correct / sampleQuiz.questions.length) * 100);
    setScore(pct); setPassed(pct >= sampleQuiz.passMark); setTab(pct >= sampleQuiz.passMark ? "certificate" : "quiz");
  }

  function generateCertificateCode() {
    const payload = { name: learnerName || "Student Name", course: course.title, date: new Date().toLocaleDateString() };
    const code = simpleHash(`${payload.name}|${payload.course}|${payload.date}`);
    try { const raw = localStorage.getItem(CERT_KEY) || "{}"; const db = JSON.parse(raw); db[code] = payload; localStorage.setItem(CERT_KEY, JSON.stringify(db)); alert(`Certificate code: ${code}\nUse “Verify certificate” in the top nav.`); } catch { alert("Could not store certificate locally in this browser."); }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="mx-auto w-full max-w-5xl rounded-3xl bg-white shadow-xl">
        <div className="flex items-center justify-between gap-2 border-b p-4">
          <div>
            <div className="text-sm text-gray-500">Course player</div>
            <div className="text-lg font-semibold">{course.title}</div>
          </div>
          <button onClick={onClose} className="rounded-xl border px-3 py-1.5 text-sm font-semibold">Close</button>
        </div>
        <div className="flex gap-2 border-b px-4 py-2 text-sm">
          {[{ id: "video", label: "Video" }, { id: "notes", label: "Notes" }, { id: "quiz", label: "Quiz" }, { id: "certificate", label: "Certificate" }].map((t: any) => (
            <button key={t.id} onClick={() => setTab(t.id)} className={`rounded-xl px-3 py-1.5 ${tab === t.id ? "bg-indigo-600 text-white" : "border"}`}>{t.label}</button>
          ))}
        </div>
        <div className="p-4">
          {tab === "video" && (
            <div>
              <video controls className="aspect-video w-full rounded-2xl border"><source src={course.video} type="video/mp4" /></video>
              <p className="mt-3 text-sm text-gray-600">Tip: on low bandwidth, enable downloads for offline viewing (service worker).</p>
            </div>
          )}
          {tab === "notes" && (
            <div className="grid gap-3 md:grid-cols-3">
              <div className="md:col-span-2"><textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Write your notes here..." className="h-64 w-full rounded-2xl border p-3 text-sm" /></div>
              <div className="rounded-2xl border p-3 text-sm">
                <div className="font-semibold">Lesson outline</div>
                <ul className="mt-2 list-disc pl-6 text-gray-700"><li>Objectives</li><li>Key concepts</li><li>Examples & practice</li><li>Summary</li></ul>
              </div>
            </div>
          )}
          {tab === "quiz" && (
            <div>
              <div className="mb-3 text-sm text-gray-600">Answer all questions. Pass mark: {sampleQuiz.passMark}%</div>
              <ol className="space-y-4">
                {sampleQuiz.questions.map((q, qi) => (
                  <li key={q.id} className="rounded-2xl border p-3">
                    <div className="font-semibold">{qi + 1}. {q.text}</div>
                    <div className="mt-2 grid gap-2 md:grid-cols-2">
                      {q.options.map((opt, oi) => (
                        <label key={oi} className="flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-sm">
                          <input type="radio" name={q.id} checked={answers[qi] === oi} onChange={() => setAnswers((a) => a.map((v, i) => (i === qi ? oi : v)))} />
                          <span>{opt}</span>
                        </label>
                      ))}
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-4 flex items-center gap-3">
                <button onClick={grade} className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white">Submit quiz</button>
                {score !== null && (<span className="text-sm">Score: <b>{score}%</b> {passed ? "• Passed" : "• Try again"}</span>)}
              </div>
            </div>
          )}
          {tab === "certificate" && (
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border p-4 md:col-span-2">{passed ? (<Certificate course={course} name={learnerName} />) : (<div className="text-sm text-gray-600">You must pass the quiz to unlock a certificate.</div>)}</div>
              <div className="rounded-2xl border p-4">
                <div className="text-sm font-semibold">Certificate details</div>
                <label className="mt-2 block text-xs text-gray-600">Learner name</label>
                <input value={learnerName} onChange={(e) => setLearnerName(e.target.value)} className="mt-1 w-full rounded-xl border px-3 py-2 text-sm" />
                <button disabled={!passed} onClick={generateCertificateCode} className="mt-3 w-full rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">Generate certificate code</button>
                <p className="mt-2 text-xs text-gray-500">Demo stores code locally. In production: server‑side record + QR.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function PaymentModal({ course, onClose, onPaid }: { course: any; onClose: () => void; onPaid: () => void }) {
  const [network, setNetwork] = useState("MTN");
  const [msisdn, setMsisdn] = useState("");
  const [processing, setProcessing] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "failed">("idle");
  function simulatePay() { setProcessing(true); setTimeout(() => { const ok = Math.random() > 0.1; setStatus(ok ? "success" : "failed"); setProcessing(false); if (ok) setTimeout(onPaid, 800); }, 1200); }
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl">
        <div className="mb-2 text-lg font-semibold">Mobile Money Checkout</div>
        <div className="text-sm text-gray-600">Course: <b>{course.title}</b></div>
        <div className="mt-3 grid gap-3">
          <label className="text-sm">Network
            <select value={network} onChange={(e) => setNetwork(e.target.value)} className="mt-1 w-full rounded-xl border px-3 py-2 text-sm">
              <option>MTN</option><option>Vodafone</option><option>AirtelTigo</option>
            </select>
          </label>
          <label className="text-sm">Phone number (MSISDN)
            <input value={msisdn} onChange={(e) => setMsisdn(e.target.value)} placeholder="e.g., 0241234567" className="mt-1 w-full rounded-xl border px-3 py-2 text-sm" />
          </label>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <button onClick={onClose} className="rounded-xl border px-4 py-2 text-sm font-semibold">Cancel</button>
          <button disabled={!msisdn || processing} onClick={simulatePay} className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">{processing ? "Processing…" : `Pay with ${network}`}</button>
        </div>
        {status !== "idle" && (<div className={`mt-3 rounded-xl border px-3 py-2 text-sm ${status === "success" ? "border-green-600 text-green-700" : "border-red-600 text-red-700"}`}>{status === "success" ? "Payment successful. Opening course…" : "Payment failed. Please try again."}</div>)}
      </div>
    </div>
  );
}

function RosterImportModal({ onClose }: { onClose: () => void }) {
  const [csv, setCsv] = useState("name,student_id,class\nAma Mensah,GH001,SHS1\nKofi Owusu,GH002,SHS1\nYaw Asare,GH003,SHS1");
  const [rows, setRows] = useState<any[]>([]);
  function parseCsv() {
    const lines = csv.trim().split(/\r?\n/);
    const header = lines.shift()?.split(",") || [];
    const data = lines.map((l) => { const cols = l.split(","); const obj: any = {}; header.forEach((h, i) => (obj[h.trim()] = (cols[i] || "").trim())); return obj; });
    setRows(data);
  }
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4">
      <div className="w-full max-w-3xl rounded-2xl bg-white p-5 shadow-xl">
        <div className="flex items-center justify-between">
          <div className="text-lg font-semibold">Import roster (CSV/EMIS)</div>
          <button onClick={onClose} className="rounded-xl border px-3 py-1.5 text-sm font-semibold">Close</button>
        </div>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <textarea value={csv} onChange={(e) => setCsv(e.target.value)} className="h-64 w-full rounded-2xl border p-3 text-sm" />
          <div className="rounded-2xl border p-3 text-sm">
            <div className="font-semibold">Preview</div>
            <div className="mt-2 grid grid-cols-3 gap-2 text-xs text-gray-700">
              <div className="font-semibold">name</div><div className="font-semibold">student_id</div><div className="font-semibold">class</div>
              {rows.map((r, i) => (<React.Fragment key={i}><div>{r.name}</div><div>{r.student_id}</div><div>{r.class}</div></React.Fragment>))}
            </div>
            <button onClick={parseCsv} className="mt-3 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white">Parse & import (mock)</button>
            {rows.length > 0 && (<div className="mt-2 text-xs text-green-700">Imported {rows.length} students (mock).</div>)}
          </div>
        </div>
        <p className="mt-3 text-xs text-gray-500">* EMIS integration would authenticate to MoE/GES APIs to pull rosters per school.</p>
      </div>
    </div>
  );
}

function StandardsMapperModal({ onClose }: { onClose: () => void }) {
  const [selectedCourse, setSelectedCourse] = useState(1);
  const [mapped, setMapped] = useState<{ [k: string]: boolean }>({ "Std.A.1": true, "Std.A.2": false, "Std.B.1": false });
  const stds = [
    { id: "Std.A.1", text: "Demonstrate understanding of cybersecurity hygiene." },
    { id: "Std.A.2", text: "Apply algebraic techniques to solve linear equations." },
    { id: "Std.B.1", text: "Explain energy transformations in physical systems." }
  ];
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4">
      <div className="w-full max-w-3xl rounded-2xl bg-white p-5 shadow-xl">
        <div className="flex items-center justify-between">
          <div className="text-lg font-semibold">Standards mapper (NaCCA/NCBPT)</div>
          <button onClick={onClose} className="rounded-xl border px-3 py-1.5 text-sm font-semibold">Close</button>
        </div>
        <div className="mt-3 grid gap-3 md:grid-cols-3">
          <div className="md:col-span-1">
            <label className="text-sm">Select course
              <select value={selectedCourse} onChange={(e) => setSelectedCourse(parseInt(e.target.value))} className="mt-1 w-full rounded-xl border px-3 py-2 text-sm">
                {sampleCourses.map((c) => (<option key={c.id} value={c.id}>{c.title}</option>))}
              </select>
            </label>
            <div className="mt-3 rounded-2xl border p-3 text-xs text-gray-600">Attach evidences: lesson plan, quiz bank, rubric (upload in production).</div>
          </div>
          <div className="md:col-span-2 rounded-2xl border p-3">
            <div className="font-semibold">Standards alignment</div>
            <ul className="mt-2 space-y-2 text-sm">
              {stds.map((s) => (
                <li key={s.id} className="flex items-center justify-between gap-3 rounded-xl border px-3 py-2">
                  <div>
                    <div className="font-medium">{s.id}</div>
                    <div className="text-xs text-gray-600">{s.text}</div>
                  </div>
                  <label className="flex items-center gap-2 text-xs">
                    <input type="checkbox" checked={!!mapped[s.id]} onChange={(e) => setMapped((m) => ({ ...m, [s.id]: e.target.checked }))} />
                    Mapped
                  </label>
                </li>
              ))}
            </ul>
            <button className="mt-3 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white">Save mapping (mock)</button>
            <p className="mt-2 text-xs text-gray-500">* In production, mappings are versioned and exportable for audits.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function VerifyCertificateModal({ onClose }: { onClose: () => void }) {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<null | { ok: boolean; payload?: any }>(null);
  function check() {
    try { const raw = localStorage.getItem(CERT_KEY) || "{}"; const db = JSON.parse(raw); const payload = db[code]; setStatus(payload ? { ok: true, payload } : { ok: false }); } catch { setStatus({ ok: false }); }
  }
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl">
        <div className="mb-2 text-lg font-semibold">Verify certificate</div>
        <label className="text-sm">Enter code
          <input value={code} onChange={(e) => setCode(e.target.value)} className="mt-1 w-full rounded-xl border px-3 py-2 text-sm" />
        </label>
        <div className="mt-3 flex justify-end gap-2">
          <button className="rounded-xl border px-4 py-2 text-sm font-semibold" onClick={onClose}>Close</button>
          <button className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white" onClick={check}>Check</button>
        </div>
        {status && (<div className={`mt-3 rounded-xl border px-3 py-2 text-sm ${status.ok ? "border-green-600 text-green-700" : "border-red-600 text-red-700"}`}>{status.ok ? (<div>Valid • {status.payload.name} • {status.payload.course}<div className="text-xs text-gray-600">Issued {status.payload.date}</div></div>) : ("Invalid code")}</div>)}
      </div>
    </div>
  );
}

// ---------------- App ----------------
export default function GESElearningPrototype() {
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState<string | null>(null);
  const [role, setRole] = useState<Role>("Guest");
  const [openCourse, setOpenCourse] = useState<any | null>(null);
  const [payingCourse, setPayingCourse] = useState<any | null>(null);
  const [rosterOpen, setRosterOpen] = useState(false);
  const [mapperOpen, setMapperOpen] = useState(false);
  const [verifyOpen, setVerifyOpen] = useState(false);

  const filtered = useMemo(() => {
    return sampleCourses.filter((c) => {
      const matchQ = query ? `${c.title} ${c.category} ${c.level} ${c.instructor}`.toLowerCase().includes(query.toLowerCase()) : true;
      const matchCat = activeCat ? c.category === categories.find((x) => x.id === activeCat)?.name : true;
      return matchQ && matchCat;
    });
  }, [query, activeCat]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-gray-100 text-gray-900">
      {/* Top nav */}
      <header className="sticky top-0 z-10 bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-extrabold tracking-tight">GES Learn</span>
            <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs font-semibold">Beta</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <a className="hover:text-yellow-300" href="#courses">Courses</a>
            <a className="hover:text-yellow-300" href="#dashboards">Dashboards</a>
            <a className="hover:text-yellow-300" href="#diagram">Architecture</a>
            <button onClick={() => setVerifyOpen(true)} className="hover:text-yellow-300">Verify certificate</button>
            <a className="hover:text-yellow-300" href="#about">About</a>
          </nav>
          <div className="flex items-center gap-3">
            <RoleSwitcher role={role} setRole={setRole} />
            <button className="rounded-xl bg-yellow-400 px-4 py-2 text-sm font-semibold text-gray-800 hover:bg-yellow-300">Sign in</button>
            <button className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-gray-100">Create account</button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 pt-10 md:pt-16">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <h1 className="text-4xl font-extrabold leading-tight text-blue-800 md:text-5xl">A National E‑Learning Hub for Ghana Education Service 🇬🇭</h1>
            <p className="mt-4 text-lg text-gray-700">Empowering learners and educators with accessible, curriculum‑aligned online courses.</p>
            <div className="mt-6 flex gap-3">
              <input value={query} onChange={(e) => setQuery(e.target.value)} type="text" placeholder="Search courses..." className="flex-1 rounded-2xl border px-4 py-3 text-sm" />
              <button className="rounded-2xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-500">Search</button>
            </div>
          </div>
          <div className="rounded-3xl border bg-gradient-to-br from-white via-blue-50 to-indigo-100 p-6 shadow-sm">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="rounded-2xl bg-blue-600/10 p-4"><div className="text-2xl font-bold text-blue-700">1.2M+</div><div className="text-sm text-gray-600">Learners</div></div>
              <div className="rounded-2xl bg-indigo-600/10 p-4"><div className="text-2xl font-bold text-indigo-700">12k+</div><div className="text-sm text-gray-600">Teachers</div></div>
              <div className="rounded-2xl bg-yellow-500/10 p-4"><div className="text-2xl font-bold text-yellow-600">3k+</div><div className="text-sm text-gray-600">Courses</div></div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-6 py-8">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">Browse by category</h2>
          <button onClick={() => setActiveCat(null)} className="text-sm underline" aria-label="Clear category filter">Clear</button>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-6">
          {categories.map((c) => (
            <button key={c.id} onClick={() => setActiveCat(c.id)} className={`rounded-2xl border px-4 py-3 text-left text-sm transition hover:shadow-sm ${activeCat === c.id ? "border-indigo-600" : ""}`}>
              <div className="font-semibold">{c.name}</div>
              <div className="text-xs text-gray-600">Curriculum‑aligned</div>
            </button>
          ))}
        </div>
      </section>

      {/* Courses */}
      <section id="courses" className="mx-auto max-w-7xl px-6 pb-12">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">Featured courses</h2>
          <a className="text-sm underline" href="#">View all</a>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((course) => (
            <div key={course.id} className="relative">
              <CourseCard course={course} onOpen={setOpenCourse} />
              <button onClick={() => setPayingCourse(course)} className="absolute right-3 top-3 rounded-lg bg-yellow-500 px-2 py-1 text-xs font-semibold text-white shadow hover:opacity-90" aria-label="Buy course via Mobile Money">MoMo</button>
            </div>
          ))}
          {filtered.length === 0 && (<div className="rounded-2xl border bg-white p-8 text-center text-gray-600">No courses match your filters yet.</div>)}
        </div>
      </section>

      {/* Role‑based Dashboards */}
      <section id="dashboards" className="mx-auto max-w-7xl px-6 pb-12">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">{role} dashboard</h2>
          <div className="text-xs text-gray-500">Switch roles from the top‑right to preview</div>
        </div>
        {role === "Student" && <StudentDashboard onOpenCourse={setOpenCourse} />}
        {role === "Teacher" && <TeacherDashboard />}
        {role === "School Admin" && (<><div className="mb-3 text-sm text-gray-600">Manage rosters, licenses, and compliance.</div><div className="mb-4"><button onClick={() => setRosterOpen(true)} className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white">Import roster (CSV/EMIS)</button></div><SchoolAdminDashboard /></>)}
        {role === "GES QA" && (<><div className="mb-3 text-sm text-gray-600">Quality assurance for content and assessment alignment.</div><div className="mb-4"><button onClick={() => setMapperOpen(true)} className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white">Open standards mapper</button></div><GESQADashboard /></>)}
        {role === "Guest" && (<div className="rounded-2xl border bg-white p-6 text-sm text-gray-700">Sign in to access a personalized dashboard. Use the role switcher to preview Student/Teacher/Admin/QA views.</div>)}
      </section>

      {/* Architecture Diagram */}
      <section id="diagram" className="mx-auto max-w-7xl px-6 pb-16">
        <div className="mb-4 flex items-center justify-between"><h2 className="text-xl font-bold">System architecture (draft)</h2><span className="text-xs text-gray-500">v0.5</span></div>
        <ArchitectureDiagram />
        <ul className="mt-4 list-disc space-y-1 pl-6 text-sm text-gray-700">
          <li>Mobile‑first, low‑bandwidth UI; supports offline via service workers.</li>
          <li>SSO with GES identity; school rosters via CSV, EMIS, or OpenID Connect.</li>
          <li>Content delivery via CDN with regional edge; adaptive streaming for video.</li>
          <li>MoMo integrations (MTN/Vodafone/AirtelTigo) for paid courses and stipends.</li>
          <li>Analytics for learner progress and system usage (privacy‑preserving).</li>
        </ul>
      </section>

      {/* Footer */}
      <footer id="about" className="bg-gradient-to-r from-blue-700 to-indigo-700 py-8 text-center text-sm text-white">
        © {new Date().getFullYear()} GES Learn — Built for demonstration. All rights reserved.
      </footer>

      {openCourse && (<CoursePlayer course={openCourse} onClose={() => setOpenCourse(null)} />)}
      {payingCourse && (<PaymentModal course={payingCourse} onClose={() => setPayingCourse(null)} onPaid={() => { setOpenCourse(payingCourse); setPayingCourse(null); }} />)}
      {rosterOpen && (<RosterImportModal onClose={() => setRosterOpen(false)} />)}
      {mapperOpen && (<StandardsMapperModal onClose={() => setMapperOpen(false)} />)}
      {verifyOpen && (<VerifyCertificateModal onClose={() => setVerifyOpen(false)} />)}
    </div>
  );
}

// ---------------- Dev sanity tests ----------------
if (typeof window !== "undefined") {
  try {
    console.assert(roles.includes("Student"), "roles should include Student");
    console.assert(sampleQuiz.questions.length === 3, "sampleQuiz should have 3 questions");
    console.assert(sampleCourses.every((c) => !!c.title && !!c.video), "courses must have title & video");
    // Certificate store/verify round‑trip
    const payload = { name: "Test Student", course: "Test Course", date: "1/1/2030" };
    const code = simpleHash(`${payload.name}|${payload.course}|${payload.date}`);
    const db = JSON.parse(localStorage.getItem(CERT_KEY) || "{}");
    db[code] = payload; localStorage.setItem(CERT_KEY, JSON.stringify(db));
    const back = JSON.parse(localStorage.getItem(CERT_KEY) || "{}")[code];
    console.assert(back?.course === "Test Course", "certificate round‑trip should work");
  } catch (e) {
    console.warn("Dev tests warning:", e);
  }
}
