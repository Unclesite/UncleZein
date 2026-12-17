import React, { useState, useEffect } from 'react';
import { Compass, MapPin, Target, Zap, Anchor, ArrowRight, Sparkles, Camera, PenTool, Search, Briefcase, ExternalLink, Code2, X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { PASSIONS_DATA, Passion, ABOUT_MANIFESTO, ABOUT_LINKS, WHAT_I_DO_DATA, WhatIDoItem } from '../data/siteData';

interface FieldGalleryPhoto {
  id: string;
  src: string;
  alt: string;
  code: string;
  title: string;
  subtitle: string;
  objectPosition?: string;
}

const SELAT_MADURA_PHOTOS: FieldGalleryPhoto[] = [
  {
    id: 'jalesveva',
    src: '/20261213_100908.jpg',
    alt: 'Finisher Fin Swimming Piala Kasal Selat Madura 2026 di depan Monumen Jalesveva Jayamahe',
    code: '01 // SURABAYA',
    title: 'Monumen Jalesveva Jayamahe',
    subtitle: 'Fin Swimming Piala Kasal — Selat Madura 2026',
    objectPosition: 'center 35%',
  },
  {
    id: 'medal-front',
    src: '/IMG20261213110945.jpg',
    alt: 'Medali Koarmada Fin Swimming Piala Kasal Selat Madura 2026 sisi depan',
    code: '02 // KOARMADA II',
    title: 'Medali Fin Swimming Piala Kasal',
    subtitle: 'Selat Madura 2026 (Tampak Depan)',
    objectPosition: 'center center',
  },
  {
    id: 'medal-back',
    src: '/IMG20261213110936.jpg',
    alt: 'Medali Finisher Fin Swimming Piala Kasal Selat Madura 2026 sisi belakang',
    code: '03 // FINISHER',
    title: 'Finisher Selat Madura 2026',
    subtitle: 'Lintasan Laut & KRI Dewaruci',
    objectPosition: 'center center',
  },
];

interface AboutSectionProps {
  onSelectPassion: (passion: Passion) => void;
  onNavigate: (tab: string, path?: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onSelectPassion, onNavigate }) => {
  const [guitarError, setGuitarError] = useState(false);
  const [horseError, setHorseError] = useState(false);
  const [activePhoto, setActivePhoto] = useState<'horse' | 'guitar'>('horse');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [galleryErrors, setGalleryErrors] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % SELAT_MADURA_PHOTOS.length));
      if (e.key === 'ArrowLeft') setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + SELAT_MADURA_PHOTOS.length) % SELAT_MADURA_PHOTOS.length));
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  const getPassionIcon = (iconName: string) => {
    switch (iconName) {
      case 'Compass':
        return <Compass className="w-5 h-5" />;
      case 'MapPin':
        return <MapPin className="w-5 h-5" />;
      case 'Target':
        return <Target className="w-5 h-5" />;
      case 'Zap':
        return <Zap className="w-5 h-5" />;
      case 'Anchor':
        return <Anchor className="w-5 h-5" />;
      default:
        return <Compass className="w-5 h-5" />;
    }
  };

  const getWhatIDoIcon = (iconName: string) => {
    switch (iconName) {
      case 'PenTool':
        return <PenTool className="w-5 h-5" />;
      case 'Search':
        return <Search className="w-5 h-5" />;
      case 'Briefcase':
        return <Briefcase className="w-5 h-5" />;
      case 'Compass':
        return <Compass className="w-5 h-5" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5" />;
      default:
        return <Compass className="w-5 h-5" />;
    }
  };

  const handleWhatIDoClick = (item: WhatIDoItem) => {
    if (item.linkKey === 'writing') {
      onNavigate('ideas', '/ideas');
    } else if (item.linkKey === 'research') {
      onNavigate('research', '/research');
    } else {
      const link = ABOUT_LINKS[item.linkKey];
      if (link && !link.startsWith('#')) {
        window.open(link, '_blank');
      }
    }
  };

  return (
    <section id="about" className="py-8 sm:py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24">
        {/* 1. SECTION HEADER & HUMBLE REFLECTIVE MANIFESTO */}
        <div className="space-y-6 max-w-4xl">
          <div className="flex items-center gap-2 text-xs font-mono-code text-blue-400 uppercase tracking-widest font-bold">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <span>ABOUT // CATATAN & PERJALANAN</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight font-display text-balance leading-[1.1]">
            {ABOUT_MANIFESTO.credo}
          </h1>

          <div className="space-y-4 text-base sm:text-lg text-slate-300 font-light leading-relaxed">
            <p className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 text-slate-200">
              {ABOUT_MANIFESTO.lead}
            </p>
            <p className="text-slate-300 border-l-2 border-blue-500/60 pl-5 italic text-sm sm:text-base">
              "{ABOUT_MANIFESTO.secondary}"
            </p>
          </div>
        </div>

        {/* 2. WHAT I DO SECTION (Pillars & Editable Placeholders) */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-4">
            <div className="space-y-1">
              <div className="text-xs font-mono-code text-blue-400 uppercase tracking-widest font-bold">
                02 // WHAT I DO
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
                What I Do
              </h2>
              <p className="text-sm text-slate-400">
                Empat hal yang sering dikerjakan, masing-masing dengan jalurnya sendiri.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono-code text-slate-400">
              <Code2 className="w-3.5 h-3.5 text-blue-400" />
              <span>ABOUT_LINKS Configuration Active</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHAT_I_DO_DATA.map((item) => (
              <div
                key={item.id}
                onClick={() => handleWhatIDoClick(item)}
                className="glass-card rounded-2xl p-6 sm:p-7 border border-white/10 hover:border-blue-500/50 hover:bg-white/[0.03] transition-all duration-300 flex flex-col justify-between space-y-6 group cursor-pointer"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-blue-600/15 border border-blue-500/30 text-blue-400 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
                      {getWhatIDoIcon(item.iconName)}
                    </div>
                    <span className={`text-[11px] font-mono-code px-2.5 py-0.5 rounded-full border ${
                      item.isExternalPlaceholder
                        ? 'text-slate-400 border-white/10 bg-white/[0.02]'
                        : 'text-blue-300 border-blue-500/30 bg-blue-950/30'
                    }`}>
                      {item.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors font-display">
                      {item.title}
                    </h3>
                    <p className="text-xs text-blue-400 font-mono-code mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>

                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-mono-code">
                    {item.isExternalPlaceholder ? 'Tautan dapat diedit' : 'Buka Halaman'}
                  </span>
                  <span className="text-blue-400 font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    {item.isExternalPlaceholder ? (
                      <>Tautan Eksternal <ExternalLink className="w-3.5 h-3.5" /></>
                    ) : (
                      <>Lihat <ArrowRight className="w-3.5 h-3.5" /></>
                    )}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. NARRATIVE REFLECTION & AUTHENTIC PORTRAIT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Main Story Narrative */}
          <div className="lg:col-span-7 glass-card p-5 sm:p-8 lg:p-10 rounded-2xl border border-white/10 space-y-6">
            <h3 className="text-2xl font-bold text-white font-display">
              Membaca, Menulis, dan Melihat Tempatnya Langsung
            </h3>
            
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Banyak hal di sekitar kita yang sering diterima begitu saja tanpa sempat ditanyakan kembali. Di sisi lain, pembahasannya kadang terasa terlalu berjarak atau rumit.
            </p>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Saya lebih suka cara yang sederhana: membaca sumbernya sendiri, mencari tahu konteks sejarahnya, dan kalau memungkinkan, datang melihat tempatnya langsung. Sambil jalan-jalan, naik gunung, main ke laut, atau berkuda, ada banyak hal menarik yang bisa dipelajari dan dicatat.
            </p>

            {/* Authentic Photographic Documentation (Dual Mode Showcase) */}
            <div className="space-y-3 my-5">
              {/* Photo Selector Switcher */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-mono-code">
                  <button
                    type="button"
                    onClick={() => setActivePhoto('horse')}
                    className={`px-3 py-1.5 rounded-lg border transition-all cursor-pointer font-bold ${
                      activePhoto === 'horse'
                        ? 'bg-blue-600 text-white border-blue-500 shadow-sm'
                        : 'bg-white/[0.03] text-slate-400 border-white/10 hover:text-white'
                    }`}
                  >
                    01. Waktu Luang
                  </button>
                  <button
                    type="button"
                    onClick={() => setActivePhoto('guitar')}
                    className={`px-3 py-1.5 rounded-lg border transition-all cursor-pointer font-bold ${
                      activePhoto === 'guitar'
                        ? 'bg-blue-600 text-white border-blue-500 shadow-sm'
                        : 'bg-white/[0.03] text-slate-400 border-white/10 hover:text-white'
                    }`}
                  >
                    02. Outdoor
                  </button>
                </div>
              </div>

              {/* Photo Container */}
              <div className="rounded-2xl overflow-hidden border border-white/15 relative aspect-[16/11] sm:aspect-[16/10] bg-slate-950 shadow-2xl">
                {activePhoto === 'horse' ? (
                  !horseError ? (
                    <img
                      src="1001610070-ttH5C.jpg"
                      alt="Uncle Zein Berkuda"
                      className="w-full h-full object-cover filter contrast-105 transition-all duration-500"
                      style={{ objectPosition: 'center 38%' }}
                      onError={() => setHorseError(true)}
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 bg-gradient-to-br from-indigo-950 via-slate-900 to-black text-center">
                      <div className="w-16 h-16 rounded-full bg-blue-600/20 border border-blue-500/40 flex items-center justify-center mb-2">
                        <span className="text-xl font-bold text-white">UZ</span>
                      </div>
                      <span className="text-xs font-mono-code text-blue-400">Outdoor Photo</span>
                    </div>
                  )
                ) : (
                  !guitarError ? (
                    <img
                      src="1001627970-82AvF.jpg"
                      alt="Uncle Zein Santai"
                      className="w-full h-full object-cover object-center filter contrast-105 transition-all duration-500"
                      onError={() => setGuitarError(true)}
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 bg-gradient-to-br from-indigo-950 via-slate-900 to-black text-center">
                      <div className="w-16 h-16 rounded-full bg-blue-600/20 border border-blue-500/40 flex items-center justify-center mb-2">
                        <span className="text-xl font-bold text-white">UZ</span>
                      </div>
                      <span className="text-xs font-mono-code text-blue-400">Personal Photo</span>
                    </div>
                  )
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 right-3 sm:left-4 sm:right-4 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-code text-slate-200">
                  <span className="bg-black/70 px-2.5 py-1 rounded-md border border-white/10 backdrop-blur-sm flex items-center gap-1.5">
                    <Camera className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    <span>
                      {activePhoto === 'horse' ? 'UNCLE ZEIN // WAKTU LUANG' : 'UNCLE ZEIN // OUTDOOR'}
                    </span>
                  </span>
                  <span className="bg-blue-600/80 text-white px-2 py-0.5 rounded text-[10px] font-bold">
                    {activePhoto === 'horse' ? 'WAKTU LUANG' : 'OUTDOOR'}
                  </span>
                </div>
              </div>

              {/* Photo Caption Requested by User */}
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-between">
                <div>
                  <div className="text-white font-bold text-xs tracking-wide">Independent thinker</div>
                  <div className="text-blue-400 font-mono-code text-[11px] font-medium">Est. pertanyaan tanpa akhir</div>
                </div>
                <div className="text-[10px] font-mono-code text-slate-400 uppercase tracking-wider">
                  Uncle Zein Journal
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="text-xs text-blue-400 font-mono-code mb-1 font-bold">01. KEJUJURAN</div>
                <div className="text-xs text-slate-300">Fokus pada pertanyaan yang jujur, tanpa perlu merasa harus punya semua jawaban.</div>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="text-xs text-blue-400 font-mono-code mb-1 font-bold">02. KEJELASAN</div>
                <div className="text-xs text-slate-300">Memisahkan apa yang memang ada di sumbernya dari apa yang baru sebatas dugaan.</div>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="text-xs text-blue-400 font-mono-code mb-1 font-bold">03. KETERBUKAAN</div>
                <div className="text-xs text-slate-300">Terbuka untuk membaca sudut pandang lain dan memperbaiki catatan jika ada data baru.</div>
              </div>
            </div>
          </div>

          {/* Protocol card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card p-5 sm:p-8 rounded-2xl border border-white/10 space-y-4 glow-blue">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono-code text-blue-400 uppercase font-bold">Cara Membaca</span>
                <span className="text-xs text-slate-400 font-mono-code">4 Langkah Sederhana</span>
              </div>

              <h4 className="text-lg font-bold text-white font-display">
                Cara Saya Membaca & Memeriksa Hal yang Menarik
              </h4>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3 text-xs text-slate-300">
                  <span className="w-5 h-5 rounded-md bg-blue-600/20 text-blue-400 flex items-center justify-center shrink-0 font-mono-code font-bold">1</span>
                  <span><strong>Mulai dari Rasa Ingin Tahu:</strong> Melihat sebuah topik dari awal tanpa terburu-buru menyimpulkan.</span>
                </div>
                <div className="flex items-start gap-3 text-xs text-slate-300">
                  <span className="w-5 h-5 rounded-md bg-blue-600/20 text-blue-400 flex items-center justify-center shrink-0 font-mono-code font-bold">2</span>
                  <span><strong>Lihat Sumber Aslinya:</strong> Memeriksa teks asli dan bahasa yang digunakan agar tidak salah paham.</span>
                </div>
                <div className="flex items-start gap-3 text-xs text-slate-300">
                  <span className="w-5 h-5 rounded-md bg-blue-600/20 text-blue-400 flex items-center justify-center shrink-0 font-mono-code font-bold">3</span>
                  <span><strong>Bandingkan dengan Sejarah:</strong> Mencari tahu konteks waktu, tempat, dan catatan sejarah pendukung.</span>
                </div>
                <div className="flex items-start gap-3 text-xs text-slate-300">
                  <span className="w-5 h-5 rounded-md bg-blue-600/20 text-blue-400 flex items-center justify-center shrink-0 font-mono-code font-bold">4</span>
                  <span><strong>Gunakan Akal Sehat:</strong> Menguji apakah penjelasannya runtut, masuk akal, dan tidak saling bertabrakan.</span>
                </div>
              </div>

              <button
                onClick={() => onNavigate('research', '/research')}
                className="w-full mt-4 py-2.5 px-4 rounded-xl bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 border border-blue-500/30 text-xs font-mono-code font-bold flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>Lihat Catatan Riset Lengkap</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* 4. PERSONAL PASSIONS GRID (Enhanced Bento Box with Horseback Riding Photo) */}
        <div className="space-y-8 pt-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="text-xs font-mono-code text-blue-400 uppercase tracking-widest font-bold">
                KEGIATAN DI LUAR RUANG
              </div>
              <h3 className="text-3xl sm:text-5xl font-extrabold text-white font-display">
                Menikmati Alam dan Melatih Ketenangan
              </h3>
              <p className="text-sm text-slate-400 max-w-2xl leading-relaxed">
                Beberapa hal yang suka dilakukan saat di luar rumah—dari menyelam di laut, jalan-jalan ke tempat baru, berkuda, sampai memancing santai.
              </p>
            </div>

            <div className="text-xs text-slate-400 font-mono-code">
              Pilih kartu untuk membaca cerita singkatnya
            </div>
          </div>

          {/* Asymmetrical Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PASSIONS_DATA.map((passion, index) => {
              const isHorseback = passion.id === 'horseback';

              return (
                <div
                  key={passion.id}
                  onClick={() => onSelectPassion(passion)}
                  className={`glass-card rounded-2xl border border-white/10 relative overflow-hidden group cursor-pointer transition-all duration-300 hover:border-blue-500/60 hover:scale-[1.01] flex flex-col justify-between ${
                    isHorseback ? 'md:col-span-2 lg:col-span-2 bg-gradient-to-br from-[#0e1628] via-[#080d18] to-black border-blue-500/30 glow-blue' : 'p-6 sm:p-7'
                  }`}
                >
                  {isHorseback ? (
                    // Special 2-Column Showcase Layout for Berkuda with Photo and Fallback
                    <div className="grid grid-cols-1 md:grid-cols-12 h-full">
                      {/* Photo Column */}
                      <div className="md:col-span-6 relative aspect-[4/3] md:aspect-auto md:h-full min-h-[260px] overflow-hidden bg-slate-950">
                        {!horseError ? (
                          <img
                            src="1001610070-ttH5C.jpg"
                            alt="Uncle Zein Berkuda / Equestrian"
                            className="w-full h-full object-cover filter contrast-105 group-hover:scale-105 transition-transform duration-700"
                            style={{ objectPosition: 'center 38%' }}
                            onError={() => setHorseError(true)}
                            referrerPolicy="no-referrer"
                          />
                        ) : (
                          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 bg-gradient-to-br from-amber-950 via-slate-900 to-black text-center">
                            <div className="w-16 h-16 rounded-full bg-blue-600/20 border border-blue-500/40 flex items-center justify-center mb-2">
                              <span className="text-xl font-bold text-white">UZ</span>
                            </div>
                            <span className="text-xs font-mono-code text-blue-400">Equestrian Discipline</span>
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#080d18] pointer-events-none" />
                        <div className="absolute top-3.5 left-3.5 z-10 flex items-center gap-1.5 bg-black/70 px-2.5 py-1 rounded-md border border-white/10 text-[11px] font-mono-code text-blue-300 backdrop-blur-sm">
                          <Camera className="w-3.5 h-3.5 text-blue-400" />
                          <span>FIELD PHOTO // EQUESTRIAN</span>
                        </div>
                      </div>

                      {/* Content Column */}
                      <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/40 text-blue-400 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
                              {getPassionIcon(passion.iconName)}
                            </div>
                            <span className="text-xs font-mono-code text-blue-400 font-bold">
                              DISIPLIN 04
                            </span>
                          </div>

                          <div>
                            <h4 className="text-2xl font-bold text-white group-hover:text-blue-300 transition-colors font-display">
                              {passion.title}
                            </h4>
                            <p className="text-xs text-blue-400 font-mono-code mt-0.5">
                              {passion.subtitle}
                            </p>
                          </div>

                          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                            {passion.description}
                          </p>

                          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-blue-200 font-serif-title italic">
                            "{passion.quote}"
                          </div>
                        </div>

                        <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                          <span className="text-slate-400 font-mono-code">Equestrian Journal Ready</span>
                          <span className="text-blue-400 font-semibold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                            Buka Jurnal Lapangan <ArrowRight className="w-3 h-3" />
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    // Standard Bento Card
                    <>
                      {/* Subtle Vector Backdrop Graphics */}
                      <div className="absolute top-0 right-0 p-6 text-white/5 group-hover:text-blue-500/10 transition-colors pointer-events-none">
                        {getPassionIcon(passion.iconName)}
                      </div>

                      <div className="space-y-4">
                        {/* Top Header */}
                        <div className="flex items-center justify-between">
                          <div className="w-10 h-10 rounded-xl bg-blue-600/15 border border-blue-500/30 text-blue-400 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
                            {getPassionIcon(passion.iconName)}
                          </div>
                          <span className="text-[11px] font-mono-code text-slate-400 group-hover:text-blue-300 transition-colors">
                            0{index + 1}
                          </span>
                        </div>

                        <div>
                          <h4 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors font-display">
                            {passion.title}
                          </h4>
                          <p className="text-xs text-blue-400 font-mono-code mt-0.5">
                            {passion.subtitle}
                          </p>
                        </div>

                        <p className="text-slate-300 text-xs sm:text-sm leading-relaxed line-clamp-3">
                          {passion.description}
                        </p>
                      </div>

                      <div className="pt-6 mt-6 border-t border-white/10 space-y-3">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-slate-400 font-mono-code">Field Journal Ready</span>
                          <span className="text-blue-400 font-semibold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                            Buka Jurnal <ArrowRight className="w-3 h-3" />
                          </span>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>

          {/* Field Documentation Gallery: Fin Swimming Piala Kasal Selat Madura 2026 */}
          <div className="pt-8 border-t border-white/10 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-mono-code text-blue-400 uppercase tracking-widest font-bold">
                  <Camera className="w-3.5 h-3.5" />
                  <span>DOKUMENTASI LAPANGAN // SELAT MADURA 2026</span>
                </div>
                <h4 className="text-xl sm:text-2xl font-bold text-white font-display">
                  Fin Swimming Piala Kasal — Koarmada II Surabaya
                </h4>
              </div>
              <span className="text-xs font-mono-code text-slate-400">
                Ketuk foto untuk memperbesar
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
              {SELAT_MADURA_PHOTOS.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="glass-card rounded-2xl border border-white/10 hover:border-blue-500/60 overflow-hidden group cursor-pointer text-left transition-all duration-300 hover:-translate-y-0.5 flex flex-col bg-slate-950/80 shadow-xl"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-slate-950">
                    {!galleryErrors[photo.id] ? (
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        className="w-full h-full object-cover filter contrast-105 group-hover:scale-105 transition-transform duration-700"
                        style={{ objectPosition: photo.objectPosition || 'center center' }}
                        onError={() => setGalleryErrors((prev) => ({ ...prev, [photo.id]: true }))}
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 bg-gradient-to-br from-blue-950 via-slate-900 to-black text-center">
                        <Camera className="w-8 h-8 text-blue-400 mb-2" />
                        <span className="text-xs font-mono-code text-slate-300">{photo.title}</span>
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent pointer-events-none" />

                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                      <span className="bg-black/75 px-2.5 py-1 rounded-md border border-white/10 text-[10px] font-mono-code text-blue-300 backdrop-blur-sm">
                        {photo.code}
                      </span>
                      <span className="w-7 h-7 rounded-lg bg-black/70 border border-white/15 text-slate-200 flex items-center justify-center opacity-80 group-hover:opacity-100 group-hover:bg-blue-600 group-hover:border-blue-400 transition-all backdrop-blur-sm">
                        <Maximize2 className="w-3.5 h-3.5" />
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 pointer-events-none space-y-0.5">
                      <div className="text-sm font-bold text-white font-display leading-snug">
                        {photo.title}
                      </div>
                      <div className="text-[11px] font-mono-code text-slate-300 leading-snug">
                        {photo.subtitle}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Photo Lightbox Modal */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fadeIn"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-2xl flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="w-full flex items-center justify-between gap-3 px-1">
              <div className="min-w-0">
                <div className="text-[11px] font-mono-code text-blue-400 font-bold">
                  {SELAT_MADURA_PHOTOS[lightboxIndex].code}
                </div>
                <div className="text-sm sm:text-base font-bold text-white truncate font-display">
                  {SELAT_MADURA_PHOTOS[lightboxIndex].title}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors cursor-pointer shrink-0"
                aria-label="Tutup foto"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Portrait Frame */}
            <div className="relative w-full max-h-[75vh] aspect-[3/4] max-w-[540px] rounded-2xl overflow-hidden border border-white/15 bg-slate-950 shadow-2xl">
              <img
                src={SELAT_MADURA_PHOTOS[lightboxIndex].src}
                alt={SELAT_MADURA_PHOTOS[lightboxIndex].alt}
                className="w-full h-full object-contain bg-black"
                referrerPolicy="no-referrer"
              />

              <button
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex - 1 + SELAT_MADURA_PHOTOS.length) % SELAT_MADURA_PHOTOS.length)}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/70 hover:bg-blue-600 text-white border border-white/15 transition-colors cursor-pointer"
                aria-label="Foto sebelumnya"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % SELAT_MADURA_PHOTOS.length)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/70 hover:bg-blue-600 text-white border border-white/15 transition-colors cursor-pointer"
                aria-label="Foto berikutnya"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Bottom Thumbnails / Caption */}
            <div className="flex items-center justify-between w-full max-w-[540px] px-1 text-xs text-slate-300 font-mono-code">
              <span>{SELAT_MADURA_PHOTOS[lightboxIndex].subtitle}</span>
              <span className="text-blue-400 font-bold">
                {lightboxIndex + 1} / {SELAT_MADURA_PHOTOS.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
