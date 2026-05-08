"use client";

import { useState, useEffect, useRef } from "react";

// ============================================================
// DATA CONFIGURATION
// ============================================================

const WISUDA_DATE = "2026-09-27T08:00:00";
const STUDENT_NAME = "Aline Amay";

const teacherMessages = [
  { guru: "Bu Misfalah",    pesan: '"Kalian adalah kebanggaan kami, teruslah bersinar!"' },
  { guru: "Pak Firman",   pesan: '"Ilmu yang kalian pelajari adalah bekal terbaik untuk masa depan."' },
  { guru: "Bu Whyna",    pesan: '"Selamat wisuda, jadilah generasi yang membawa perubahan!"' },
  { guru: "Pak Thoriq",   pesan: '"Perjalanan kalian baru saja dimulai, terus semangat!"' },
  { guru: "Bu Henny",    pesan: '"Kami bangga menyaksikan perkembangan kalian selama ini."' },
  { guru: "Pak Guntur", pesan: '"Sukses selalu mengiringi langkah kalian ke depan!"' },
  { guru: "Bu Tenri",   pesan: '"Jadilah lulusan yang membawa nama baik SMK Telkom Malang!"' },
  { guru: "Pak Rendi",   pesan: '"Teknologi ada di tangan kalian, gunakan untuk kebaikan."' },
];

const graduates = [
  { name: "Aisyah Rahma Putri",  nim: "20240001", prodi: "RPL", kelas: "XII RPL 1", foto: "/logotelkom.png" },
  { name: "Budi Santoso",        nim: "20240002", prodi: "TKJ", kelas: "XII TKJ 1", foto: "/logotelkom.png" },
  { name: "Citra Dewi Lestari",  nim: "20240003", prodi: "RPL", kelas: "XII RPL 2", foto: "/logotelkom.png" },
  { name: "Dian Permata Sari",   nim: "20240004", prodi: "TKJ", kelas: "XII TKJ 2", foto: "/logotelkom.png" },
  { name: "Eko Prasetyo",        nim: "20240005", prodi: "RPL", kelas: "XII RPL 3", foto: "/logotelkom.png" },
  { name: "Farah Aulia",         nim: "20240006", prodi: "TKJ", kelas: "XII TKJ 3", foto: "/logotelkom.png" },
  { name: "Gilang Ramadhan",     nim: "20240007", prodi: "RPL", kelas: "XII RPL 4", foto: "/logotelkom.png" },
  { name: "Hana Fitria",         nim: "20240008", prodi: "TKJ", kelas: "XII TKJ 4", foto: "/logotelkom.png" },
  { name: "Ivan Kurniawan",      nim: "20240009", prodi: "RPL", kelas: "XII RPL 5", foto: "/logotelkom.png" },
  { name: "Julia Sari",          nim: "20240010", prodi: "TKJ", kelas: "XII TKJ 5", foto: "/logotelkom.png" },
  { name: "Kevin Pratama",       nim: "20240011", prodi: "RPL", kelas: "XII RPL 6", foto: "/logotelkom.png" },
  { name: "Lisa Amelia",         nim: "20240012", prodi: "RPL", kelas: "XII RPL 7", foto: "/logotelkom.png" },
  { name: "Muhammad Rizky",      nim: "20240013", prodi: "RPL", kelas: "XII RPL 8", foto: "/logotelkom.png" },
  { name: "Nadia Putri",         nim: "20240014", prodi: "TKJ", kelas: "XII TKJ 1", foto: "/logotelkom.png" },
];

const timeline = [
  { time: "07.00", event: "Registrasi & Foto Bersama Keluarga",       icon: "📸" },
  { time: "08.00", event: "Prosesi Masuk Wisudawan",                   icon: "🎓" },
  { time: "09.00", event: "Pembukaan & Sambutan Kepala Sekolah",       icon: "🎤" },
  { time: "10.00", event: "Pengukuhan Wisudawan Angkatan 32",          icon: "📜" },
  { time: "11.30", event: "Foto Bersama & Sesi Perayaan",              icon: "🎉" },
  { time: "12.30", event: "Resepsi & Makan Siang",                     icon: "🍽️" },
];

const stats = [
  { label: "Wisudawan",          value: "356",  icon: "🎓" },
  { label: "Program Studi",      value: "2",    icon: "📚" },
  { label: "Angkatan 32 Lulus", value: "100%", icon: "✅" },
  { label: "Total Kelas",        value: "13",   icon: "🏫" },
];

// ✅ PERUBAHAN: Hapus kategori "wisuda" dari galleryData
const galleryData = [
  { cat: "kelas",    label: "XII RPL 1 – Kompak Selalu",    img: "xii1.png" },
  { cat: "kelas",    label: "XII RPL 2 – The Coders",       img: "/xii2.png" },
  { cat: "kelas",    label: "XII TKJ 1 – Network Pro",      img: "/xii3.png" },
  { cat: "kelas",    label: "XII TKJ 2 – Solid Team",       img: "/xii4.png" },
  { cat: "angkatan", label: "Angkatan 32 Bersatu",          img: "/xii5.png" },
  { cat: "angkatan", label: "Foto Kelulusan Bersama",       img: "/xii1.png" },
  { cat: "kelas",    label: "XII RPL 3 – Semangat!",        img: "/xii3.png" },
  { cat: "angkatan", label: "Angkatan 32 – Selamanya",      img: "/xii5.png" },
  { cat: "kelas",    label: "XII TKJ 3 – Jaringan Terkuat", img: "/xii4.png" },
];

const bestGraduates = [
  { type: "akademik",    jurusan: "RPL", kelas: "XII RPL 1", name: "Aurel Nadia Safitri",  desc: "Nilai Akademik Tertinggi",  trophy: "🥇", img: "/best1.jpg" },
  { type: "akademik",    jurusan: "TKJ", kelas: "XII TKJ 2", name: "Fajar Ramadhan Putra", desc: "Nilai Akademik Tertinggi",  trophy: "🥇", img: "/best2.jpg" },
  { type: "nonakademik", jurusan: "RPL", kelas: "XII RPL 3", name: "Dinda Kusuma Wati",    desc: "Juara Lomba Nasional",      trophy: "🥈", img: "/best3.jpg" },
  { type: "nonakademik", jurusan: "TKJ", kelas: "XII TKJ 4", name: "Rizal Fauzi Akbar",    desc: "Atlet & Prestasi Olahraga", trophy: "🥈", img: "/best4.jpg" },
];

