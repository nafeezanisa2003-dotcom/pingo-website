import { useState, useEffect } from 'react'
import {
  Mail,
  Sparkles,
  Bell,
  ScanFace,
  CheckCircle2,
  Clock3,
  Wifi,
  Signal,
  BatteryFull,
  ShieldCheck,
  Fingerprint,
  Camera,
  ClipboardCheck,
  HeartPulse,
  CalendarCheck,
  Check,
} from 'lucide-react'

import './App.css'

// ============================
// NAVBAR
// ============================

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Pingo.</h2>

      <div className="nav-menu">
        <a href="#tentang">Tentang</a>
      </div>

      <button
        className="btn-demo"
        onClick={() => {
          document.getElementById('demo')?.scrollIntoView({
            behavior: 'smooth',
          })
        }}
      >
        Coba Demo
      </button>
    </nav>
  )
}

// ============================
// HERO
// ============================



function Hero() {
  const [email, setEmail] = useState('')
  const [pesan, setPesan] = useState('')

  function handleDaftar() {
    if (!email.trim()) {
      setPesan('Masukkan email kampus terlebih dahulu.')
      return
    }

    if (!email.includes('@')) {
      setPesan('Format email belum benar.')
      return
    }

    setPesan('Terima kasih! Email kamu berhasil dicatat.')
    setEmail('')
  }

  return (
    <section className="hero-v2">

      {/* BAGIAN KIRI */}
      <div className="hero-content-v2">

        <h1>
          Siap hadir <span className="sparkle"><Sparkles size={22} /></span>
          <br />
          tanpa antre,
          <br />
          tanpa QR error?
          <br />
          <span className="blue-text">
            Kenali Pingo.
          </span>
        </h1>

        <p className="hero-description-v2">
          Pingo mencatat kehadiran lewat pengenalan wajah.
          Dosen memilih mode per kelas: tablet di ruangan
          atau selfie dari HP mahasiswa.
          Izin dan sakit juga bisa diajukan dari aplikasi.
        </p>

        <div className="email-form-v2">
          <span className="email-icon">
            <Mail size={20} />
          </span>

          <input
            type="email"
            placeholder="Alamat email kampus"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              setPesan('')
            }}
          />

          <button onClick={handleDaftar}>
            Daftar Info
          </button>
        </div>

        {pesan && (
          <p className="email-message-v2">
            {pesan}
          </p>
        )}

        <p className="hero-caption-v2">
          Dibangun dengan: Flutter · NestJS · Supabase · React
        </p>

      </div>

      {/* BAGIAN KANAN */}
      <div className="hero-phone-area">

        <div className="phone-blue-shadow"></div>

        <div className="phone-v2">

          <div className="phone-topbar">
            <span>08.00</span>
            <div className="phone-notch-v2"></div>
            <span className="phone-system-icons">
              <Signal size={13} />
                <Wifi size={13} />
                <BatteryFull size={15} />
              </span>
          </div>

          <div className="phone-heading">
            <strong>Presensi</strong>
            <small>Budi Pratama - TI 23</small>
          </div>

          <div className="phone-bell">
            <Bell size={20} />
          </div>

          <div className="face-scan">
          <div className="face-icon">
            <ScanFace size={42} strokeWidth={1.5} />
          </div>
          </div>

          <div className="phone-success">
            <CheckCircle2 size={17} />
            <span>Hadir 08.02</span>
          </div>

          <div className="phone-history">
            <strong>Riwayat Presensi</strong>

            <div className="history-item">
              <div>
                <b>Rekayasa Perangkat Lunak</b>
                <small>Hari ini, 08.00 WIB</small>
              </div>
              <span className="hadir-label">Hadir</span>
            </div>

            <div className="history-item">
              <div>
                <b>Basis Data</b>
                <small>Kemarin, 13.00 WIB</small>
              </div>
              <span className="izin-label">Izin</span>
            </div>
          </div>

          <div className="phone-bottom-line"></div>

        </div>

      </div>

    </section>
  )
}


// ============================
// FEATURE CARD
// ============================

