import React, { useState, useEffect, useRef } from 'react';
import { Calendar, MapPin, Clock, ArrowRight, Heart, Brain, Leaf, Menu, X, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';

const App = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  // Ref dan fungsi untuk slider tim
  const sliderRef = useRef(null);

  const scrollSlider = (direction) => {
    if (sliderRef.current) {
      const gap = 24; // Jarak antar kartu (gap-6) adalah 1.5rem = 24px
      const scrollAmount = sliderRef.current.offsetWidth + gap;
      sliderRef.current.scrollBy({ 
        left: direction === 'left' ? -scrollAmount : scrollAmount, 
        behavior: 'smooth' 
      });
    }
  };

  // Data tim
const teamMembers = [
    {
      name: "Bimo",
      role: "Founder",
      desc: "Menghadirkan harmoni melalui medium suara dan seni ekspresif, memandu Anda dengan lembut untuk melepaskan beban emosi yang terpendam.",
      img: "/images/team/IMG_8586.jpg"
    },
    {
      name: "Arin",
      role: "Founder",
      desc: "Berbekal pemahaman psikologi yang mendalam, ia memadukan filosofi penerimaan diri dengan asana ringan, menciptakan ruang aman untuk memeluk kerentanan.",
      img: "/images/team/IMG_8605.jpg"
    },
    {
      name: "Brian",
      role: "Facilitator",
      desc: "Spesialis regulasi emosi dan pemulihan trauma. Ia hadir menemani langkah Anda dalam merajut kembali pola pikir adaptif yang memberdayakan.",
      img: "/images/team/IMG_8580.jpg"
    },
    {
      name: "Maura",
      role: "Facilitator",
      desc: "Membantu Anda menyelami keheningan batin melalui praktik meditasi dan refleksi, menghadirkan ketenangan sejati di tengah riuhnya pikiran.",
      img: "/images/team/IMG_8599.jpg"
    },
    {
      name: "Scarlett",
      role: "Facilitator",
      desc: "Dengan lebih dari satu dekade dedikasi di jalur mindfulness, ia setia merawat ruang aman yang memungkinkan jiwa Anda beristirahat dan pulih seutuhnya.",
      img: "/images/team/IMG_8575.jpg"
    },
    {
      name: "Gabs",
      role: "Facilitator",
      desc: "Membimbing Anda untuk kembali 'pulang' ke dalam tubuh lewat harmoni pernapasan dan pergerakan yang berkesadaran penuh.",
      img: "/images/team/IMG_8585.jpg"
    },
    {
      name: "Stef",
      role: "Facilitator",
      desc: "Mengajak Anda merilis ketegangan fisik dan mental melalui terapi gerak intuitif, membiarkan tubuh bercerita dan memulihkan dirinya sendiri.",
      img: "/images/team/IMG_8590.jpg"
    },
    {
      name: "Inu",
      role: "Facilitator",
      desc: "Pendamping hangat dalam perjalanan penulisan jurnal dan eksplorasi diri, menuntun Anda menemukan jawaban yang selama ini bersembunyi di dalam hati.",
      img: "/images/team/IMG_8596.jpg"
    },
    {
      name: "Itin",
      role: "Facilitator",
      desc: "Menggunakan pendekatan koneksi alam dan pelambatan ritme hidup (slow living) untuk membantu Anda menumbuhkan kembali akar kedamaian batin.",
      img: "/images/team/IMG_8608.jpg"
    },
  ];

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-800">
      {/* Navbar */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center cursor-pointer" onClick={() => window.scrollTo(0,0)}>
              <span className={`text-2xl font-serif font-bold tracking-wider ${isScrolled ? 'text-teal-900' : 'text-white'}`}>
                ATMANARA
              </span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('tentang')} className={`text-sm font-medium hover:text-teal-600 transition-colors ${isScrolled ? 'text-stone-600' : 'text-stone-200'}`}>Tentang</button>
              <button onClick={() => scrollToSection('manfaat')} className={`text-sm font-medium hover:text-teal-600 transition-colors ${isScrolled ? 'text-stone-600' : 'text-stone-200'}`}>Manfaat</button>
              <button onClick={() => scrollToSection('tim')} className={`text-sm font-medium hover:text-teal-600 transition-colors ${isScrolled ? 'text-stone-600' : 'text-stone-200'}`}>Tim</button>
              <button onClick={() => scrollToSection('jadwal')} className={`text-sm font-medium hover:text-teal-600 transition-colors ${isScrolled ? 'text-stone-600' : 'text-stone-200'}`}>Jadwal</button>
              <button onClick={() => scrollToSection('daftar')} className="bg-teal-700 hover:bg-teal-800 text-white px-6 py-2 rounded-full text-sm font-medium transition-colors shadow-lg shadow-teal-900/20">
                Daftar Sekarang
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className={`${isScrolled ? 'text-stone-800' : 'text-white'}`}>
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-stone-100 absolute w-full shadow-lg">
            <div className="px-4 pt-2 pb-6 space-y-1 flex flex-col">
              <button onClick={() => scrollToSection('tentang')} className="block px-3 py-3 text-base font-medium text-stone-700 hover:bg-stone-50 text-left">Tentang</button>
              <button onClick={() => scrollToSection('manfaat')} className="block px-3 py-3 text-base font-medium text-stone-700 hover:bg-stone-50 text-left">Manfaat</button>
              <button onClick={() => scrollToSection('tim')} className="block px-3 py-3 text-base font-medium text-stone-700 hover:bg-stone-50 text-left">Tim</button>
              <button onClick={() => scrollToSection('jadwal')} className="block px-3 py-3 text-base font-medium text-stone-700 hover:bg-stone-50 text-left">Jadwal</button>
              <button onClick={() => scrollToSection('daftar')} className="mt-4 w-full bg-teal-700 hover:bg-teal-800 text-white px-6 py-3 rounded-full text-base font-medium transition-colors text-center">
                Daftar Sekarang
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&q=80&w=2000" 
            alt="Pemandangan alam yang tenang" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-stone-900/60 mix-blend-multiply"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
          <span className="text-teal-300 font-medium tracking-widest uppercase text-sm mb-4 block">
            Persembahan Atmanara
          </span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
            Selasar Diri
          </h1>
          <p className="text-lg md:text-2xl text-stone-200 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            Ruang aman untuk sejenak berhenti, menyelami keheningan, dan menemukan kembali harmoni di dalam jiwa.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button onClick={() => scrollToSection('daftar')} className="w-full sm:w-auto bg-teal-600 hover:bg-teal-500 text-white px-8 py-4 rounded-full text-lg font-medium transition-all transform hover:scale-105 flex items-center justify-center gap-2">
              Amankan Kursi Anda <ArrowRight size={20} />
            </button>
            <button onClick={() => scrollToSection('tentang')} className="w-full sm:w-auto bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/30 px-8 py-4 rounded-full text-lg font-medium transition-all">
              Pelajari Lebih Lanjut
            </button>
          </div>
        </div>
      </section>

      {/* Tentang Section */}
      <section id="tentang" className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1000" 
                  alt="Sesi meditasi atau refleksi" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-xl shadow-xl max-w-xs hidden md:block">
                <p className="text-teal-800 font-serif italic text-lg">
                  "Selasar adalah tempat transisi, jeda antara dunia luar yang bising dan ruang dalam yang tenang."
                </p>
              </div>
            </div>
            
            <div>
              <h2 className="text-teal-800 font-medium tracking-widest uppercase text-sm mb-2">Tentang Acara</h2>
              <h3 className="text-3xl md:text-4xl font-serif font-bold text-stone-800 mb-6">
                Mengapa Harus Selasar Diri?
              </h3>
              <div className="space-y-6 text-stone-600 text-lg leading-relaxed">
                <p>
                  Di tengah arus kehidupan modern yang serba cepat, kita seringkali lupa untuk memeriksa kabar diri sendiri. Atmanara menghadirkan <strong>Selasar Diri</strong> sebagai jawaban atas kebutuhan jiwa akan ruang untuk bernapas.
                </p>
                <p>
                  Ini bukan sekadar seminar, melainkan sebuah <em>retreat mini</em> interaktif. Anda akan dipandu untuk melepaskan beban emosional, mengenali pola pikir, dan memeluk kembali diri Anda secara utuh melalui metode mindfulness dan psikologi praktis.
                </p>
              </div>
              
              <div className="mt-8 space-y-4">
                {[
                  "Sesi Refleksi Diri Terpandu",
                  "Praktik Mindfulness & Breathwork",
                  "Safe Space untuk Sharing",
                  "Jurnal Eksklusif Selasar Diri"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center text-stone-700">
                    <CheckCircle2 className="text-teal-600 mr-3" size={20} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Manfaat Section */}
      <section id="manfaat" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-teal-800 font-medium tracking-widest uppercase text-sm mb-2">Apa yang Anda Dapatkan</h2>
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-stone-800 mb-4">
              Perjalanan Menuju Kesadaran
            </h3>
            <p className="text-stone-600 text-lg">
              Setiap elemen dalam acara ini dirancang khusus untuk membawa dampak nyata bagi kesejahteraan mental dan emosional Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-stone-50 p-8 rounded-2xl hover:shadow-lg transition-shadow border border-stone-100">
              <div className="w-14 h-14 bg-teal-100 text-teal-700 rounded-xl flex items-center justify-center mb-6">
                <Brain size={28} />
              </div>
              <h4 className="text-xl font-bold text-stone-800 mb-3">Kejernihan Pikiran</h4>
              <p className="text-stone-600 leading-relaxed">
                Pelajari teknik mengurai 'benang kusut' di kepala Anda. Kurangi overthinking dan temukan kembali fokus serta kejernihan dalam mengambil keputusan.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-stone-50 p-8 rounded-2xl hover:shadow-lg transition-shadow border border-stone-100">
              <div className="w-14 h-14 bg-rose-100 text-rose-700 rounded-xl flex items-center justify-center mb-6">
                <Heart size={28} />
              </div>
              <h4 className="text-xl font-bold text-stone-800 mb-3">Regulasi Emosi</h4>
              <p className="text-stone-600 leading-relaxed">
                Pahami bahasa emosi Anda. Dapatkan perangkat praktis untuk menghadapi stres, kecemasan, dan kelelahan mental (burnout) sehari-hari.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-stone-50 p-8 rounded-2xl hover:shadow-lg transition-shadow border border-stone-100">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-700 rounded-xl flex items-center justify-center mb-6">
                <Leaf size={28} />
              </div>
              <h4 className="text-xl font-bold text-stone-800 mb-3">Ketenangan Batin</h4>
              <p className="text-stone-600 leading-relaxed">
                Rasakan kembali koneksi dengan tubuh dan jiwa. Temukan ketenangan yang menetap, bukan sekadar pelarian sesaat dari rutinitas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tim Section */}
      <section id="tim" className="py-24 bg-stone-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-teal-800 font-medium tracking-widest uppercase text-sm mb-2">Fasilitator Anda</h2>
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-stone-800 mb-4">
              Tim Atmanara
            </h3>
            <p className="text-stone-600 text-lg">
              Berkenalan dengan para praktisi berpengalaman yang akan mendampingi perjalanan ke dalam diri Anda dengan penuh empati.
            </p>
          </div>

          <div className="relative group">
            {/* Tombol Kiri (Desktop) */}
            <button 
              onClick={() => scrollSlider('left')} 
              className="absolute left-0 top-1/2 -translate-y-1/2 -ml-5 z-10 bg-white p-3 rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.1)] text-teal-800 hover:bg-teal-50 hover:scale-110 transition-all opacity-0 group-hover:opacity-100 hidden md:flex items-center justify-center focus:outline-none"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Slider Container */}
            <div 
              ref={sliderRef} 
              className="flex overflow-x-auto gap-6 snap-x snap-mandatory pb-8 pt-4 px-4 -mx-4 sm:px-0 sm:mx-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] scroll-smooth"
            >
              {teamMembers.map((member, idx) => (
                <div key={idx} className="w-[85vw] sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)] shrink-0 snap-start bg-white rounded-2xl overflow-hidden shadow-sm border border-stone-100 hover:shadow-md transition-all duration-300 hover:-translate-y-1 group/card">
                  <div className="overflow-hidden h-72">
                    <img 
                      src={member.img} 
                      alt={member.name} 
                      className="w-full h-full object-cover object-center group-hover/card:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 text-center">
                    <h4 className="text-xl font-bold text-stone-800">{member.name}</h4>
                    <p className="text-teal-600 font-medium text-sm mb-3">{member.role}</p>
                    <p className="text-stone-600 text-sm leading-relaxed">{member.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Tombol Kanan (Desktop) */}
            <button 
              onClick={() => scrollSlider('right')} 
              className="absolute right-0 top-1/2 -translate-y-1/2 -mr-5 z-10 bg-white p-3 rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.1)] text-teal-800 hover:bg-teal-50 hover:scale-110 transition-all opacity-0 group-hover:opacity-100 hidden md:flex items-center justify-center focus:outline-none"
            >
              <ChevronRight size={24} />
            </button>
          </div>
          
          {/* Indikator Geser untuk Mobile */}
          <div className="md:hidden flex justify-center mt-2">
             <p className="text-stone-400 text-sm flex items-center gap-2">
               Geser untuk melihat semua tim <ArrowRight size={14} />
             </p>
          </div>
        </div>
      </section>

      {/* Jadwal & Lokasi Section */}
      <section id="jadwal" className="py-24 bg-stone-900 text-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-teal-800 rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-800 rounded-full blur-3xl opacity-20 translate-y-1/2 -translate-x-1/2"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-teal-400 font-medium tracking-widest uppercase text-sm mb-2">Informasi Acara</h2>
            <h3 className="text-3xl md:text-4xl font-serif font-bold mb-4">
              Detail Selasar Diri
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="bg-stone-800/50 backdrop-blur-sm border border-stone-700 p-8 rounded-2xl flex flex-col items-center text-center">
              <Calendar className="text-teal-400 mb-4" size={40} />
              <h4 className="text-xl font-bold mb-2">Tanggal</h4>
              <p className="text-stone-300">24 April 2026 - 26 April 2026</p>
              <p className="text-stone-400 text-sm mt-1">Satu hari penuh untuk diri sendiri</p>
            </div>

            <div className="bg-stone-800/50 backdrop-blur-sm border border-stone-700 p-8 rounded-2xl flex flex-col items-center text-center">
              <Clock className="text-teal-400 mb-4" size={40} />
              <h4 className="text-xl font-bold mb-2">Waktu</h4>
              <p className="text-stone-300"></p>
              <p className="text-stone-400 text-sm mt-1">Kegiatan dimulai pukul 19.00 WIB, 24 April 2026</p>
            </div>

            <div className="bg-stone-800/50 backdrop-blur-sm border border-stone-700 p-8 rounded-2xl flex flex-col items-center text-center md:col-span-2 lg:col-span-1">
              <MapPin className="text-teal-400 mb-4" size={40} />
              <h4 className="text-xl font-bold mb-2">Lokasi</h4>
              <p className="text-stone-300">Lereng Sisi Utara Gunung Lawu</p>
              <p className="text-stone-400 text-sm mt-1">Desa Girikerto, Kecamatan Sine, Kabupaten Ngawi</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA / Pendaftaran */}
      <section id="daftar" className="py-24 bg-teal-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-800 mb-6">
            Siap Memulai Perjalanan ke Dalam Diri?
          </h2>
          <p className="text-lg text-stone-600 mb-10 max-w-2xl mx-auto">
            Kapasitas acara kami batasi hanya untuk 5 peserta demi menjaga keintiman dan kualitas sesi. Amankan tempat Anda sekarang.
          </p>
          
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-teal-100 max-w-2xl mx-auto">
            <div className="mb-8">
              <span className="bg-teal-100 text-teal-800 text-sm font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                Early Bird Ticket
              </span>
              <div className="mt-4 flex justify-center items-baseline gap-2">
                <span className="text-5xl font-bold text-stone-800">Rp 550.000</span>
                <span className="text-stone-400 line-through">Rp 750.000</span>
              </div>
              <p className="text-stone-500 text-sm mt-2">Berlaku hingga 20 April 2026</p>
            </div>

            <ul className="text-left space-y-3 mb-8 text-stone-600 max-w-md mx-auto">
              <li className="flex items-center"><CheckCircle2 className="text-teal-500 mr-2" size={18} /> Eksklusif Journal Kit Atmanara</li>
              <li className="flex items-center"><CheckCircle2 className="text-teal-500 mr-2" size={18} /> Akomodasi selama acara</li>
              <li className="flex items-center"><CheckCircle2 className="text-teal-500 mr-2" size={18} /> Pendampingan 1 - 1 oleh Atmanara</li>
            </ul>

            <a 
              href="https://forms.google.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full block text-center bg-teal-700 hover:bg-teal-800 text-white py-4 rounded-xl text-lg font-bold transition-colors shadow-lg shadow-teal-900/20"
            >
              Isi Formulir Pendaftaran
            </a>
            <p className="mt-4 text-xs text-stone-400">Pembayaran aman. Informasi akan dikirimkan via email.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400 py-12 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <span className="text-2xl font-serif font-bold text-white tracking-wider block mb-2">ATMANARA</span>
            <p className="text-sm">Menemani perjalanan jiwamu.</p>
          </div>
          
          <div className="flex gap-6">
            <a href="#" className="hover:text-teal-400 transition-colors">Instagram</a>
            <a href="#" className="hover:text-teal-400 transition-colors">WhatsApp</a>
            <a href="#" className="hover:text-teal-400 transition-colors">Email</a>
          </div>
        </div>
        <div className="mt-12 text-center text-sm border-t border-stone-800 pt-8 max-w-7xl mx-auto px-4">
          &copy; {new Date().getFullYear()} Atmanara. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default App;