const faqs = [
  { q: "Apa yang perlu dibawa saat wisuda?",         a: "Bawa toga, kartu identitas, undangan resmi, dan dokumen pelengkap dari sekolah. Pastikan toga sudah diambil sehari sebelumnya." },
  { q: "Apakah keluarga bisa hadir?",                a: "Ya, setiap wisudawan dapat membawa maksimal 2 orang anggota keluarga dengan menunjukkan tiket undangan yang telah disediakan." },
  { q: "Dimana lokasi acara wisuda?",                a: "Aula SMK Telkom Malang, Jl. Danau Ranau, Sawojajar, Malang. Tersedia area parkir yang cukup luas untuk tamu." },
  { q: "Ada berapa program studi?",                  a: "SMK Telkom Malang memiliki 2 program studi: TKJ (Teknik Komputer Jaringan) dengan 5 kelas, dan RPL (Rekayasa Perangkat Lunak) dengan 8 kelas." },
  { q: "Bagaimana cara mendapatkan ijazah?",         a: "Ijazah akan diserahkan saat prosesi pengukuhan. Pastikan semua administrasi dan tunggakan telah diselesaikan sebelum hari wisuda." },
];

const initialMessages: MessageItem[] = [
  { name: "Rizky Pratama",  kelas: "XII RPL 1", text: "Terima kasih SMK Telkom Malang! 3 tahun penuh kenangan indah. Semoga persahabatan kita abadi 🙏", time: "2 jam lalu", anonymous: false },
  { name: "Siti Nurhayati", kelas: "XII TKJ 2", text: "Bangga bisa wisuda bareng teman-teman terbaik! SMK Telkom tempat tumbuhnya impian ✨",              time: "1 jam lalu", anonymous: false },
];

// ============================================================
// TYPES
// ============================================================

type GalleryCategory = "semua" | "kelas" | "angkatan";
type GradFilter      = "semua" | "RPL" | "TKJ";

interface GalleryItem {
  cat: GalleryCategory;
  label: string;
  emoji: string;
  color: string;
}

interface MessageItem {
  name: string;
  kelas: string;
  text: string;
  time: string;
  anonymous: boolean; // ✅ BARU
}

// ============================================================
// HOOKS
// ============================================================

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return { ref, inView };
}

