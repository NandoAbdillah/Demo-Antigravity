"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Sidebar from "@/components/sidebar";
import {
  User,
  Briefcase,
  GraduationCap,
  Brain,
  Languages,
  Mail,
  Phone,
  MapPin,
  Save,
  Plus,
  Edit3,
  Trash2,
  X,
  Menu,
  Check,
  FileText,
  BarChart2,
} from "lucide-react";

interface Experience {
  id: string;
  position: string;
  company: string;
  start: string;
  end: string;
  description: string;
}

interface Education {
  id: string;
  degree: string;
  school: string;
  start: string;
  end: string;
}

interface Skill {
  name: string;
  level: number;
}

interface Language {
  name: string;
  level: string;
}

export default function CVBuilder() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // CV Form States
  const [name, setName] = useState("Alexender Smith");
  const [title, setTitle] = useState("Senior UX Designer");
  const [email, setEmail] = useState("alex.smith@email.com");
  const [phone, setPhone] = useState("+62 812 3456 7890");
  const [location, setLocation] = useState("Jakarta, Indonesia");
  const [about, setAbout] = useState(
    "Desainer UX berpengalaman dengan 5+ tahun pengalaman dalam menciptakan antarmuka digital yang intuitif dan menarik untuk berbagai platform SaaS. Memiliki rekam jejak dalam meningkatkan retensi pengguna melalui riset dan iterasi desain berbasis data."
  );

  const [experiences, setExperiences] = useState<Experience[]>([
    {
      id: "exp-1",
      position: "Lead UX Designer",
      company: "TechNova Solutions",
      start: "2021-01",
      end: "2023-10",
      description:
        "Memimpin tim desain beranggotakan 4 orang. Meningkatkan kepuasan pengguna sebesar 30% melalui redesain aplikasi inti. Mengimplementasikan sistem desain terpusat yang mempercepat waktu rilis fitur baru hingga 25%.",
    },
    {
      id: "exp-2",
      position: "UI/UX Designer",
      company: "Creative Digital Agency",
      start: "2018-03",
      end: "2020-12",
      description:
        "Merancang wireframe, prototipe, dan antarmuka akhir untuk 10+ klien korporat. Melakukan pengujian usabilitas yang mengidentifikasi dan memecahkan hambatan navigasi utama pada e-commerce klien.",
    },
  ]);

  const [educations, setEducations] = useState<Education[]>([
    {
      id: "edu-1",
      degree: "S1 Desain Komunikasi Visual",
      school: "Institut Teknologi Bandung",
      start: "2014",
      end: "2018",
    },
  ]);

  const [skills, setSkills] = useState<Skill[]>([
    { name: "Figma / Sketch", level: 5 },
    { name: "UI/UX Design", level: 4 },
    { name: "Prototyping", level: 4 },
    { name: "User Research", level: 3 },
  ]);

  const [languages, setLanguages] = useState<Language[]>([
    { name: "Indonesia", level: "Native" },
    { name: "English", level: "Professional Working" },
  ]);

  const [skillInput, setSkillInput] = useState("");

  const handleAddExperience = () => {
    const newExp: Experience = {
      id: `exp-${Date.now()}`,
      position: "Jabatan Baru",
      company: "Nama Perusahaan",
      start: "2024-01",
      end: "Present",
      description: "Tuliskan deskripsi pencapaian dan pekerjaan Anda di sini.",
    };
    setExperiences([...experiences, newExp]);
  };

  const handleUpdateExperience = (id: string, field: keyof Experience, value: string) => {
    setExperiences(
      experiences.map((exp) => (exp.id === id ? { ...exp, [field]: value } : exp))
    );
  };

  const handleDeleteExperience = (id: string) => {
    setExperiences(experiences.filter((exp) => exp.id !== id));
  };

  const handleAddEducation = () => {
    const newEdu: Education = {
      id: `edu-${Date.now()}`,
      degree: "Gelar / Jurusan",
      school: "Universitas / Institusi",
      start: "2020",
      end: "2024",
    };
    setEducations([...educations, newEdu]);
  };

  const handleUpdateEducation = (id: string, field: keyof Education, value: string) => {
    setEducations(
      educations.map((edu) => (edu.id === id ? { ...edu, [field]: value } : edu))
    );
  };

  const handleDeleteEducation = (id: string) => {
    setEducations(educations.filter((edu) => edu.id !== id));
  };

  const handleAddSkill = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && skillInput.trim()) {
      e.preventDefault();
      if (!skills.some((s) => s.name.toLowerCase() === skillInput.trim().toLowerCase())) {
        setSkills([...skills, { name: skillInput.trim(), level: 4 }]);
      }
      setSkillInput("");
    }
  };

  const handleDeleteSkill = (name: string) => {
    setSkills(skills.filter((s) => s.name !== name));
  };

  const handleSkillLevelChange = (name: string, level: number) => {
    setSkills(skills.map((s) => (s.name === name ? { ...s, level } : s)));
  };

  const handleSave = () => {
    alert("CV Data saved successfully!");
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return "";
    if (dateStr.toLowerCase() === "present") return "Present";
    const [year, month] = dateStr.split("-");
    if (!month) return dateStr;
    const months = [
      "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
      "Jul", "Agt", "Sep", "Okt", "Nov", "Des"
    ];
    const monthIndex = parseInt(month, 10) - 1;
    return `${months[monthIndex] || month} ${year}`;
  };

  return (
    <div className="flex w-full min-h-screen bg-neutral-bg text-text-body font-body-md overflow-hidden">
      {/* Sidebar navigation */}
      <Sidebar />

      {/* Main Split Screen Container */}
      <div className="flex-grow flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Mobile Navbar Header */}
        <header className="md:hidden flex h-16 w-full sticky top-0 z-40 bg-surface border-b border-border justify-between items-center px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-1 rounded-md text-text-muted focus:outline-none"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="font-semibold text-lg text-primary">CV Builder</div>
          </div>
          <button
            onClick={handleSave}
            className="bg-blue-600 text-white px-3 py-1.5 rounded-md text-sm font-medium hover:bg-blue-700 transition shadow-sm flex items-center gap-1 active:scale-[0.98]"
          >
            <Save className="w-4 h-4" />
            Simpan
          </button>
        </header>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <div className="md:hidden fixed inset-0 z-50 bg-black/40 flex">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                className="w-64 bg-surface h-full p-4 flex flex-col gap-2 shadow-xl"
              >
                <div className="flex justify-between items-center mb-6 px-2">
                  <span className="font-semibold text-lg text-primary">Menu Navigation</span>
                  <button onClick={() => setIsMobileMenuOpen(false)}>
                    <X className="w-5 h-5 text-text-muted" />
                  </button>
                </div>
                <nav className="flex-grow flex flex-col gap-1">
                  <a className="flex items-center gap-3 px-4 py-3 text-text-body hover:bg-surface-container rounded-lg" href="/">
                    <User className="w-5 h-5" />
                    <span>Home</span>
                  </a>
                  <a className="flex items-center gap-3 px-4 py-3 text-text-body hover:bg-surface-container rounded-lg" href="#">
                    <Briefcase className="w-5 h-5" />
                    <span>Jobs</span>
                  </a>
                  <a className="flex items-center gap-3 px-4 py-3 bg-secondary text-white font-medium rounded-lg" href="/cv">
                    <FileText className="w-5 h-5" />
                    <span>My CV</span>
                  </a>
                  <a className="flex items-center gap-3 px-4 py-3 text-text-body hover:bg-surface-container rounded-lg" href="#">
                    <BarChart2 className="w-5 h-5" />
                    <span>Job Tracker</span>
                  </a>
                </nav>
              </motion.div>
              <div className="flex-grow" onClick={() => setIsMobileMenuOpen(false)} />
            </div>
          )}
        </AnimatePresence>

        {/* Content Pane split in desktop */}
        <div className="flex-1 flex flex-col md:flex-row h-full overflow-hidden">
          {/* LEFT PANE: Form Input */}
          <section className="w-full md:w-1/2 lg:w-5/12 h-full bg-surface-container-lowest flex flex-col border-r border-border">
            {/* Desktop Pane Header */}
            <header className="hidden md:flex h-16 px-6 items-center justify-between border-b border-border bg-surface-container-lowest sticky top-0 z-10 shrink-0">
              <h2 className="text-[18px] font-semibold text-slate-800">CV Builder</h2>
              <button
                onClick={handleSave}
                className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition shadow-sm flex items-center gap-2 cursor-pointer active:scale-95"
              >
                <Save className="w-4 h-4" />
                Simpan &amp; Lanjutkan
              </button>
            </header>

            {/* Input fields form scrolling */}
            <div className="p-6 overflow-y-auto split-scroll flex-grow bg-neutral-bg">
              <div className="max-w-2xl mx-auto space-y-6 pb-12">
                {/* Basic Info Section */}
                <div className="bg-surface-container-lowest p-6 rounded-xl border border-border shadow-sm">
                  <h3 className="text-base font-semibold text-slate-800 mb-6 flex items-center gap-2">
                    <User className="w-5 h-5 text-blue-600" />
                    Informasi Dasar
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                        Nama Lengkap
                      </label>
                      <input
                        className="w-full border border-border rounded-lg px-4 py-2.5 text-sm text-slate-800 placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all"
                        type="text"
                        placeholder="Masukkan nama lengkap"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                        Profesi
                      </label>
                      <input
                        className="w-full border border-border rounded-lg px-4 py-2.5 text-sm text-slate-800 placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all"
                        type="text"
                        placeholder="Cth: Software Engineer"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
                    <div className="md:col-span-1">
                      <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                        Email
                      </label>
                      <input
                        className="w-full border border-border rounded-lg px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                    <div className="md:col-span-1">
                      <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                        Telepon
                      </label>
                      <input
                        className="w-full border border-border rounded-lg px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all"
                        type="text"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>
                    <div className="md:col-span-1">
                      <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                        Lokasi
                      </label>
                      <input
                        className="w-full border border-border rounded-lg px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all"
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                      Tentang Saya
                    </label>
                    <textarea
                      className="w-full border border-border rounded-lg px-4 py-2.5 text-sm text-slate-800 placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all resize-none font-sans"
                      placeholder="Tuliskan ringkasan profesional Anda..."
                      rows={4}
                      value={about}
                      onChange={(e) => setAbout(e.target.value)}
                    />
                  </div>
                </div>

                {/* Experience Section */}
                <div className="bg-surface-container-lowest p-6 rounded-xl border border-border shadow-sm">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-base font-semibold text-slate-800 flex items-center gap-2">
                      <Briefcase className="w-5 h-5 text-blue-600" />
                      Pengalaman Kerja
                    </h3>
                    <button
                      onClick={handleAddExperience}
                      className="text-blue-600 hover:text-blue-800 transition-colors flex items-center gap-1 text-xs font-semibold cursor-pointer"
                    >
                      <Plus className="w-4.5 h-4.5" /> Tambah
                    </button>
                  </div>
                  <div className="space-y-4">
                    <AnimatePresence initial={false}>
                      {experiences.map((exp) => (
                        <motion.div
                          key={exp.id}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="p-5 border border-border rounded-lg relative group bg-white hover:border-blue-300 transition-colors"
                        >
                          <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                            <button
                              onClick={() => handleDeleteExperience(exp.id)}
                              className="text-text-muted hover:text-danger transition-colors cursor-pointer"
                              title="Delete Item"
                            >
                              <Trash2 className="w-4.5 h-4.5" />
                            </button>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-4">
                            <div>
                              <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                                Posisi
                              </label>
                              <input
                                className="w-full border border-border rounded-lg px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
                                type="text"
                                placeholder="Posisi"
                                value={exp.position}
                                onChange={(e) =>
                                  handleUpdateExperience(exp.id, "position", e.target.value)
                                }
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                                Perusahaan
                              </label>
                              <input
                                className="w-full border border-border rounded-lg px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
                                type="text"
                                placeholder="Nama Perusahaan"
                                value={exp.company}
                                onChange={(e) =>
                                  handleUpdateExperience(exp.id, "company", e.target.value)
                                }
                              />
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-5 mb-4">
                            <div>
                              <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                                Mulai
                              </label>
                              <input
                                className="w-full border border-border rounded-lg px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
                                type="text"
                                placeholder="Cth: 2021-01"
                                value={exp.start}
                                onChange={(e) =>
                                  handleUpdateExperience(exp.id, "start", e.target.value)
                                }
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                                Selesai
                              </label>
                              <input
                                className="w-full border border-border rounded-lg px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
                                type="text"
                                placeholder="Cth: 2023-10 atau Present"
                                value={exp.end}
                                onChange={(e) =>
                                  handleUpdateExperience(exp.id, "end", e.target.value)
                                }
                              />
                            </div>
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                              Deskripsi
                            </label>
                            <textarea
                              className="w-full border border-border rounded-lg px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600 resize-none font-sans"
                              placeholder="Deskripsi pekerjaan..."
                              rows={3}
                              value={exp.description}
                              onChange={(e) =>
                                handleUpdateExperience(exp.id, "description", e.target.value)
                              }
                            />
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Education & Skills */}
                <div className="grid grid-cols-1 gap-6">
                  {/* Education Widget */}
                  <div className="bg-surface-container-lowest p-6 rounded-xl border border-border shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-base font-semibold text-slate-800 flex items-center gap-2">
                        <GraduationCap className="w-5 h-5 text-blue-600" />
                        Pendidikan
                      </h3>
                      <button
                        onClick={handleAddEducation}
                        className="text-blue-600 hover:text-blue-800 transition-colors cursor-pointer"
                      >
                        <Plus className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="space-y-4">
                      {educations.map((edu) => (
                        <div key={edu.id} className="p-4 border border-border rounded-lg relative group bg-white">
                          <button
                            onClick={() => handleDeleteEducation(edu.id)}
                            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 text-text-muted hover:text-danger transition-all cursor-pointer"
                          >
                            <X className="w-4 h-4" />
                          </button>
                          <div className="mb-3">
                            <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                              Gelar / Jurusan
                            </label>
                            <input
                              className="w-full border border-border rounded-lg px-4 py-2.5 text-sm text-slate-800 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                              type="text"
                              value={edu.degree}
                              onChange={(e) =>
                                handleUpdateEducation(edu.id, "degree", e.target.value)
                              }
                            />
                          </div>
                          <div className="mb-3">
                            <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                              Universitas / Sekolah
                            </label>
                            <input
                              className="w-full border border-border rounded-lg px-4 py-2.5 text-sm text-slate-800 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                              type="text"
                              value={edu.school}
                              onChange={(e) =>
                                handleUpdateEducation(edu.id, "school", e.target.value)
                              }
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                                Masuk
                              </label>
                              <input
                                className="w-full border border-border rounded-lg px-4 py-2.5 text-sm text-slate-800 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                                type="text"
                                value={edu.start}
                                onChange={(e) =>
                                  handleUpdateEducation(edu.id, "start", e.target.value)
                                }
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                                Lulus
                              </label>
                              <input
                                className="w-full border border-border rounded-lg px-4 py-2.5 text-sm text-slate-800 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                                type="text"
                                value={edu.end}
                                onChange={(e) =>
                                  handleUpdateEducation(edu.id, "end", e.target.value)
                                }
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Skills Widget */}
                  <div className="bg-surface-container-lowest p-6 rounded-xl border border-border shadow-sm">
                    <h3 className="text-base font-semibold text-slate-800 flex items-center gap-2 mb-6">
                      <Brain className="w-5 h-5 text-blue-600" />
                      Skill
                    </h3>
                    <div>
                      <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                        Keahlian Baru (Tekan Enter)
                      </label>
                      <input
                        className="w-full border border-border rounded-lg px-4 py-2.5 text-sm text-slate-800 placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all"
                        placeholder="Figma, UI Design, Prototyping..."
                        type="text"
                        value={skillInput}
                        onChange={(e) => setSkillInput(e.target.value)}
                        onKeyDown={handleAddSkill}
                      />
                      <div className="mt-4 flex flex-wrap gap-2">
                        {skills.map((skill) => (
                          <div
                            key={skill.name}
                            className="px-3 py-1.5 bg-neutral-bg border border-border rounded-full text-xs font-semibold text-slate-800 flex flex-col gap-1.5 hover:bg-surface-container transition-colors shadow-sm"
                          >
                            <div className="flex items-center justify-between gap-2 font-medium">
                              <span>{skill.name}</span>
                              <X
                                className="w-4 h-4 text-text-muted cursor-pointer hover:text-danger transition-colors font-bold"
                                onClick={() => handleDeleteSkill(skill.name)}
                              />
                            </div>
                            {/* Skill level slider */}
                            <div className="flex gap-1 mt-0.5">
                              {[1, 2, 3, 4, 5].map((lvl) => (
                                <div
                                  key={lvl}
                                  onClick={() => handleSkillLevelChange(skill.name, lvl)}
                                  className={`w-2 h-2 rounded-full cursor-pointer transition-all ${
                                    lvl <= skill.level ? "bg-blue-600" : "bg-slate-200"
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* RIGHT PANE: Live Preview */}
          <section className="hidden md:flex md:w-1/2 lg:w-7/12 h-full bg-slate-50 p-10 items-start justify-center overflow-y-auto split-scroll">
            {/* A4 Canvas Container */}
            <motion.div
              layout
              className="w-full max-w-[850px] bg-white min-h-[1100px] shadow-[0_4px_24px_-8px_rgba(0,0,0,0.1)] border border-border rounded-md p-14 transition-all duration-300 transform scale-100 origin-top flex flex-col"
            >
              {/* CV Header */}
              <header className="border-b-[3px] border-slate-800 pb-8 mb-10 flex justify-between items-end">
                <div>
                  <h1 className="font-bold text-[44px] text-slate-800 leading-none mb-3 tracking-tighter">
                    {name || "Alexender Smith"}
                  </h1>
                  <h2 className="text-[20px] text-blue-600 font-medium tracking-wide">
                    {title || "Senior UX Designer"}
                  </h2>
                </div>
                <div className="text-right text-[13px] text-slate-600 space-y-1.5 font-medium">
                  {email && (
                    <p className="flex items-center justify-end gap-2.5">
                      <Mail className="w-4 h-4 text-slate-400" /> {email}
                    </p>
                  )}
                  {phone && (
                    <p className="flex items-center justify-end gap-2.5">
                      <Phone className="w-4 h-4 text-slate-400" /> {phone}
                    </p>
                  )}
                  {location && (
                    <p className="flex items-center justify-end gap-2.5">
                      <MapPin className="w-4 h-4 text-slate-400" /> {location}
                    </p>
                  )}
                </div>
              </header>

              <div className="grid grid-cols-12 gap-12 flex-grow">
                {/* Left Column (Main Content) */}
                <div className="col-span-8 space-y-10">
                  {/* Profile */}
                  {about && (
                    <section>
                      <h3 className="text-slate-800 uppercase tracking-[0.1em] text-[13px] font-bold mb-4 flex items-center gap-2">
                        <User className="w-5 h-5 text-slate-800" /> PROFIL
                      </h3>
                      <p className="text-sm text-slate-700 leading-[1.8] whitespace-pre-line">
                        {about}
                      </p>
                    </section>
                  )}

                  {/* Experience */}
                  {experiences.length > 0 && (
                    <section>
                      <h3 className="text-slate-800 uppercase tracking-[0.1em] text-[13px] font-bold mb-6 flex items-center gap-2">
                        <Briefcase className="w-5 h-5 text-slate-800" /> PENGALAMAN PROFESIONAL
                      </h3>
                      <div className="space-y-8">
                        {experiences.map((exp, index) => (
                          <div
                            key={exp.id}
                            className="relative pl-6 border-l-[3px] border-slate-200"
                          >
                            <div
                              className={`absolute w-3.5 h-3.5 rounded-full -left-[8.5px] top-1.5 transition-colors border-4 border-white ${
                                index === 0 ? "bg-blue-600" : "bg-slate-300"
                              }`}
                            />
                            <div className="flex justify-between items-baseline mb-1">
                              <h4 className="font-bold text-slate-800 text-[16px]">{exp.position}</h4>
                              <span className="text-[12px] text-slate-500 font-medium">
                                {formatDate(exp.start)} - {formatDate(exp.end)}
                              </span>
                            </div>
                            <h5 className="text-[14px] font-semibold text-blue-600 mb-3">{exp.company}</h5>
                            <p className="text-[14px] text-slate-700 leading-[1.7] whitespace-pre-line">
                              {exp.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}
                </div>

                {/* Right Column (Sidebar Content) */}
                <div className="col-span-4 space-y-10 pl-6 border-l border-slate-100">
                  {/* Education */}
                  {educations.length > 0 && (
                    <section>
                      <h3 className="text-slate-800 uppercase tracking-[0.1em] text-[13px] font-bold mb-4 flex items-center gap-2">
                        <GraduationCap className="w-5 h-5 text-slate-800" /> PENDIDIKAN
                      </h3>
                      <div className="space-y-5">
                        {educations.map((edu) => (
                          <div key={edu.id}>
                            <h4 className="font-bold text-slate-800 text-[14px] leading-snug mb-1">{edu.degree}</h4>
                            <p className="text-[13px] text-blue-600 mb-1">{edu.school}</p>
                            <span className="text-[12px] text-slate-500">
                              {edu.start} - {edu.end}
                            </span>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {/* Skills */}
                  {skills.length > 0 && (
                    <section>
                      <h3 className="text-slate-800 uppercase tracking-[0.1em] text-[13px] font-bold mb-4 flex items-center gap-2">
                        <Brain className="w-5 h-5 text-slate-800" /> KEAHLIAN
                      </h3>
                      <div className="flex flex-col gap-3.5 text-[13px] text-slate-700 font-medium">
                        {skills.map((skill) => (
                          <div key={skill.name} className="flex justify-between items-center">
                            <span>{skill.name}</span>
                            <div className="flex gap-1 shrink-0">
                              {[1, 2, 3, 4, 5].map((dot) => (
                                <div
                                  key={dot}
                                  className={`w-2.5 h-2.5 rounded-full ${
                                    dot <= skill.level ? "bg-blue-600" : "bg-slate-200"
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {/* Languages */}
                  {languages.length > 0 && (
                    <section>
                      <h3 className="text-slate-800 uppercase tracking-[0.1em] text-[13px] font-bold mb-4 flex items-center gap-2">
                        <Languages className="w-5 h-5 text-slate-800" /> BAHASA
                      </h3>
                      <div className="space-y-3.5 text-[13px]">
                        {languages.map((lang) => (
                          <div key={lang.name}>
                            <p className="font-semibold text-slate-800">{lang.name}</p>
                            <p className="text-[12px] text-slate-500 mt-0.5">{lang.level}</p>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}
                </div>
              </div>
            </motion.div>
          </section>
        </div>
      </div>
    </div>
  );
}