function FeatureCard({ description, type }) {
  return (
    <div className="feature-card">
      <p className="feature-description">
        {description}
      </p>

      <div className={`feature-illustration ${type}`}>
        <div className="mini-phone">
          <div className="mini-notch"></div>

          {type === 'face' && (
            <div className="face-screen">
          <div className="scan-circle">
            <ScanFace size={36} strokeWidth={1.5} />
          </div>
              <span>
                <Check size={14} />
                  Hadir - Budi Pratama
              </span>
            </div>
          )}

          {type === 'permission' && (
            <div className="permission-screen">
              <strong>Pengajuan Absen</strong>
              <p>Jenis Izin / Sakit</p>
              <div className="fake-input">
                Sakit
              </div>
              <p>Keterangan</p>
              <div className="fake-input">
                Demam tinggi...
              </div>
              <div className="fake-button">
                Kirim
              </div>
            </div>
          )}

          {type === 'status' && (
            <div className="status-screen">
  <strong>Rekapitulasi</strong>

  <p>
    <CheckCircle2 /> Alika <span>Hadir</span>
  </p>

  <p>
    <CheckCircle2 /> Citra <span>Hadir</span>
  </p>

  <p>
    <Clock3 /> Fajar <span>Izin</span>
  </p>

  <p>
    <HeartPulse /> Nabila <span>Sakit</span>
  </p>
</div>
          )}
        </div>
      </div>
    </div>
  )
}

// ============================
// FEATURES
// ============================

function Features() {
  const dataFitur = [
    {
      description: 'Hadir cukup dengan wajah.',
      type: 'face',
    },
    {
      description:
        'Izin dan sakit dari HP, lengkap dengan bukti.',
      type: 'permission',
    },
    {
      description:
        'Status terlihat langsung oleh dosen.',
      type: 'status',
    },
  ]

  return (
    <section className="features" id="tentang">
      <h2>
        Presensi jadi lebih <span>mudah!</span>
      </h2>

      <div className="feature-list">
        {dataFitur.map((fitur) => (
          <FeatureCard
            key={fitur.type}
            description={fitur.description}
            type={fitur.type}
          />
        ))}
      </div>
    </section>
  )
}

// ============================
// TIGA LANGKAH
// ============================