function useCountdown(targetDate: string) {
  const [cd, setCd] = useState({ d: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    const tick = () => {
      const diff = new Date(targetDate).getTime() - Date.now();
      if (diff > 0) setCd({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetDate]);
  return cd;
}

function useLiveClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}

// ============================================================
// SMALL COMPONENTS
// ============================================================

function Particle({ style }: { style: React.CSSProperties }) {
  return (
    <div style={{ position: "absolute", borderRadius: "50%", pointerEvents: "none", ...style }} />
  );
}

// SEKITAR BARIS 152
function SmkLogo({ size = 80 }: { size?: number }) {
  return (
    <div style={{
      width: size, 
      height: size, 
      borderRadius: "50%",
      overflow: "hidden", // WAJIB ada supaya foto jadi bulat
      display: "flex", 
      alignItems: "center", 
      justifyContent: "center",
      border: `${size * 0.038}px solid rgba(201,168,76,0.5)`,
      flexShrink: 0,
    }}>
      <img 
        src="/logotelkom.png"  // GANTI dengan nama file yang ada di folder public
        alt="Foto Profil"
        style={{ 
          width: "100%", 
          height: "100%", 
          objectFit: "cover" // Supaya foto tidak gepeng
        }} 
      />
    </div>
  );
}

// ✅ BARU: Komponen jam analog estetik
function AnalogClock({ now }: { now: Date | null }) {
  if (!now) return null;
  const h = now.getHours() % 12;
  const m = now.getMinutes();
  const s = now.getSeconds();
  const hourDeg   = (h * 30) + (m * 0.5);
  const minuteDeg = m * 6;
  const secondDeg = s * 6;

  return (
    <svg width="110" height="110" viewBox="0 0 110 110">
      {/* Outer ring */}
      <circle cx="55" cy="55" r="52" fill="none" stroke="rgba(201,168,76,0.4)" strokeWidth="1.5"/>
      <circle cx="55" cy="55" r="48" fill="rgba(26,39,68,0.6)" stroke="rgba(201,168,76,0.25)" strokeWidth="0.5"/>
      {/* Hour ticks */}
      {Array.from({ length: 12 }, (_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const x1 = 55 + 40 * Math.sin(angle);
        const y1 = 55 - 40 * Math.cos(angle);
        const x2 = 55 + 44 * Math.sin(angle);
        const y2 = 55 - 44 * Math.cos(angle);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(201,168,76,0.7)" strokeWidth="1.5"/>;
      })}
      {/* Minute ticks */}
      {Array.from({ length: 60 }, (_, i) => {
        if (i % 5 === 0) return null;
        const angle = (i * 6 * Math.PI) / 180;
        const x1 = 55 + 42 * Math.sin(angle);
        const y1 = 55 - 42 * Math.cos(angle);
        const x2 = 55 + 44 * Math.sin(angle);
        const y2 = 55 - 44 * Math.cos(angle);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(201,168,76,0.25)" strokeWidth="0.8"/>;
      })}
      {/* Hour hand */}
      <line
        x1="55" y1="55"
        x2={55 + 24 * Math.sin((hourDeg * Math.PI) / 180)}
        y2={55 - 24 * Math.cos((hourDeg * Math.PI) / 180)}
        stroke="#F5F0E8" strokeWidth="3" strokeLinecap="round"
      />
      {/* Minute hand */}
      <line
        x1="55" y1="55"
        x2={55 + 34 * Math.sin((minuteDeg * Math.PI) / 180)}
        y2={55 - 34 * Math.cos((minuteDeg * Math.PI) / 180)}
        stroke="#E8DFC8" strokeWidth="2" strokeLinecap="round"
      />
      {/* Second hand */}
      <line
        x1="55" y1="55"
        x2={55 + 36 * Math.sin((secondDeg * Math.PI) / 180)}
        y2={55 - 36 * Math.cos((secondDeg * Math.PI) / 180)}
        stroke="#C9A84C" strokeWidth="1" strokeLinecap="round"
      />
      {/* Center dot */}
      <circle cx="55" cy="55" r="3" fill="#C9A84C"/>
      <circle cx="55" cy="55" r="1.5" fill="#F5F0E8"/>
    </svg>
  );
}

// ============================================================
// MAIN PAGE
// ============================================================

export default function WisudaPage() {
  // ✅ PERUBAHAN: Skema warna cream/beige seperti undangan
  const gold      = "#C9A84C";
  const goldLight = "#E8C97A";
  const navy      = "#1A2744";
  const navyDark  = "#0F1C35";
  const cream     = "#F5F0E8";
  const creamMid  = "#EDE8DC";
  const creamDark = "#DDD5C0";
  const bgCard    = "rgba(26,39,68,0.04)";
  const textDark  = "#1A1209";
  const textMid   = "#4A3B28";
  const textLight = "#7A6A52";

  const [scrollY,     setScrollY]     = useState(0);
  const [gradFilter,  setGradFilter]  = useState<GradFilter>("semua");
  const [galFilter,   setGalFilter]   = useState<GalleryCategory>("semua");
  const [openFaq,     setOpenFaq]     = useState<number | null>(null);
  const [teacherIdx,  setTeacherIdx]  = useState(0);
  const [teacherAnim, setTeacherAnim] = useState(true);
  const [messages,    setMessages]    = useState<MessageItem[]>(initialMessages);
  const [msgName,     setMsgName]     = useState("");
  const [msgKelas,    setMsgKelas]    = useState("");
  const [msgText,     setMsgText]     = useState("");
  const [msgError,    setMsgError]    = useState("");
  const [msgSuccess,  setMsgSuccess]  = useState(false);
  const [isAnonymous, setIsAnonymous] = useState(false); // ✅ BARU

  const heroRef     = useInView(0.1);
  const statsRef    = useInView(0.15);
  const timelineRef = useInView(0.1);
  const gradRef     = useInView(0.1);
  const galleryRef  = useInView(0.1);
  const bestRef     = useInView(0.1);
  const pesanRef    = useInView(0.1);
  const faqRef      = useInView(0.1);

  const countdown = useCountdown(WISUDA_DATE);
  const liveClock = useLiveClock();

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setTeacherAnim(false);
      setTimeout(() => {
        setTeacherIdx(i => (i + 1) % teacherMessages.length);
        setTeacherAnim(true);
      }, 400);
    }, 3500);
    return () => clearInterval(id);
  }, []);

  const filteredGrads   = gradFilter === "semua" ? graduates : graduates.filter(g => g.prodi === gradFilter);
  const filteredGallery = galFilter  === "semua" ? galleryData : galleryData.filter(g => g.cat === galFilter);

  // ✅ PERUBAHAN: Format jam lebih estetik dengan AM/PM
  const DAYS   = ["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];
  const MONTHS = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
  
  const clockHour   = liveClock ? liveClock.getHours() : 0;
  const clockMin    = liveClock ? String(liveClock.getMinutes()).padStart(2, "0") : "00";
  const clockSec    = liveClock ? String(liveClock.getSeconds()).padStart(2, "0") : "00";
  const isAM        = clockHour < 12;
  const hour12      = clockHour % 12 || 12;
  const dateStr     = liveClock
    ? `${DAYS[liveClock.getDay()]}, ${liveClock.getDate()} ${MONTHS[liveClock.getMonth()]} ${liveClock.getFullYear()}`
    : "";

  const pad = (n: number) => String(n).padStart(2, "0");

  // ✅ PERUBAHAN: Submit dengan opsi anonymous
  function handleSubmit() {
    if (!isAnonymous && (!msgName.trim() || !msgKelas)) {
      setMsgError("Lengkapi nama dan kelas ya! 😊");
      return;
    }
    if (!msgText.trim()) {
      setMsgError("Tuliskan pesanmu dulu ya! 😊");
      return;
    }
    setMsgError("");
    setMessages(prev => [{
      name: isAnonymous ? "Anonim" : msgName.trim(),
      kelas: isAnonymous ? "—" : msgKelas,
      text: msgText.trim(),
      time: "Baru saja",
      anonymous: isAnonymous,
    }, ...prev]);
    setMsgName(""); setMsgKelas(""); setMsgText("");
    setMsgSuccess(true);
    setTimeout(() => setMsgSuccess(false), 3000);
  }

  // ---- SHARED STYLES ----
  const sectionLabel: React.CSSProperties = {
    color: gold, letterSpacing: "5px", fontSize: 10,
    textTransform: "uppercase", marginBottom: 12, fontWeight: 600,
  };
  const sectionTitle: React.CSSProperties = {
    fontSize: "clamp(1.8rem,5vw,3rem)", fontWeight: 700, color: textDark, margin: 0,
  };
  const tabBtn = (active: boolean): React.CSSProperties => ({
    padding: "9px 22px", borderRadius: 40,
    border: `1px solid ${active ? gold : "rgba(201,168,76,0.3)"}`,
    background: active ? `linear-gradient(135deg,${gold},#A8822A)` : "transparent",
    color: active ? "#fff" : textMid,
    cursor: "pointer", fontSize: 12, letterSpacing: "1px",
    textTransform: "uppercase", fontWeight: active ? 700 : 500,
    transition: "all 0.2s",
  });

  // ============================================================
  return (
    <div style={{ fontFamily: "'DM Sans','Segoe UI',Arial,sans-serif", background: cream, color: textDark, overflowX: "hidden" }}>

      {/* ---- NAV ---- */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
        background: scrollY > 60 ? "rgba(245,240,232,0.96)" : "transparent",
        backdropFilter: scrollY > 60 ? "blur(16px)" : "none",
        borderBottom: scrollY > 60 ? `1px solid rgba(201,168,76,0.3)` : "none",
        transition: "all 0.4s ease",
        padding: "0 clamp(1rem,4vw,3rem)",
        display: "flex", alignItems: "center", justifyContent: "space-between", height: 62,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <SmkLogo size={36} />
          <span style={{ color: navy, fontWeight: 700, fontSize: 14, letterSpacing: "0.5px" }}>SMK Telkom Malang</span>
        </div>
        <div style={{ display: "flex", gap: "clamp(10px,2vw,24px)" }}>
          {["jadwal","gallery","lokasi","pesan","faq"].map(item => (
            <a key={item} href={`#${item}`} style={{
              color: textMid, textDecoration: "none", fontSize: 12,
              letterSpacing: "1.5px", textTransform: "uppercase", fontWeight: 500,
              transition: "color 0.2s",
            }}
              onMouseEnter={e => (e.currentTarget.style.color = gold)}
              onMouseLeave={e => (e.currentTarget.style.color = textMid)}
            >{item}</a>
          ))}
        </div>
      </nav>

      {/* ---- HERO ---- */}
      <section style={{
        minHeight: "100vh", position: "relative", overflow: "hidden",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        textAlign: "center", padding: "6rem clamp(1rem,5vw,4rem) 4rem",
        background: `radial-gradient(ellipse at 50% 0%,${creamMid} 0%,${cream} 65%)`,
      }}>
        {/* Decorative floral corners — subtle */}
        <div style={{ position: "absolute", top: 0, left: 0, width: 180, height: 180, background: `radial-gradient(circle at 0% 0%,rgba(201,168,76,0.12) 0%,transparent 70%)`, pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: 0, right: 0, width: 180, height: 180, background: `radial-gradient(circle at 100% 0%,rgba(201,168,76,0.12) 0%,transparent 70%)`, pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: 0, left: 0, width: 180, height: 180, background: `radial-gradient(circle at 0% 100%,rgba(201,168,76,0.12) 0%,transparent 70%)`, pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: 0, right: 0, width: 180, height: 180, background: `radial-gradient(circle at 100% 100%,rgba(201,168,76,0.12) 0%,transparent 70%)`, pointerEvents: "none" }} />

        {/* Rings */}
        {["min(620px,92vw)","min(420px,72vw)","min(240px,50vw)"].map((sz, i) => (
          <div key={i} style={{
            position: "absolute", width: sz, height: sz, borderRadius: "50%",
            border: `1px solid rgba(201,168,76,${0.08 + i * 0.06})`,
            top: "50%", left: "50%", transform: "translate(-50%,-50%)",
          }} />
        ))}

        {/* Particles */}
        {Array.from({ length: 16 }, (_, i) => (
          <Particle key={i} style={{
            width:  Math.random() * 3 + 2,
            height: Math.random() * 3 + 2,
            background: gold,
            opacity: Math.random() * 0.25 + 0.08,
            top:  `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animation: `float ${3 + Math.random() * 4}s ease-in-out infinite alternate`,
            animationDelay: `${Math.random() * 3}s`,
          }} />
        ))}

        <div ref={heroRef.ref} style={{
          position: "relative", zIndex: 2,
          opacity: heroRef.inView ? 1 : 0,
          transform: heroRef.inView ? "translateY(0)" : "translateY(40px)",
          transition: "all 1s ease",
        }}>
          {/* Logo */}
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
            <SmkLogo size={84} />
          </div>

          <p style={{ ...sectionLabel, marginBottom: 20 }}>✦ Wisudawan SMK Telkom Malang ✦</p>

          <h1 style={{
            fontSize: "clamp(2.2rem,8vw,5.5rem)", fontWeight: 700,
            lineHeight: 1.05, marginBottom: 10, letterSpacing: -1,
            background: `linear-gradient(135deg,${navyDark} 0%,${navy} 50%,#2C3E6B 100%)`,
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>{STUDENT_NAME}</h1>

          <p style={{ fontSize: "clamp(13px,2.5vw,17px)", color: textMid, marginBottom: 4, letterSpacing: 2 }}>
            Angkatan 32 · Wisuda 2026
          </p>
          <p style={{ fontSize: 14, color: textLight, marginBottom: 32 }}>
            Sabtu, 27 September 2026 · Aula SMK Telkom Malang
          </p>

          {/* Teacher greeting */}
          <div style={{
            background: "rgba(201,168,76,0.08)",
            border: "1px solid rgba(201,168,76,0.25)",
            borderRadius: 12, padding: "16px 24px", marginBottom: 28,
            maxWidth: 480, margin: "0 auto 28px",
          }}>
            <p style={{ fontSize: 11, color: textLight, letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 }}>
              🎓 Kata Guruku
            </p>
            <div style={{
              fontSize: 15, color: textMid, lineHeight: 1.5, fontStyle: "italic",
              opacity: teacherAnim ? 1 : 0,
              transform: teacherAnim ? "translateY(0)" : "translateY(8px)",
              transition: "all 0.4s ease",
            }}>
              <span style={{ fontSize: 11, color: gold, fontStyle: "normal", display: "block", marginBottom: 4 }}>
                Guru {teacherMessages[teacherIdx].guru}:
              </span>
              {teacherMessages[teacherIdx].pesan}
            </div>
          </div>

          {/* ✅ PERUBAHAN: Jam estetik — analog + digital berdampingan */}
          <div style={{
            background: `linear-gradient(135deg,${navy},${navyDark})`,
            border: `1px solid rgba(201,168,76,0.35)`,
            borderRadius: 20, padding: "20px 32px", marginBottom: 28, display: "inline-flex",
            alignItems: "center", gap: 24, boxShadow: "0 4px 32px rgba(26,39,68,0.15)",
          }}>
            {/* Jam analog */}
            <AnalogClock now={liveClock} />
            {/* Jam digital */}
            <div style={{ textAlign: "left" }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                <span style={{ fontSize: "clamp(2rem,5vw,2.8rem)", fontWeight: 300, color: cream, letterSpacing: 2, fontFamily: "'Courier New',monospace", lineHeight: 1 }}>
                  {String(hour12).padStart(2,"0")}:{clockMin}
                </span>
                <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <span style={{ fontSize: 11, color: isAM ? gold : textLight, fontWeight: isAM ? 700 : 400, letterSpacing: 1 }}>AM</span>
                  <span style={{ fontSize: 11, color: !isAM ? gold : textLight, fontWeight: !isAM ? 700 : 400, letterSpacing: 1 }}>PM</span>
                </div>
              </div>
              <div style={{ fontSize: 22, fontWeight: 300, color: gold, fontFamily: "'Courier New',monospace", letterSpacing: 2, marginTop: 2 }}>
                :{clockSec}
              </div>
              <div style={{ fontSize: 11, color: "rgba(245,240,232,0.5)", marginTop: 8, letterSpacing: 0.5 }}>{dateStr}</div>
            </div>
          </div>

          {/* ✅ PERUBAHAN: Countdown dengan gaya undangan */}
          <div style={{ marginBottom: 36 }}>
            <p style={{ fontSize: 11, color: textLight, letterSpacing: 4, textTransform: "uppercase", marginBottom: 14 }}>
              Menuju Hari Istimewa
            </p>
            <div style={{ display: "flex", gap: "clamp(8px,2vw,16px)", justifyContent: "center", flexWrap: "wrap" }}>
              {[
                { val: countdown.d, label: "Hari" },
                { val: countdown.h, label: "Jam" },
                { val: countdown.m, label: "Menit" },
                { val: countdown.s, label: "Detik" },
              ].map(({ val, label }, i) => (
                <div key={label} style={{ textAlign: "center", position: "relative" }}>
                  {/* Gold corner accents */}
                  <div style={{
                    background: creamMid,
                    border: `1px solid rgba(201,168,76,0.4)`,
                    borderRadius: 10, padding: "clamp(10px,2vw,18px) clamp(16px,3vw,26px)",
                    minWidth: 74, position: "relative",
                  }}>
                    {/* corner dots */}
                    {["0 0","100% 0","0 100%","100% 100%"].map((pos, j) => (
                      <div key={j} style={{
                        position: "absolute", width: 4, height: 4, borderRadius: "50%",
                        background: gold, opacity: 0.6,
                        ...(() => {
                          const [x,y] = pos.split(" ");
                          return {
                            top: y === "0" ? 5 : "auto", bottom: y === "100%" ? 5 : "auto",
                            left: x === "0" ? 5 : "auto", right: x === "100%" ? 5 : "auto",
                          };
                        })(),
                      }}/>
                    ))}
                    <div style={{ fontSize: "clamp(1.6rem,4vw,2.6rem)", fontWeight: 300, color: navy, lineHeight: 1, fontFamily: "'Courier New',monospace" }}>
                      {pad(val)}
                    </div>
                    <div style={{ fontSize: 10, color: gold, letterSpacing: 3, marginTop: 5, textTransform: "uppercase", fontWeight: 600 }}>
                      {label}
                    </div>
                  </div>
                  {/* Separator */}
                  {i < 3 && (
                    <span style={{ position: "absolute", right: -14, top: "50%", transform: "translateY(-60%)", color: gold, fontSize: 22, fontWeight: 300, opacity: 0.6 }}>·</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* CTA Buttons */}
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="#jadwal" style={{
              background: `linear-gradient(135deg,${gold},#A8822A)`,
              color: "#fff", padding: "13px 30px", borderRadius: 40,
              textDecoration: "none", fontSize: 13, letterSpacing: 2,
              textTransform: "uppercase", fontWeight: 700,
              transition: "transform 0.2s,box-shadow 0.2s", display: "inline-block",
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.05)"; e.currentTarget.style.boxShadow = "0 8px 32px rgba(201,168,76,0.4)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "none"; }}
            >Lihat Jadwal</a>
            <a href="#wisudawan" style={{
              border: `1px solid rgba(201,168,76,0.5)`, color: textMid,
              padding: "13px 30px", borderRadius: 40, textDecoration: "none",
              fontSize: 13, letterSpacing: 2, textTransform: "uppercase",
              transition: "background 0.2s", display: "inline-block",
            }}
              onMouseEnter={e => (e.currentTarget.style.background = "rgba(201,168,76,0.1)")}
              onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
            >Wisudawan</a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{ position: "absolute", bottom: 28, left: "50%", animation: "bounce 2s infinite" }}>
          <div style={{ width: 22, height: 36, border: `1.5px solid rgba(201,168,76,0.4)`, borderRadius: 10, display: "flex", alignItems: "flex-start", justifyContent: "center", padding: 5 }}>
            <div style={{ width: 3, height: 7, background: gold, borderRadius: 2, animation: "scrolldot 1.5s infinite" }} />
          </div>
        </div>
      </section>

      {/* ---- STATS ---- */}
      <section style={{ padding: "64px clamp(1rem,5vw,4rem)", background: creamMid }} ref={statsRef.ref}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))", gap: 20 }}>
          {stats.map((s, i) => (
            <div key={i} style={{
              textAlign: "center", padding: "28px 20px",
              border: `1px solid rgba(201,168,76,0.2)`, borderRadius: 14, background: cream,
              opacity: statsRef.inView ? 1 : 0,
              transform: statsRef.inView ? "translateY(0)" : "translateY(30px)",
              transition: `all 0.6s ease ${i * 0.1}s`,
            }}>
              <div style={{ fontSize: 28, marginBottom: 10 }}>{s.icon}</div>
              <div style={{ fontSize: "clamp(1.8rem,4vw,2.6rem)", fontWeight: 300, color: navy, lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: 11, color: textLight, marginTop: 6, letterSpacing: 2, textTransform: "uppercase" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ---- JADWAL / TIMELINE ---- */}
      <section id="jadwal" style={{ padding: "100px clamp(1rem,5vw,4rem)", background: cream }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }} ref={timelineRef.ref}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <p style={sectionLabel}>Rundown Acara</p>
            <h2 style={sectionTitle}>Jadwal Wisuda</h2>
          </div>
          <div style={{ position: "relative" }}>
            <div style={{
              position: "absolute", left: "clamp(24px,5vw,46px)", top: 0, bottom: 0,
              width: 1, background: `linear-gradient(to bottom,transparent,rgba(201,168,76,0.4),transparent)`,
            }} />
            {timeline.map((item, i) => (
              <div key={i} style={{
                display: "flex", gap: "clamp(20px,4vw,40px)", alignItems: "flex-start",
                marginBottom: 36, paddingLeft: "clamp(60px,11vw,110px)",
                position: "relative",
                opacity: timelineRef.inView ? 1 : 0,
                transform: timelineRef.inView ? "translateX(0)" : "translateX(-30px)",
                transition: `all 0.6s ease ${i * 0.1}s`,
              }}>
                <div style={{
                  position: "absolute", left: "clamp(12px,3vw,32px)",
                  width: 24, height: 24, borderRadius: "50%",
                  background: cream, border: `1.5px solid ${gold}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 10, color: gold, zIndex: 2,
                }}>✦</div>
                <div style={{ minWidth: 56, color: navy, fontSize: 13, paddingTop: 2, fontWeight: 600, letterSpacing: 1 }}>{item.time}</div>
                <div style={{
                  flex: 1, background: "rgba(201,168,76,0.05)",
                  border: "1px solid rgba(201,168,76,0.2)", borderRadius: 10,
                  padding: "clamp(14px,3vw,18px) clamp(16px,3vw,22px)",
                  display: "flex", alignItems: "center", gap: 14,
                  transition: "border-color 0.2s",
                }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.5)")}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.2)")}
                >
                  <span style={{ fontSize: 22 }}>{item.icon}</span>
                  <span style={{ fontSize: "clamp(13px,2.5vw,15px)", color: textMid }}>{item.event}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- WISUDAWAN ---- */}
      <section id="wisudawan" style={{ padding: "100px clamp(1rem,5vw,4rem)", background: creamMid }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }} ref={gradRef.ref}>
            <p style={sectionLabel}>Kebanggaan Kita</p>
            <h2 style={sectionTitle}>Wisudawan</h2>
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 10, marginBottom: 40, flexWrap: "wrap" }}>
            {(["semua","RPL","TKJ"] as GradFilter[]).map(f => (
              <button key={f} onClick={() => setGradFilter(f)} style={tabBtn(gradFilter === f)}>
                {f === "semua" ? "Semua" : f}
              </button>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(260px,100%),1fr))", gap: 20 }}>
            {filteredGrads.map((g, i) => (
              <div key={g.nim} style={{
                background: cream, border: `1px solid rgba(201,168,76,0.2)`,
                borderRadius: 14, padding: 22, cursor: "pointer",
                opacity: gradRef.inView ? 1 : 0,
                transform: gradRef.inView ? "translateY(0)" : "translateY(30px)",
                transition: `all 0.5s ease ${i * 0.07}s`,
              }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(201,168,76,0.5)";
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(201,168,76,0.2)";
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                 <div style={{
  width: 48,
  height: 48,
  borderRadius: "50%",
  overflow: "hidden",
  flexShrink: 0,
  border: "1px solid rgba(201,168,76,0.3)",
}}>
  <img
    src={g.foto}
    alt={g.name}
    style={{
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block",
    }}
  />
</div>
                  <div>
                    <div style={{ fontWeight: 600, color: textDark, fontSize: 14, marginBottom: 3 }}>{g.name}</div>
                    <div style={{ fontSize: 11, color: textLight }}>{g.nim} · {g.kelas}</div>
                  </div>
                </div>
                <div style={{ borderTop: "1px solid rgba(201,168,76,0.15)", paddingTop: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 12, color: textLight }}>{g.kelas}</span>
                  <span style={{
                    background: "rgba(26,39,68,0.08)", border: "1px solid rgba(26,39,68,0.15)",
                    borderRadius: 20, padding: "3px 10px", fontSize: 11, color: navy,
                  }}>{g.prodi}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- WISUDAWAN TERBAIK ---- */}
      <section style={{ padding: "100px clamp(1rem,5vw,4rem)", background: cream }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }} ref={bestRef.ref}>
            <p style={sectionLabel}>Prestasi Terbaik</p>
            <h2 style={sectionTitle}>Wisudawan Terbaik</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))", gap: 20 }}>
            {bestGraduates.map((b, i) => (
              <div key={i} style={{
                background: creamMid, border: "1px solid rgba(201,168,76,0.2)",
                borderRadius: 16, padding: 24, textAlign: "center",
                opacity: bestRef.inView ? 1 : 0,
                transform: bestRef.inView ? "translateY(0)" : "translateY(30px)",
                transition: `all 0.6s ease ${i * 0.1}s`,
              }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(-5px)"; (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(201,168,76,0.5)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(201,168,76,0.2)"; }}
              >
                <span style={{
                  display: "inline-block", padding: "4px 14px", borderRadius: 20,
                  fontSize: 10, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", marginBottom: 12,
                  ...(b.type === "akademik"
                    ? { background: "rgba(26,39,68,0.1)", color: navy, border: "1px solid rgba(26,39,68,0.2)" }
                    : { background: "rgba(201,168,76,0.15)", color: "#7A5A0A", border: "1px solid rgba(201,168,76,0.35)" }),
                }}>
                  {b.type === "akademik" ? "🏆 Akademik Terbaik" : "🌟 Non-Akademik Terbaik"}
                </span>
                <div style={{ fontSize: 34, marginBottom: 10 }}>{b.trophy}</div>
                <div style={{ fontSize: 15, fontWeight: 600, color: textDark, marginBottom: 4 }}>{b.name}</div>
                <div style={{ fontSize: 12, color: navy, marginBottom: 4 }}>{b.jurusan} – {b.kelas}</div>
                <div style={{ fontSize: 12, color: textLight }}>{b.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- GALLERY ---- */}
      <section id="gallery" style={{ padding: "100px clamp(1rem,5vw,4rem)", background: creamMid }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }} ref={galleryRef.ref}>
            <p style={sectionLabel}>Kenangan Bersama</p>
            <h2 style={sectionTitle}>Galeri Foto</h2>
          </div>

          {/* Filter Tabs */}
          <div style={{ display: "flex", justifyContent: "center", gap: 10, marginBottom: 36, flexWrap: "wrap" }}>
            {(["semua", "kelas", "angkatan"] as GalleryCategory[]).map(cat => (
              <button key={cat} onClick={() => setGalFilter(cat)} style={tabBtn(galFilter === cat)}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>

          {/* Grid Foto */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(250px,1fr))", gap: 20 }}>
            {filteredGallery.map((item, i) => (
              <div key={i} style={{
                borderRadius: 16, 
                overflow: "hidden", 
                aspectRatio: "4/3",
                position: "relative", 
                cursor: "pointer",
                border: "1px solid rgba(201,168,76,0.25)",
                background: "#ddd",
                opacity: galleryRef.inView ? 1 : 0,
                transform: galleryRef.inView ? "scale(1)" : "scale(0.94)",
                transition: `all 0.5s ease ${i * 0.05}s`,
              }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = "scale(1.04)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = "scale(1)"; }}
              >
                {/* FOTO UTAMA */}
                <img 
                  src={item.img} 
                  alt={item.label}
                  style={{ 
                    width: "100%", 
                    height: "100%", 
                    objectFit: "cover",
                    display: "block" 
                  }} 
                />

                {/* OVERLAY TEKS */}
                <div style={{
                  position: "absolute", 
                  inset: 0,
                  background: "linear-gradient(to top, rgba(26,39,68,0.8) 0%, transparent 50%)",
                  display: "flex", 
                  alignItems: "flex-end", 
                  padding: 16,
                }}>
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <span style={{ fontSize: 10, color: gold, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}>
                      {item.cat}
                    </span>
                    <span style={{ fontSize: 13, color: "#FFFFFF", fontWeight: 500 }}>
                      {item.label}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- LOKASI (MAP) ---- */}
      <section id="lokasi" style={{ padding: "100px clamp(1rem,5vw,4rem)", background: cream }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <p style={sectionLabel}>Tempat Pelaksanaan</p>
            <h2 style={sectionTitle}>Lokasi Wisuda</h2>
          </div>
          <div style={{ borderRadius: 16, overflow: "hidden", border: "2px solid rgba(201,168,76,0.35)", position: "relative", cursor: "pointer" }}
            onClick={() => window.open("https://maps.google.com/?q=SMK+Telkom+Malang", "_blank")}
            onMouseEnter={e => {
              (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(201,168,76,0.7)";
              const overlay = e.currentTarget.querySelector(".map-overlay") as HTMLElement;
              if (overlay) overlay.style.background = "rgba(26,39,68,0.45)";
              const btn = e.currentTarget.querySelector(".map-btn") as HTMLElement;
              if (btn) btn.style.opacity = "1";
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(201,168,76,0.35)";
              const overlay = e.currentTarget.querySelector(".map-overlay") as HTMLElement;
              if (overlay) overlay.style.background = "transparent";
              const btn = e.currentTarget.querySelector(".map-btn") as HTMLElement;
              if (btn) btn.style.opacity = "0";
            }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3951.7!2d112.6503!3d-7.9565!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd629b0e4a5b6d5%3A0x5b77f2f1a0b6fa3!2sSMK%20Telkom%20Malang!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid"
              width="100%" height="380" style={{ border: "none", display: "block", pointerEvents: "none" }}
              allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="map-overlay" style={{ position: "absolute", inset: 0, background: "transparent", transition: "background 0.3s", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div className="map-btn" style={{
                background: `linear-gradient(135deg,${gold},#A8822A)`, color: "#fff",
                padding: "12px 28px", borderRadius: 40, fontSize: 13, fontWeight: 700,
                letterSpacing: 1, textTransform: "uppercase", opacity: 0, transition: "opacity 0.3s",
                display: "flex", alignItems: "center", gap: 8,
              }}>📍 Buka di Google Maps</div>
            </div>
          </div>
          <div style={{
            marginTop: 16, background: creamMid, border: "1px solid rgba(201,168,76,0.2)",
            borderRadius: 12, padding: "16px 24px", display: "flex", gap: 20, alignItems: "center", flexWrap: "wrap",
          }}>
            <span style={{ fontSize: 28 }}>📍</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: navy, marginBottom: 4 }}>SMK Telkom Malang</div>
              <div style={{ fontSize: 13, color: textMid }}>Jl. Danau Ranau, Sawojajar, Kec. Kedungkandang, Kota Malang, Jawa Timur</div>
            </div>
            <button onClick={() => window.open("https://maps.google.com/?q=SMK+Telkom+Malang","_blank")} style={{
              background: `linear-gradient(135deg,${gold},#A8822A)`, color: "#fff",
              padding: "10px 20px", borderRadius: 40, border: "none", fontSize: 12,
              fontWeight: 700, letterSpacing: 1, cursor: "pointer", whiteSpace: "nowrap",
            }}>Buka Maps</button>
          </div>
        </div>
      </section>

      {/* ---- QUOTE ---- */}
      <section style={{
        padding: "80px clamp(1rem,5vw,4rem)", textAlign: "center",
        background: `linear-gradient(135deg,${navy} 0%,${navyDark} 50%,${navy} 100%)`,
        position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: `radial-gradient(circle at 20% 50%,rgba(201,168,76,0.06) 0%,transparent 50%),radial-gradient(circle at 80% 50%,rgba(201,168,76,0.06) 0%,transparent 50%)` }} />
        <div style={{ maxWidth: 680, margin: "0 auto", position: "relative", zIndex: 2 }}>
          <div style={{ fontSize: 60, color: gold, lineHeight: 0.5, marginBottom: 28, opacity: 0.4 }}>&ldquo;</div>
          <blockquote style={{ fontSize: "clamp(1rem,3.5vw,1.6rem)", fontStyle: "italic", color: cream, lineHeight: 1.7, margin: "0 0 28px", fontWeight: 300 }}>
            Ini bukan akhir dari sebuah perjalanan, melainkan awal dari babak baru yang lebih gemilang.
          </blockquote>
          <cite style={{ color: gold, fontSize: 13, letterSpacing: 3, textTransform: "uppercase", fontStyle: "normal" }}>
            — Kepala Sekolah SMK Telkom Malang
          </cite>
        </div>
      </section>

      {/* ---- PESAN & KESAN ---- */}
      {/* ✅ PERUBAHAN: Tambah toggle anonymous */}
      <section id="pesan" style={{ padding: "100px clamp(1rem,5vw,4rem)", background: cream }}>
        <div style={{ maxWidth: 680, margin: "0 auto" }} ref={pesanRef.ref}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <p style={sectionLabel}>Sampaikan Maknamu</p>
            <h2 style={sectionTitle}>Pesan &amp; Kesan</h2>
          </div>

          {/* Form */}
          <div style={{ background: creamMid, border: "1px solid rgba(201,168,76,0.25)", borderRadius: 16, padding: 32, marginBottom: 36 }}>
            
            {/* Toggle Anonymous */}
            <div style={{
              marginBottom: 20, padding: "14px 18px",
              background: isAnonymous ? "rgba(26,39,68,0.06)" : "rgba(201,168,76,0.06)",
              border: `1px solid ${isAnonymous ? "rgba(26,39,68,0.2)" : "rgba(201,168,76,0.25)"}`,
              borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "space-between",
              cursor: "pointer", transition: "all 0.3s",
            }} onClick={() => setIsAnonymous(p => !p)}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: textDark, marginBottom: 2 }}>
                  {isAnonymous ? "🎭 Kirim sebagai Anonim" : "👤 Kirim dengan Identitas"}
                </div>
                <div style={{ fontSize: 11, color: textLight }}>
                  {isAnonymous ? "Nama & kelas tidak akan ditampilkan" : "Nama & kelas akan terlihat oleh semua"}
                </div>
              </div>
              {/* Toggle switch */}
              <div style={{
                width: 44, height: 24, borderRadius: 12,
                background: isAnonymous ? navy : "#D4C5A9",
                position: "relative", transition: "background 0.3s", flexShrink: 0,
              }}>
                <div style={{
                  position: "absolute", top: 3, left: isAnonymous ? 23 : 3,
                  width: 18, height: 18, borderRadius: "50%",
                  background: isAnonymous ? gold : "#fff",
                  transition: "left 0.3s, background 0.3s",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.15)",
                }} />
              </div>
            </div>

            {/* Name & Kelas — hanya tampil jika tidak anonymous */}
            {!isAnonymous && (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                <div>
                  <label style={{ display: "block", fontSize: 11, color: textLight, letterSpacing: 1, textTransform: "uppercase", fontWeight: 600, marginBottom: 8 }}>Nama Lengkap</label>
                  <input
                    type="text" value={msgName} onChange={e => setMsgName(e.target.value)}
                    placeholder="Nama kamu..."
                    style={{ width: "100%", background: cream, border: "1px solid rgba(201,168,76,0.3)", borderRadius: 8, padding: "11px 14px", color: textDark, fontSize: 14, outline: "none", fontFamily: "inherit" }}
                    onFocus={e => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.7)")}
                    onBlur={e => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.3)")}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: 11, color: textLight, letterSpacing: 1, textTransform: "uppercase", fontWeight: 600, marginBottom: 8 }}>Kelas</label>
                  <select value={msgKelas} onChange={e => setMsgKelas(e.target.value)}
                    style={{ width: "100%", background: cream, border: "1px solid rgba(201,168,76,0.3)", borderRadius: 8, padding: "11px 14px", color: msgKelas ? textDark : textLight, fontSize: 14, outline: "none", fontFamily: "inherit", cursor: "pointer" }}
                  >
                    <option value="">Pilih kelas...</option>
                    <optgroup label="RPL">
                      {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={`XII RPL ${n}`}>XII RPL {n}</option>)}
                    </optgroup>
                    <optgroup label="TKJ">
                      {[1,2,3,4,5].map(n => <option key={n} value={`XII TKJ ${n}`}>XII TKJ {n}</option>)}
                    </optgroup>
                  </select>
                </div>
              </div>
            )}

            <div style={{ marginBottom: 20 }}>
              <label style={{ display: "block", fontSize: 11, color: textLight, letterSpacing: 1, textTransform: "uppercase", fontWeight: 600, marginBottom: 8 }}>Pesan &amp; Kesan</label>
              <textarea value={msgText} onChange={e => setMsgText(e.target.value)}
                placeholder="Tuliskan pesan, kenangan, dan kesanmu selama bersekolah di SMK Telkom Malang..."
                rows={4}
                style={{ width: "100%", background: cream, border: "1px solid rgba(201,168,76,0.3)", borderRadius: 8, padding: "11px 14px", color: textDark, fontSize: 14, outline: "none", resize: "vertical", fontFamily: "inherit" }}
                onFocus={e => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.7)")}
                onBlur={e => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.3)")}
              />
            </div>

            {msgError && <p style={{ color: "#B83232", fontSize: 13, marginBottom: 14 }}>{msgError}</p>}
            {msgSuccess && <p style={{ color: "#2D7A3A", fontSize: 13, marginBottom: 14 }}>✅ Pesan berhasil dikirim! Terima kasih 🙏</p>}

            <button onClick={handleSubmit} style={{
              width: "100%", background: `linear-gradient(135deg,${gold},#A8822A)`, color: "#fff",
              padding: 14, borderRadius: 10, border: "none", fontSize: 14, fontWeight: 700,
              letterSpacing: 2, textTransform: "uppercase", cursor: "pointer",
              transition: "transform 0.2s,box-shadow 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.02)"; e.currentTarget.style.boxShadow = "0 8px 32px rgba(201,168,76,0.35)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "none"; }}
            >Kirim Pesan &amp; Kesan ✨</button>
          </div>

          {/* Messages Wall */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {messages.map((m, i) => (
              <div key={i} style={{
                background: creamMid, border: "1px solid rgba(201,168,76,0.18)",
                borderRadius: 12, padding: "18px 20px",
                opacity: pesanRef.inView ? 1 : 0,
                transition: `opacity 0.5s ease ${i * 0.08}s`,
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8, gap: 12, flexWrap: "wrap" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    {/* Avatar */}
                    <div style={{
                      width: 32, height: 32, borderRadius: "50%",
                      background: m.anonymous ? "rgba(26,39,68,0.15)" : `linear-gradient(135deg,${navy},${navyDark})`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 14, flexShrink: 0,
                    }}>
                      {m.anonymous ? "🎭" : <span style={{ color: goldLight, fontWeight: 700, fontSize: 11 }}>{m.name.charAt(0)}</span>}
                    </div>
                    <span style={{ fontSize: 13, fontWeight: 600, color: m.anonymous ? textLight : navy }}>
                      {m.anonymous ? "Anonim 🎓" : m.name}
                    </span>
                  </div>
                  {!m.anonymous && (
                    <span style={{ fontSize: 11, color: textLight, background: "rgba(201,168,76,0.1)", padding: "2px 10px", borderRadius: 20, border: "1px solid rgba(201,168,76,0.2)" }}>{m.kelas}</span>
                  )}
                </div>
                <p style={{ fontSize: 13, color: textMid, lineHeight: 1.6, margin: 0 }}>{m.text}</p>
                <p style={{ fontSize: 10, color: creamDark, marginTop: 8, marginBottom: 0 }}>{m.time}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- FAQ ---- */}
      <section id="faq" style={{ padding: "100px clamp(1rem,5vw,4rem)", background: creamMid }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }} ref={faqRef.ref}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <p style={sectionLabel}>Pertanyaan Umum</p>
            <h2 style={sectionTitle}>FAQ</h2>
          </div>
          {faqs.map((item, i) => (
            <div key={i} style={{
              borderTop: i === 0 ? "1px solid rgba(201,168,76,0.2)" : "none",
              borderBottom: "1px solid rgba(201,168,76,0.2)",
              opacity: faqRef.inView ? 1 : 0,
              transition: `opacity 0.5s ease ${i * 0.1}s`,
            }}>
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{
                width: "100%", background: "none", border: "none",
                padding: "clamp(16px,3vw,22px) 0",
                display: "flex", justifyContent: "space-between", alignItems: "center",
                cursor: "pointer", color: textDark, textAlign: "left", gap: 16, fontFamily: "inherit",
              }}>
                <span style={{ fontSize: "clamp(14px,2.5vw,16px)" }}>{item.q}</span>
                <span style={{ color: gold, fontSize: 20, transition: "transform 0.3s", flexShrink: 0, transform: openFaq === i ? "rotate(45deg)" : "rotate(0deg)" }}>+</span>
              </button>
              <div style={{ maxHeight: openFaq === i ? 300 : 0, overflow: "hidden", transition: "max-height 0.4s ease" }}>
                <p style={{ color: textLight, paddingBottom: 22, margin: 0, fontSize: 14, lineHeight: 1.7 }}>{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---- CTA ---- */}
      <section style={{ padding: "72px clamp(1rem,5vw,4rem)", textAlign: "center", background: cream, borderTop: "1px solid rgba(201,168,76,0.2)" }}>
        <p style={sectionLabel}>Hari Istimewa</p>
        <h2 style={{ fontSize: "clamp(1.6rem,4vw,2.8rem)", color: textDark, fontWeight: 700, marginBottom: 10 }}>Selamat &amp; Sukses</h2>
        <p style={{ color: textLight, marginBottom: 36, fontSize: 15 }}>Kepada seluruh wisudawan angkatan 32 SMK Telkom Malang 2026</p>
        <a href="#pesan" style={{
          background: `linear-gradient(135deg,${gold},#A8822A)`,
          color: "#fff", padding: "14px 44px", borderRadius: 40,
          textDecoration: "none", fontSize: 13, letterSpacing: 2,
          textTransform: "uppercase", fontWeight: 700, display: "inline-block",
          transition: "transform 0.2s,box-shadow 0.2s",
        }}
          onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.05)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(201,168,76,0.4)"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "none"; }}
        >Tulis Pesan Sekarang</a>
      </section>

      {/* ---- FOOTER ---- */}
      <footer style={{ padding: "28px clamp(1rem,5vw,4rem)", background: navyDark, textAlign: "center", borderTop: `1px solid rgba(201,168,76,0.15)` }}>
        <p style={{ color: "rgba(201,168,76,0.4)", fontSize: 12, margin: 0 }}>
          © 2026 SMK Telkom Malang · Wisuda Angkatan 32 · Dibuat dengan ❤️
        </p>
      </footer>

      {/* ---- GLOBAL STYLES ---- */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        ::selection { background: rgba(201,168,76,0.3); color: #1A2744; }

        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50%       { transform: translateY(-12px) rotate(180deg); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50%       { transform: translateX(-50%) translateY(8px); }
        }
        @keyframes scrolldot {
          0%   { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(14px); opacity: 0; }
        }

        select option { background: #F5F0E8; color: #1A1209; }
        select optgroup { color: #A8822A; font-weight: 700; }

        @media (max-width: 520px) {
          .form-grid-2 { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}