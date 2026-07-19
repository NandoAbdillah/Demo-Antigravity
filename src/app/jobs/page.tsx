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
  User,
  SlidersHorizontal,
  Bookmark,
  CheckCircle2,
  DollarSign,
  Clock,
  Award,
  ChevronDown,
  Building2,
  Menu,
  X,
  Sparkles,
  TrendingUp,
  Home,
  FileText,
  Briefcase,
} from "lucide-react";

// Types
interface JobOpportunity {
  id: number;
  title: string;
  company: string;
  location: string;
  logoUrl: string;
  type: string; // Full-time, Remote, Contract, Freelance
  level: string; // Senior, Lead, Mid, Entry
  salary: string;
  matchScore?: number;
  strongFit?: boolean;
  postedTime: string;
  description: string;
}

export default function JobsExplorer() {
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [bookmarks, setBookmarks] = useState<number[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>(["Full-time", "Remote"]);
  const [selectedLevels, setSelectedLevels] = useState<string[]>(["Senior", "Lead"]);
  const [sortBy, setSortBy] = useState("Relevance Match");

  // Sample job list
  const initialJobs: JobOpportunity[] = [
    {
      id: 1,
      title: "Lead Product Designer",
      company: "Gojek",
      location: "Jakarta (Hybrid)",
      logoUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBLdS0hQjyY8jRI9Rrh4pA_wNE0iVZEiOMl0isG8Fk7Cei4VL4CK1uyG5cmOXxTifSB-rxbrkgeu8ywG51QpT3rlid61TvtChuRzu3SV3zgWjh64VV5UPXkIeNQeFoKchNpmgEFqDp3ttiQonpFe_kFNYr4wvpPxWXThOA_j964ty8xELLk1cm6a9k3vS-KueDu_04geeubnBKYMYme_-I9c_dTwviwEpssH7YkWpOj6-arHFGBxxnlwg",
      type: "Full-time",
      level: "Lead",
      salary: "IDR 30M-45M",
      matchScore: 92,
      postedTime: "2 days ago",
      description: "Lead the design guild for merchant products, defining visual standards and mentoring designers.",
    },
    {
      id: 2,
      title: "Senior UX Researcher",
      company: "Spotify",
      location: "Remote (APAC)",
      logoUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAy-tOTwkEMR2aqay3q1FdvfayJg7hSmgxcidI6N8Lic1hE6f9QusFtHnAfN-_TtTKZF6-SPh9QxNXqTrCEYclXXfFW2h9ARZaJ5_-Wb4M0Fzy27arzIRsPA1xYy7jKRxJI07Zt3Cr348YqmWewGxcUrA2sV03ctuYALfi8fa16wuVxcwpIgjKx1Z656jKDPrj2TqcmRal43Sxb_M8JFByYClUfHT72T6yF3cY-FzDeR8KmHuavIkA4SQ",
      type: "Remote",
      level: "Senior",
      salary: "$120k - $140k",
      matchScore: 88,
      postedTime: "5 hours ago",
      description: "Conduct generative and evaluative studies to support the localization of personalization models.",
    },
    {
      id: 3,
      title: "UI Engineering Lead",
      company: "Stripe",
      location: "Singapore (On-site)",
      logoUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuB48BTdmoL9ASACW70qac_bbqbC2XCFXh2nlt1t0hPWEIPjtOAxWwgk76-uLPfYKKUJKYbXdEWptXpAQ2f33zu2wB03sCh9NeFoaVqV57mmA_9ZYio88eUCjCW62_0snCi7SUZznqNtyCswdJNI5JIDAXQI1Pw69OnG289QSFBLtOpL1XGlWMqjNTmfUyj30fZTLsSYjIqfe6oRuhQWaIMxSIqAE0vhuA03FBp7X86qY4AhJRDWE6s-iQ",
      type: "Full-time",
      level: "Lead",
      salary: "S$180k+",
      strongFit: true,
      postedTime: "3 days ago",
      description: "Manage a team of UI engineers building next-gen dashboard components and frontend tooling.",
    },
    {
      id: 4,
      title: "Senior Frontend Developer (React)",
      company: "Traveloka",
      location: "Jakarta (Remote Option)",
      logoUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAsNsndzcTPiPEHZbNEJQEIxp6u6GPrERrhtRC6SWBjysmAtE_GXdPuCklG0qhVEUUEaG6RkdpOZ8fk6jUV_Stcz71L9qE8kog0uCkYlRtoqlXOQUcoZBIx2Uktmvuh7SvrmRHblaOhISRl7DjbCGz0EM7UuW9j66VRbMz205eOvEYKEzA30q0u09ZgAiS6a640UShZSmvknyBn7V9rQdOWvLrFUTzBcYE4dnTO1Qpgc9zfLJ47W6qipw",
      type: "Remote",
      level: "Senior",
      salary: "IDR 25M - 35M",
      matchScore: 92,
      postedTime: "2 days ago",
      description: "Lead the architecture and development of our core booking flows using high-performance React patterns.",
    },
    {
      id: 5,
      title: "Staff Product Designer",
      company: "Atlassian",
      location: "Sydney (Remote Hybrid)",
      logoUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAszZroU_N1_bQ6jbGgF2TV2ax1A8jOybiWt5Tkp3TkEfVi3PvtheAWjjIoE0f-pEIurYTI96o4ohnIkqYZZ-uDPKrddCn6Y463fjBio-qbcINE2yI1Zc-DzxLLe_Poa5wkkYeenhfn5jZxp8qBhfSAX7trN8f1Nd08J9fdBq6CXHEBXt9DWgUkVBzekhxS9_arYEFOIuByhyhMVZC39E_ds09QeOC-OY_j54QP_OPVsOf0Kkuhs4p4wQ",
      type: "Full-time",
      level: "Lead",
      salary: "A$ 160k - 190k",
      matchScore: 89,
      postedTime: "5 hours ago",
      description: "Shape the collaboration tools of tomorrow. Distill JIRA interfaces into streamlined canvases.",
    },
    {
      id: 6,
      title: "Senior Full Stack Engineer",
      company: "Canva",
      location: "Remote (Global)",
      logoUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBjG-Ax4LgeCVd4ZoO5DBQ7C7wCVGv1acXpllVzW46ggfpwt3jYyWpyYDzlex6E3tBQ-w0S91D5eB_R-j2o1LrmIpNQvaRm_rpIErwfmsRMlY_SeCtfgceGNahRyLrN78pZTWu4TpLC_uP7Bx8ggGbKW7BZ61odlW65xGyY-Q_WH_bmaNmD337XRZcIolYVPffytGCf1PDoqGp3rucWDO2lXXsqkos8r034XTnTQEr-M2oVxfwTUZYUxg",
      type: "Remote",
      level: "Senior",
      salary: "Competitive",
      matchScore: 78,
      postedTime: "1 day ago",
      description: "Scale high-performance rendering components using Node.js, React, TypeScript, and AWS.",
    },
  ];

  // Bookmark Toggle
  const handleToggleBookmark = (id: number) => {
    setBookmarks((prev) =>
      prev.includes(id) ? prev.filter((bId) => bId !== id) : [...prev, id]
    );
  };

  // Filter handlers
  const handleToggleType = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const handleToggleLevel = (level: string) => {
    setSelectedLevels((prev) =>
      prev.includes(level) ? prev.filter((l) => l !== level) : [...prev, level]
    );
  };

  const handleClearFilters = () => {
    setSelectedTypes([]);
    setSelectedLevels([]);
  };

  const handleQuickApply = (jobTitle: string, company: string) => {
    // Save state dynamically for Application Success page
    localStorage.setItem("appliedJobTitle", jobTitle);
    localStorage.setItem("appliedCompany", company);
    router.push("/jobs/success");
  };

  // Filter logic
  const filteredJobs = initialJobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesType =
      selectedTypes.length === 0 || selectedTypes.includes(job.type);

    const matchesLevel =
      selectedLevels.length === 0 || selectedLevels.includes(job.level);

    return matchesSearch && matchesType && matchesLevel;
  });

  return (
    <div className="flex w-full min-h-screen bg-background text-on-background antialiased font-sans">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Container wrapper */}
      <div className="flex-grow flex flex-col min-w-0 h-screen overflow-hidden">
        {/* TopNavBar */}
        <header className="fixed top-0 right-0 w-full md:w-[calc(100%-260px)] h-16 bg-surface border-b border-border shadow-sm flex justify-between items-center px-6 z-40">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-1 rounded-md text-text-muted focus:outline-none"
            >
              <Menu className="w-6 h-6" />
            </button>
            {/* Search bar inside header */}
            <div className="relative w-64 sm:w-80 md:w-96 focus-within:ring-2 focus-within:ring-secondary/50 rounded-full transition-all">
              <Search className="w-4.5 h-4.5 absolute left-3 top-1/2 -translate-y-1/2 text-outline-variant" />
              <input
                suppressHydrationWarning
                className="w-full pl-10 pr-4 py-1.5 bg-surface-container-low border border-border rounded-full text-sm text-on-surface focus:outline-none focus:border-secondary focus:ring-0 transition-all"
                placeholder="Search for jobs, skills..."
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-center gap-4 text-text-muted">
            <button className="relative p-2 rounded-full hover:bg-surface-container-low transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-danger rounded-full"></span>
            </button>
            <button className="p-2 rounded-full hover:bg-surface-container-low transition-colors">
              <Mail className="w-5 h-5" />
            </button>
            <div className="h-8 w-px bg-border mx-1" />
            <div className="w-8 h-8 rounded-full overflow-hidden border border-border shadow-sm flex items-center justify-center bg-surface-container-high">
              <User className="w-5 h-5 text-text-muted" />
            </div>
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
                  <a className="flex items-center gap-3 px-4 py-3 text-text-body hover:bg-surface-container rounded-lg" href="/">
                    <Home className="w-5 h-5" />
                    <span>Home</span>
                  </a>
                  <a className="flex items-center gap-3 px-4 py-3 bg-secondary text-white font-medium rounded-lg" href="/jobs">
                    <Briefcase className="w-5 h-5" />
                    <span>Jobs</span>
                  </a>
                  <a className="flex items-center gap-3 px-4 py-3 text-text-body hover:bg-surface-container rounded-lg" href="/cv">
                    <FileText className="w-5 h-5" />
                    <span>My CV</span>
                  </a>
                </nav>
              </motion.div>
              <div className="flex-grow" onClick={() => setIsMobileMenuOpen(false)} />
            </div>
          )}
        </AnimatePresence>

        {/* Main scrollable body */}
        <main className="flex-grow overflow-y-auto mt-16 p-6 md:p-8 max-w-[1280px] mx-auto w-full md:pl-[20px]">
          {/* Header opportunities section */}
          <div className="mb-8 flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
            <div>
              <h2 className="text-3xl font-bold text-primary mb-2 tracking-tight">Explore Opportunities</h2>
              <p className="text-sm text-text-body">Discover roles tailored to your experience and skills.</p>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg bg-surface hover:bg-surface-container-low transition-all text-xs font-semibold text-on-surface shadow-sm cursor-pointer w-fit">
              <SlidersHorizontal className="w-4 h-4" />
              Saved Searches
            </button>
          </div>

          {/* Featured Roles Section */}
          <section className="mb-12">
            <h3 className="text-lg font-bold text-primary mb-5 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-secondary" />
              Featured Roles
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {initialJobs.slice(0, 3).map((job) => (
                <div
                  key={job.id}
                  className="bg-surface-container-lowest rounded-xl border border-border shadow-sm p-6 hover:shadow-md transition-shadow relative overflow-hidden group flex flex-col"
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-secondary/5 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 bg-white rounded-lg p-1.5 border border-border flex items-center justify-center shadow-sm shrink-0">
                      <img className="w-full h-full object-contain" src={job.logoUrl} alt={`${job.company} logo`} />
                    </div>
                    <button
                      onClick={() => handleToggleBookmark(job.id)}
                      className={`transition-colors p-1 cursor-pointer ${
                        bookmarks.includes(job.id) ? "text-secondary" : "text-outline hover:text-secondary"
                      }`}
                    >
                      <Bookmark className="w-5 h-5 font-fill" style={{ fill: bookmarks.includes(job.id) ? "currentColor" : "none" }} />
                    </button>
                  </div>
                  <h4 className="text-base font-bold text-on-surface mb-1">{job.title}</h4>
                  <p className="text-xs text-text-body mb-4">{job.company} • {job.location}</p>
                  <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                    <span className="px-2.5 py-1 bg-surface-container-low rounded text-[11px] font-semibold text-on-surface-variant">
                      {job.type}
                    </span>
                    <span className="px-2.5 py-1 bg-surface-container-low rounded text-[11px] font-semibold text-on-surface-variant">
                      {job.level}
                    </span>
                    <span className="px-2.5 py-1 bg-surface-container-low rounded text-[11px] font-semibold text-on-surface-variant">
                      {job.salary}
                    </span>
                  </div>
                  <div className="flex justify-between items-center border-t border-border pt-4 shrink-0">
                    {job.matchScore ? (
                      <span className="flex items-center gap-1 text-[11px] font-bold text-success bg-success/10 px-2 py-1 rounded">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {job.matchScore}% Match
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-[11px] font-bold text-secondary bg-secondary/10 px-2 py-1 rounded">
                        <TrendingUp className="w-3.5 h-3.5" />
                        Strong Fit
                      </span>
                    )}
                    <button
                      onClick={() => handleQuickApply(job.title, job.company)}
                      className="bg-secondary text-white px-4 py-2 rounded-lg text-xs font-semibold hover:bg-secondary/90 transition-colors shadow-sm cursor-pointer active:scale-95"
                    >
                      Quick Apply
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Main Feed Section with Filters Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Filters Sidebar */}
            <aside className="lg:col-span-3 bg-surface-container-lowest rounded-xl border border-border p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-base font-bold text-primary">Filters</h3>
                <button
                  onClick={handleClearFilters}
                  className="text-xs font-semibold text-secondary hover:underline cursor-pointer"
                >
                  Clear all
                </button>
              </div>

              {/* Filter Category 1: Job Type */}
              <div className="mb-6">
                <h4 className="text-[11px] font-bold text-on-surface mb-3 uppercase tracking-wider">
                  Job Type
                </h4>
                <div className="space-y-3">
                  {["Full-time", "Remote", "Contract", "Freelance"].map((type) => (
                    <label key={type} className="flex items-center gap-3 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={selectedTypes.includes(type)}
                        onChange={() => handleToggleType(type)}
                        className="rounded border-border text-secondary focus:ring-secondary h-4 w-4"
                      />
                      <span className="text-sm text-text-body">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="h-px bg-border w-full mb-6" />

              {/* Filter Category 2: Experience Level */}
              <div className="mb-6">
                <h4 className="text-[11px] font-bold text-on-surface mb-3 uppercase tracking-wider">
                  Experience Level
                </h4>
                <div className="space-y-3">
                  {["Entry", "Mid", "Senior", "Lead"].map((lvl) => (
                    <label key={lvl} className="flex items-center gap-3 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={selectedLevels.includes(lvl)}
                        onChange={() => handleToggleLevel(lvl)}
                        className="rounded border-border text-secondary focus:ring-secondary h-4 w-4"
                      />
                      <span className="text-sm text-text-body">{lvl} Level</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="h-px bg-border w-full mb-6" />

              {/* Filter Category 3: Salary Slider placeholder */}
              <div>
                <h4 className="text-[11px] font-bold text-on-surface mb-3 uppercase tracking-wider">
                  Salary Range
                </h4>
                <div className="pt-2 px-1">
                  <div className="h-1 bg-surface-container-high rounded-full relative w-full mb-4">
                    <div className="absolute left-[20%] right-[30%] h-full bg-secondary rounded-full"></div>
                    <div className="absolute left-[20%] top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full border-2 border-secondary cursor-pointer shadow"></div>
                    <div className="absolute right-[30%] top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full border-2 border-secondary cursor-pointer shadow"></div>
                  </div>
                  <div className="flex justify-between text-[10px] font-bold text-text-muted">
                    <span>$50k</span>
                    <span>$250k+</span>
                  </div>
                </div>
              </div>
            </aside>

            {/* Jobs Feed List */}
            <div className="lg:col-span-9 flex flex-col gap-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-text-body">
                  Showing <strong className="text-on-surface">{filteredJobs.length}</strong> jobs based on your preferences
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-text-muted font-semibold">Sort by:</span>
                  <select
                    suppressHydrationWarning
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-transparent border-none text-on-surface text-xs font-semibold focus:ring-0 cursor-pointer p-0 pr-6 outline-none"
                  >
                    <option>Relevance Match</option>
                    <option>Newest First</option>
                    <option>Salary: High to Low</option>
                  </select>
                </div>
              </div>

              {/* Feed List Container */}
              <div className="flex flex-col gap-4">
                <AnimatePresence initial={false}>
                  {filteredJobs.length > 0 ? (
                    filteredJobs.map((job) => (
                      <motion.div
                        key={job.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="bg-surface-container-lowest rounded-xl border border-border shadow-sm p-5 hover:border-secondary/50 hover:shadow-md transition-all flex flex-col sm:flex-row gap-5 items-start"
                      >
                        <div className="w-14 h-14 bg-surface-container shrink-0 rounded-lg p-2 border border-border flex items-center justify-center shadow-sm">
                          <img className="w-full h-full object-contain" src={job.logoUrl} alt={`${job.company} logo`} />
                        </div>
                        <div className="flex-1 w-full">
                          <div className="flex justify-between items-start mb-1">
                            <h4 className="text-base font-bold text-primary hover:text-secondary transition-colors leading-tight">
                              <Link href={`/jobs/detail?title=${encodeURIComponent(job.title)}&company=${encodeURIComponent(job.company)}&location=${encodeURIComponent(job.location)}&salary=${encodeURIComponent(job.salary)}`}>
                                {job.title}
                              </Link>
                            </h4>
                            <button
                              onClick={() => handleToggleBookmark(job.id)}
                              className={`transition-colors p-1 cursor-pointer ${
                                bookmarks.includes(job.id) ? "text-secondary" : "text-outline hover:text-secondary"
                              }`}
                            >
                              <Bookmark className="w-4.5 h-4.5" style={{ fill: bookmarks.includes(job.id) ? "currentColor" : "none" }} />
                            </button>
                          </div>
                          <p className="text-xs text-text-body mb-3">{job.company} • {job.location}</p>
                          <p className="text-xs text-text-muted mb-4 line-clamp-2 max-w-3xl leading-relaxed">
                            {job.description}
                          </p>
                          <div className="flex flex-wrap items-center justify-between gap-4 mt-auto">
                            <div className="flex items-center gap-4 text-xs font-semibold text-text-body">
                              <span className="flex items-center gap-1 bg-surface-container-low px-2.5 py-1 rounded">
                                <DollarSign className="w-3.5 h-3.5 text-text-muted" />
                                {job.salary}
                              </span>
                              <span className="flex items-center gap-1 bg-surface-container-low px-2.5 py-1 rounded">
                                <Clock className="w-3.5 h-3.5 text-text-muted" />
                                {job.postedTime}
                              </span>
                              {job.matchScore && (
                                <span className="flex items-center gap-1 text-success bg-success/10 px-2.5 py-1 rounded font-bold">
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  {job.matchScore}% Match
                                </span>
                              )}
                            </div>
                            <div className="flex gap-2 ml-auto">
                              <Link
                                href={`/jobs/detail?title=${encodeURIComponent(job.title)}&company=${encodeURIComponent(job.company)}&location=${encodeURIComponent(job.location)}&salary=${encodeURIComponent(job.salary)}`}
                                className="bg-surface border border-border text-on-surface hover:bg-surface-container-low px-5 py-2 rounded-lg text-xs font-semibold transition-colors shadow-sm active:scale-95 flex items-center justify-center"
                              >
                                View Details
                              </Link>
                              <button
                                onClick={() => handleQuickApply(job.title, job.company)}
                                className="bg-secondary text-white px-5 py-2 rounded-lg text-xs font-semibold hover:bg-secondary/90 transition-colors shadow-sm cursor-pointer active:scale-95"
                              >
                                Quick Apply
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))
                  ) : (
                    <div className="py-12 text-center text-text-muted bg-surface rounded-xl border border-border">
                      <Search className="w-10 h-10 mx-auto mb-2 text-text-muted/60" />
                      <p className="text-sm">No job opportunity matches selected filters</p>
                    </div>
                  )}
                </AnimatePresence>
              </div>

              {/* Pagination */}
              <div className="mt-6 flex justify-center">
                <button className="px-6 py-2 border border-border bg-surface-container-lowest text-on-surface hover:bg-surface-container-low transition-colors rounded-full text-xs font-semibold flex items-center gap-2 shadow-sm cursor-pointer active:scale-95">
                  Load More Roles
                  <ChevronDown className="w-4 h-4 text-text-muted" />
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