function StepsSection() {
  const steps = [
    {
      number: '01',
      title: 'Daftarkan wajah sekali',
      description:
        'Ambil foto langsung dari kamera dan setujui penggunaan data.',
    },
    {
      number: '02',
      title: 'Hadir di kelas',
      description:
        'Menghadap tablet ruangan, atau selfie dari HP di lokasi kelas.',
    },
    {
      number: '03',
      title: 'Terlihat langsung',
      description:
        'Status muncul di dashboard dosen. Yang ragu ditandai kuning untuk dicek.',
    },
  ]

  return (
    <section className="steps-section">
      <h2>Tiga langkah, tanpa antre</h2>

      <div className="steps-list">
        {steps.map((step) => (
          <div className="step-item" key={step.number}>
            <span className="step-number">
              {step.number}
            </span>

            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

// ============================
// MODE PRESENSI
// ============================

function ModeSection() {
  return (
    <section className="mode-section">
      <h2>Dosen memilih mode per kelas</h2>

      <div className="mode-list">
        <div className="mode-card">
          <h3>Mode Tablet Kiosk</h3>
          <p>
            Satu tablet di ruangan. Jika wajah tidak
            dikenali, mahasiswa mengetik NIM dan dosen
            meninjau.
          </p>
        </div>

        <div className="mode-card">
          <h3>Mode Mandiri lewat HP</h3>
          <p>
            Selfie langsung dari kamera aplikasi,
            bukan galeri, dan harus berada di radius
            lokasi kelas.
          </p>
        </div>
      </div>

      <p className="mode-note">
        Kelas daring memakai selfie dengan cek liveness
        lewat aplikasi.
      </p>
    </section>
  )
}

// ============================
// PRIVASI WAJAH
// ============================

function PrivacySection() {
  return (
    <section className="privacy-section">
      <h2>Wajahmu tidak disimpan sebagai foto.</h2>

      <div className="privacy-list">
  <p>
    <ShieldCheck size={20} />
    Hanya template numerik, foto asli dihapus
  </p>

  <p>
    <Camera size={20} />
    Persetujuan sebelum mendaftar
  </p>

  <p>
    <Fingerprint size={20} />
    Data wajah bisa dihapus kapan saja
  </p>

  <p>
    <ClipboardCheck size={20} />
    Perubahan status tercatat dalam audit
  </p>
</div>
    </section>
  )
}

function AppPromo() {
  return (
    <section className="app-promo">
      <div className="promo-phone">
        <div className="promo-speaker"></div>

        <div className="promo-screen">
          <div className="promo-icon">
            <Fingerprint size={42} strokeWidth={1.5} />
          </div>
          <h3>Pingo</h3>
          <p>Presensi Kampus</p>
          <button>Mulai</button>
        </div>

        <div className="promo-home"></div>
      </div>

      <p className="promo-caption">
        Proyek mata kuliah RPL, belum dipasang di kampus.
      </p>
    </section>
  )
}

function FAQ() {
  const pertanyaan = [
    {
      tanya: 'Apakah harus beli hardware khusus?',
      jawab: 'Tidak. Mode kiosk memakai kamera tablet biasa, mode mandiri memakai HP mahasiswa.',
    },
    {
      tanya: 'Bagaimana jika wajah tidak dikenali?',
      jawab: 'Mahasiswa dapat mencoba kembali. Jika masih gagal, dosen dapat melakukan pengecekan secara manual.',
    },
    {
      tanya: 'Apakah selfie dari galeri bisa dipakai?',
      jawab: 'Tidak. Presensi menggunakan kamera langsung dari aplikasi untuk memastikan kehadiran.',
    },
    {
      tanya: 'Apakah Pingo sudah dipakai di kampus?',
      jawab: 'Pingo merupakan proyek mata kuliah RPL dan belum dipasang di lingkungan kampus.',
    },
  ]

  return (
    <section className="faq-section" id="faq">
      <h2>Pertanyaan umum</h2>

      <div className="faq-list">
        {pertanyaan.map((item, index) => (
          <details
            className="faq-item"
            key={index}
            open={index === 0}
          >
            <summary>
              {item.tanya}
            </summary>

            <p>{item.jawab}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-brand">
        <h3>
          <span className="footer-logo">
            <Fingerprint size={23} />
          </span> Pingo
        </h3>
        <p>
          Proyek mata kuliah RPL.
          <br />
          2026 Pingo.
        </p>
      </div>

      <div className="footer-column">
        <h4>Produk</h4>
        <a href="#tentang">Cara Kerja</a>
        <a href="#tentang">Mode</a>
        <a href="#tentang">Privasi</a>
      </div>

      <div className="footer-column">
        <h4>Bantuan</h4>
        <a href="#faq">FAQ</a>
      </div>

      <div className="footer-column">
        <h4>Proyek</h4>
        <a href="#footer">Tugas Mata Kuliah RPL</a>
      </div>
    </footer>
  )
}


function ScrollReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll(
      '.features, .steps-section, .mode-section, .privacy-section, .app-promo, .faq-section, .footer'
    )

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show-reveal')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.15,
      }
    )

    elements.forEach((element) => {
      element.classList.add('scroll-reveal')
      observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  return null
}


// ============================
// APP UTAMA
// ============================




function App() {
  useEffect(() => {
    const elements = document.querySelectorAll(
      '.features, .feature-card, .steps-section, .step-item, .mode-section, .mode-card, .privacy-section, .app-promo, .faq-section, .footer'
    )

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    )

    elements.forEach((element) => {
      element.classList.add('reveal')
      observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div className="container">
      <Navbar />
      <Hero />
      <Features />
      <StepsSection />
      <ModeSection />
      <PrivacySection />
      <AppPromo />
      <FAQ />
      <Footer />
    </div>
  )
}

export default App
