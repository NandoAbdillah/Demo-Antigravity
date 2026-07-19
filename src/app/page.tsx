"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Sidebar from "@/components/sidebar";
import {
  Search,
  Bell,
  Mail,
  Send,
  TrendingUp,
  Calendar,
  Building2,
  Cloud,
  CheckCircle2,
  Check,
  Eye,
  Lightbulb,
  Menu,
  X,
  Briefcase,
  Award,
  Users,
  User,
  Settings,
  HelpCircle,
  Bookmark,
  Home,
  FileText,
  BarChart2,
} from "lucide-react";

interface Job {
  id: number;
  title: string;
  company: string;
  logo: any; // Lucide icon component
  matchScore: number;
  location: string;
  salary: string;
}

export default function Dashboard() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleQuickApply = (jobTitle: string, company: string) => {
    localStorage.setItem("appliedJobTitle", jobTitle);
    localStorage.setItem("appliedCompany", company);
    router.push("/jobs/success");
  };

  // Sample Job Data with Lucide Icons
  const jobs: Job[] = [
    {
      id: 1,
      title: "Senior UX Designer",
      company: "TechCorp Indonesia",
      logo: Building2,
      matchScore: 92,
      location: "Jakarta Selatan",
      salary: "IDR 15M - 25M",
    },
    {
      id: 2,
      title: "Product Designer",
      company: "CloudNet",
      logo: Cloud,
      matchScore: 85,
      location: "Remote",
      salary: "IDR 12M - 20M",
    },
    {
      id: 3,
      title: "Interaction Designer",
      company: "Gojek",
      logo: Briefcase,
      matchScore: 78,
      location: "Jakarta Selatan",
      salary: "IDR 18M - 28M",
    },
    {
      id: 4,
      title: "UI Designer",
      company: "Tokopedia",
      logo: Briefcase,
      matchScore: 88,
      location: "Jakarta Barat",
      salary: "IDR 10M - 17M",
    },
  ];

  const filteredJobs = jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex w-full min-h-screen bg-background text-on-background antialiased font-sans">
      {/* Sidebar Component */}
      <Sidebar />

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* TopNavBar for Mobile */}
        <header className="md:hidden flex h-16 w-full sticky top-0 z-40 bg-surface border-b border-border justify-between items-center px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-1 rounded-md text-text-muted focus:outline-none"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="font-semibold text-lg text-primary">CareerFlow</div>
          </div>
          <div className="flex items-center gap-4 text-text-muted">
            <Bell className="w-5 h-5 cursor-pointer hover:text-primary transition-colors" />
            <Mail className="w-5 h-5 cursor-pointer hover:text-primary transition-colors" />
            <img
              alt="User Profile Avatar"
              className="w-8 h-8 rounded-full object-cover border border-border"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAN8LZVkr5JTaXlxofRwnjS9AM5cvcR5pkk2EyLDjypPfyegS59Aw5zeVAY0pm5l-uwQFDoK4Drx8PR14ECi4Hbryur0EaOoC9Y04W9ie80tbcBnr6RH5Uu98t9bLqtSV21SKzNcL83yR9535fiOAS-QHEdoti8Eu4KlUM76QUZDU4VhCjAMrgBEpmc7n1vxbi6uUrxpNKtx_VFaUqVQ1DniT42gx2ehqF34jxNAb8G8zahKNXSesnWqQ"
            />
          </div>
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
                  <a className="flex items-center gap-3 px-4 py-3 bg-secondary text-white font-medium rounded-lg" href="/">
                    <Home className="w-5 h-5" />
                    <span>Home</span>
                  </a>
                  <a className="flex items-center gap-3 px-4 py-3 text-text-body hover:bg-surface-container rounded-lg" href="#">
                    <Briefcase className="w-5 h-5" />
                    <span>Jobs</span>
                  </a>
                  <a className="flex items-center gap-3 px-4 py-3 text-text-body hover:bg-surface-container rounded-lg" href="/cv">
                    <FileText className="w-5 h-5" />
                    <span>My CV</span>
                  </a>
                  <a className="flex items-center gap-3 px-4 py-3 text-text-body hover:bg-surface-container rounded-lg" href="#">
                    <BarChart2 className="w-5 h-5" />
                    <span>Job Tracker</span>
                  </a>
                  <a className="flex items-center gap-3 px-4 py-3 text-text-body hover:bg-surface-container rounded-lg" href="#">
                    <Award className="w-5 h-5" />
                    <span>Certifications</span>
                  </a>
                </nav>
              </motion.div>
              <div className="flex-grow" onClick={() => setIsMobileMenuOpen(false)} />
            </div>
          )}
        </AnimatePresence>

        {/* Main Canvas Area */}
        <main className="flex-grow overflow-y-auto p-8 max-w-[1280px] mx-auto w-full">
          {/* Desktop Search & Header Bar */}
          <div className="hidden md:flex justify-between items-center mb-10 bg-surface p-4 rounded-2xl soft-shadow border border-border">
            <div className="relative w-[480px] focus-within:ring-2 focus-within:ring-secondary/50 rounded-lg transition-all">
              <Search className="w-5 h-5 absolute left-4 top-3.5 text-text-muted" />
              <input
                suppressHydrationWarning
                className="w-full pl-12 pr-4 py-3 bg-surface-container-low border border-border rounded-lg text-[15px] text-primary focus:outline-none focus:bg-surface transition-colors"
                placeholder="Search jobs, companies, skills..."
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-5 text-text-muted">
              <button className="relative hover:text-primary transition-colors p-2 rounded-full hover:bg-surface-container cursor-pointer">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-danger rounded-full border-2 border-surface"></span>
              </button>
              <button className="hover:text-primary transition-colors p-2 rounded-full hover:bg-surface-container cursor-pointer">
                <Mail className="w-5 h-5" />
              </button>
              <div className="h-8 w-px bg-border mx-2" />
              <img
                alt="User Profile Avatar"
                className="w-10 h-10 rounded-full object-cover cursor-pointer hover:ring-2 hover:ring-secondary transition-all shadow-sm"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAN8LZVkr5JTaXlxofRwnjS9AM5cvcR5pkk2EyLDjypPfyegS59Aw5zeVAY0pm5l-uwQFDoK4Drx8PR14ECi4Hbryur0EaOoC9Y04W9ie80tbcBnr6RH5Uu98t9bLqtSV21SKzNcL83yR9535fiOAS-QHEdoti8Eu4KlUM76QUZDU4VhCjAMrgBEpmc7n1vxbi6uUrxpNKtx_VFaUqVQ1DniT42gx2ehqF34jxNAb8G8zahKNXSesnWqQ"
              />
            </div>
          </div>

          {/* Welcome Section */}
          <motion.section
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10 pl-2"
          >
            <h2 className="text-4xl font-bold text-primary mb-3 tracking-tight">
              Halo, Budi! Siap menemukan karir impianmu hari ini?
            </h2>
            <p className="text-lg text-text-muted">
              Profil Anda telah dilihat oleh <span className="font-semibold text-primary text-slate-800">12 perusahaan</span> minggu ini.
            </p>
          </motion.section>

          {/* Bento Grid Layout */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 mb-10">
            {/* Main Column (Stats & Jobs) */}
            <div className="xl:col-span-8 flex flex-col gap-8">
              {/* Quick Stats Row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Active Apps Stat */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="bg-surface p-6 rounded-2xl soft-shadow border border-border hover-lift flex flex-col justify-between h-36"
                >
                  <div className="flex justify-between items-start">
                    <p className="text-xs font-semibold text-text-muted uppercase tracking-widest">
                      Active Applications
                    </p>
                    <div className="bg-secondary/10 p-2 rounded-lg text-secondary">
                      <Send className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-4xl font-bold text-primary mt-2">8</h3>
                </motion.div>

                {/* Match Score Stat */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-primary p-6 rounded-2xl soft-shadow hover-lift flex flex-col justify-between h-36 relative overflow-hidden text-white"
                >
                  <div className="absolute right-0 bottom-0 opacity-10">
                    <TrendingUp className="w-32 h-32 text-white" />
                  </div>
                  <div className="flex justify-between items-start relative z-10">
                    <p className="text-xs font-semibold text-white/80 uppercase tracking-widest">
                      CV Match Score
                    </p>
                    <div className="bg-success/20 p-2 rounded-lg text-success">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="flex items-end gap-3 relative z-10 mt-2">
                    <h3 className="text-4xl font-bold text-white">94%</h3>
                    <p className="text-sm font-medium text-success bg-success/20 px-2 py-1 rounded-md mb-1">
                      +2% this week
                    </p>
                  </div>
                </motion.div>

                {/* Upcoming Interviews Stat */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="bg-surface p-6 rounded-2xl soft-shadow border border-border hover-lift flex flex-col justify-between h-36"
                >
                  <div className="flex justify-between items-start">
                    <p className="text-xs font-semibold text-text-muted uppercase tracking-widest">
                      Upcoming Interviews
                    </p>
                    <div className="bg-warning/10 p-2 rounded-lg text-warning">
                      <Calendar className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-4xl font-bold text-primary mt-2">2</h3>
                </motion.div>
              </div>

              {/* Recommended Jobs Section */}
              <section>
                <div className="flex justify-between items-end mb-6 pl-2">
                  <h3 className="text-2xl font-bold text-primary tracking-tight">
                    Rekomendasi Lowongan Teratas
                  </h3>
                  <Link href="/jobs" className="text-[15px] font-medium text-secondary hover:text-secondary/80 hover:underline transition-colors cursor-pointer">
                    Lihat Semua
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredJobs.length > 0 ? (
                    filteredJobs.map((job, idx) => {
                      const JobIcon = job.logo;
                      return (
                        <motion.div
                          key={job.id}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.1 * idx }}
                          className="bg-surface p-6 rounded-2xl soft-shadow border border-border hover-lift flex flex-col relative group"
                        >
                          <div
                            className={`absolute top-6 right-6 px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 ${
                              job.matchScore >= 85
                                ? "bg-success/10 text-success"
                                : "bg-secondary/10 text-secondary"
                            }`}
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            {job.matchScore}% Match
                          </div>
                          <div className="flex gap-4 items-center mb-5">
                            <div className="w-14 h-14 rounded-xl bg-surface-container flex items-center justify-center border border-border/50 shadow-sm shrink-0">
                              <JobIcon className="w-7 h-7 text-text-muted" />
                            </div>
                            <div>
                              <h4 className="text-[18px] font-bold text-primary leading-tight mb-1 hover:text-secondary transition-colors cursor-pointer">
                                <Link href={`/jobs/detail?title=${encodeURIComponent(job.title)}&company=${encodeURIComponent(job.company)}&location=${encodeURIComponent(job.location)}&salary=${encodeURIComponent(job.salary)}`}>
                                  {job.title}
                                </Link>
                              </h4>
                              <p className="text-sm text-text-muted">{job.company}</p>
                            </div>
                          </div>
                          <div className="flex flex-col gap-2 mb-6 text-sm text-text-body">
                            <span className="flex items-center gap-2">
                              <Search className="w-4 h-4 text-text-muted" /> {job.location}
                            </span>
                            <span className="flex items-center gap-2">
                              <TrendingUp className="w-4 h-4 text-text-muted" /> {job.salary}
                            </span>
                          </div>
                          <div className="mt-auto flex gap-3">
                            <button
                              onClick={() => handleQuickApply(job.title, job.company)}
                              className="flex-1 bg-secondary text-white py-2.5 rounded-xl text-[15px] font-semibold hover:bg-secondary/90 transition-colors shadow-sm cursor-pointer active:scale-95"
                            >
                              Lamar Cepat
                            </button>
                            <button className="w-12 h-11 border border-border rounded-xl text-text-muted hover:bg-surface-container hover:text-primary transition-colors flex items-center justify-center cursor-pointer active:scale-95">
                              <Bookmark className="w-5 h-5" />
                            </button>
                          </div>
                        </motion.div>
                      );
                    })
                  ) : (
                    <div className="col-span-2 py-12 text-center text-text-muted bg-surface rounded-2xl border border-border">
                      <Search className="w-10 h-10 mx-auto mb-2 text-text-muted/60" />
                      <p className="text-sm">Tidak ada lowongan yang sesuai kata kunci</p>
                    </div>
                  )}
                </div>
              </section>
            </div>

            {/* Side Column (Activity Widget) */}
            <div className="xl:col-span-4 flex flex-col gap-8">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-surface p-8 rounded-2xl soft-shadow border border-border flex flex-col h-full"
              >
                <h3 className="text-xl font-bold text-primary mb-6 border-b border-border/60 pb-4">
                  Aktivitas Terbaru
                </h3>
                <div className="flex-1 flex flex-col gap-8 relative before:absolute before:inset-y-0 before:left-[17px] before:w-px before:bg-border/80">
                  {/* Timeline Item 1 */}
                  <div className="flex gap-5 relative z-10">
                    <div className="w-9 h-9 rounded-full bg-success/10 flex items-center justify-center shrink-0 border-[3px] border-surface ring-1 ring-border/50 shadow-sm text-success">
                      <Check className="w-4 h-4 font-bold" />
                    </div>
                    <div className="pt-1">
                      <p className="text-[15px] text-primary font-semibold">Lamaran Diterima</p>
                      <p className="text-sm text-text-body mt-0.5">Gojek - Product Manager</p>
                      <p className="text-xs text-text-muted mt-1.5 font-medium">Hari ini, 09:30 AM</p>
                    </div>
                  </div>

                  {/* Timeline Item 2 */}
                  <div className="flex gap-5 relative z-10">
                    <div className="w-9 h-9 rounded-full bg-secondary/10 flex items-center justify-center shrink-0 border-[3px] border-surface ring-1 ring-border/50 shadow-sm text-secondary">
                      <Eye className="w-4 h-4" />
                    </div>
                    <div className="pt-1">
                      <p className="text-[15px] text-primary font-semibold">CV Dilihat</p>
                      <p className="text-sm text-text-body mt-0.5">Traveloka - HR Team</p>
                      <p className="text-xs text-text-muted mt-1.5 font-medium">Kemarin, 14:15 PM</p>
                    </div>
                  </div>

                  {/* Timeline Item 3 */}
                  <div className="flex gap-5 relative z-10">
                    <div className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center shrink-0 border-[3px] border-surface ring-1 ring-border/50 shadow-sm text-text-muted">
                      <Send className="w-4 h-4" />
                    </div>
                    <div className="pt-1">
                      <p className="text-[15px] text-primary font-semibold">Lamaran Terkirim</p>
                      <p className="text-sm text-text-body mt-0.5">Tokopedia - UI Designer</p>
                      <p className="text-xs text-text-muted mt-1.5 font-medium">2 Hari yang lalu</p>
                    </div>
                  </div>
                </div>
                <button className="w-full mt-8 py-3 border border-border text-text-body font-medium rounded-xl hover:bg-surface-container hover:text-primary transition-colors text-[15px] cursor-pointer active:scale-95">
                  Lihat Semua Aktivitas
                </button>
              </motion.div>
            </div>
          </div>

          {/* Career Tips Widget (Spanning bottom) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-primary text-white rounded-2xl p-8 relative overflow-hidden soft-shadow"
          >
            {/* Background decoration */}
            <div className="absolute right-0 top-0 w-[400px] h-full bg-secondary opacity-[0.15] transform skew-x-[-20deg] translate-x-20" />
            <div className="absolute right-0 top-0 w-[200px] h-full bg-secondary opacity-[0.2] transform skew-x-[-20deg] translate-x-40" />
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center shrink-0 backdrop-blur-sm border border-white/10">
                  <Lightbulb className="w-8 h-8 text-secondary-fixed-dim" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2 tracking-tight">Tips Karir Hari Ini</h3>
                  <p className="text-[15px] text-white/80 max-w-3xl leading-relaxed">
                    Perbarui profil Anda dengan sertifikasi terbaru untuk meningkatkan Match Score Anda pada posisi manajerial hingga <span className="text-white font-semibold">15%</span>.
                  </p>
                </div>
              </div>
              <button className="bg-white text-primary px-8 py-3.5 rounded-xl font-bold text-[15px] hover:bg-surface-container-low transition-colors shrink-0 shadow-sm cursor-pointer active:scale-95">
                Perbarui Profil
              </button>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}
