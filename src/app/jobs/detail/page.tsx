"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import Sidebar from "@/components/sidebar";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  MapPin,
  Clock,
  Calendar,
  Sparkles,
  CheckCircle2,
  ChevronRight,
  TrendingUp,
  Send,
  Bookmark,
  Briefcase,
  Users,
  Tag,
  Link2,
  Mail,
  User,
  Bell,
  Search,
} from "lucide-react";

function JobDetailsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  // Dynamic values from URL search parameters with fallback defaults
  const title = searchParams.get("title") || "Senior UX/UI Designer";
  const company = searchParams.get("company") || "Vertex Tech";
  const location = searchParams.get("location") || "San Francisco, CA (Hybrid)";
  const salary = searchParams.get("salary") || "$130k - $160k";

  const handleApply = () => {
    localStorage.setItem("appliedJobTitle", title);
    localStorage.setItem("appliedCompany", company);
    router.push("/jobs/success");
  };

  return (
    <div className="flex w-full min-h-screen bg-background text-on-background antialiased font-sans">
      {/* Sidebar Component */}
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
              <ArrowLeft className="w-6 h-6" />
            </button>
            {/* Search bar inside header */}
            <div className="relative w-64 hidden sm:block focus-within:ring-2 focus-within:ring-secondary/50 rounded-full transition-all">
              <Search className="w-4.5 h-4.5 absolute left-3 top-1/2 -translate-y-1/2 text-outline-variant" />
              <input
                suppressHydrationWarning
                className="w-full pl-10 pr-4 py-1.5 bg-surface-container-low border border-border rounded-full text-sm text-on-surface focus:outline-none focus:border-secondary focus:ring-0 transition-all"
                placeholder="Search roles, companies..."
                type="text"
                readOnly
              />
            </div>
          </div>

          <div className="flex items-center gap-4 text-text-muted">
            <button className="p-2 rounded-full hover:bg-surface-container-low transition-colors">
              <Bell className="w-5 h-5" />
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

        {/* Scrollable Main Area */}
        <main className="flex-grow overflow-y-auto mt-16 p-4 md:p-8 max-w-[1280px] mx-auto w-full md:pl-[20px]">
          <div className="max-w-7xl mx-auto">
            {/* Breadcrumb back navigation */}
            <div className="mb-6 flex items-center gap-2 text-text-muted font-semibold text-xs">
              <Link href="/jobs" className="hover:text-primary transition-colors flex items-center gap-1">
                <ArrowLeft className="w-4 h-4" />
                Back to Jobs
              </Link>
            </div>

            {/* Job Header Area Card */}
            <div className="bg-surface-container-lowest rounded-xl shadow-sm p-6 md:p-8 mb-6 border border-border">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="w-16 h-16 rounded-lg border border-border bg-surface-container-low flex items-center justify-center flex-shrink-0 overflow-hidden shadow-sm">
                  <img
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHu0n1RN0D3-fb5Fc7KzU9bYTZ8fOjcu5RgOTtw4G6bSZF5Pc7CQnXDWZqFo3iIpHEdgnAwazpqo3Ff7k_JciyDd83-i2r7_qbnHL7VA3Q5YDR0CL7lZ2BFtgDzYJZ5Kf-6PIgyoIuaEDtXOLNLzusMDmSKW4iR99D1_LRTjLqp1nAU6ns_3XinpRyW8U3VB2LfuOvWOqWm8SuVvSibURVSOwM46lb1SmpCz4CF3kpDSlBciosN_V9eQ"
                    alt="Vertex Tech logo"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h1 className="text-2xl md:text-3xl font-bold text-primary tracking-tight">
                      {title}
                    </h1>
                    <span className="bg-primary-container text-on-primary-fixed text-[10px] uppercase tracking-wider font-bold py-1 px-2.5 rounded">
                      Featured
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-text-muted text-xs font-semibold">
                    <span className="flex items-center gap-1.5 text-on-surface-variant">
                      <Building2 className="w-4 h-4 text-text-muted" /> {company}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-text-muted" /> {location}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-text-muted" /> Full-time
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-text-muted" /> Posted 2 days ago
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Split Content columns */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column - Core Description details */}
              <div className="lg:col-span-8 space-y-6">
                {/* AI Match Box card */}
                <div className="bg-[#F0FDF4] border border-[#BBF7D0] rounded-xl p-6 relative overflow-hidden">
                  <div className="absolute -right-10 -top-10 w-32 h-32 bg-success opacity-5 rounded-full" />
                  <div className="flex items-start justify-between relative z-10">
                    <div>
                      <h2 className="text-base font-bold text-[#166534] mb-2 flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-success" />
                        Why you match
                      </h2>
                      <p className="text-sm text-[#15803D] mb-4 max-w-lg leading-relaxed">
                        Based on your profile, you have a strong alignment with this role's core requirements. Your experience in Design Systems and React.js sets you apart.
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {["Figma (Expert)", "Design Systems", "Prototyping"].map((matchTag) => (
                          <span
                            key={matchTag}
                            className="bg-white border border-[#BBF7D0] text-[#166534] text-[11px] font-bold py-1 px-3 rounded-full flex items-center gap-1 shadow-sm"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {matchTag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-col items-center justify-center bg-white w-16 h-16 rounded-full border-4 border-success shadow-sm shrink-0">
                      <span className="text-lg font-bold text-success">92%</span>
                    </div>
                  </div>
                </div>

                {/* Job Description details */}
                <div className="bg-surface-container-lowest rounded-xl shadow-sm p-6 md:p-8 border border-border space-y-8">
                  {/* About the Role */}
                  <section>
                    <h3 className="text-lg font-bold text-primary mb-4 border-b border-border pb-2">
                      About the Role
                    </h3>
                    <div className="text-sm text-text-body leading-[1.7] space-y-4">
                      <p>
                        We are seeking a visionary Senior UX/UI Designer to join our core product team. At {company}, we build enterprise tools that empower teams to solve complex problems. In this role, you will lead design for core platform elements, bridging the gap between deep functional capability and outstanding user experiences.
                      </p>
                      <p>
                        You will collaborate closely with product managers, frontend engineers, and research teams to iterate on critical flows. We value clarity over decoration, and we need someone who can distill intricate concepts into beautiful, accessible interfaces.
                      </p>
                    </div>
                  </section>

                  {/* Responsibilities */}
                  <section>
                    <h3 className="text-lg font-bold text-primary mb-4 border-b border-border pb-2">
                      Key Responsibilities
                    </h3>
                    <ul className="text-sm text-text-body space-y-3">
                      {[
                        "Lead end-to-end design for major product features, from initial conceptualization and wireframing to high-fidelity prototyping and engineering handoff.",
                        "Maintain and evolve our comprehensive design system, ensuring consistency across all web and mobile platforms.",
                        "Conduct user research and usability testing sessions to validate assumptions and advocate for the user's needs in strategic discussions.",
                        "Mentor junior designers and foster a culture of constructive critique and continuous learning within the design guild.",
                      ].map((resp, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <ChevronRight className="w-4 h-4 text-secondary mt-0.5 shrink-0" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  {/* Requirements */}
                  <section>
                    <h3 className="text-lg font-bold text-primary mb-4 border-b border-border pb-2">
                      Requirements
                    </h3>
                    <ul className="text-sm text-text-body space-y-3">
                      {[
                        "5+ years of experience designing complex, data-heavy B2B or SaaS applications.",
                        "Expertise in Figma, including advanced component architecture, variants, and variables.",
                        "A strong portfolio demonstrating not just final polished UI, but the underlying problem-solving process and user flows.",
                        "Solid understanding of HTML/CSS and frontend frameworks (React) to effectively communicate with engineering teams.",
                      ].map((req, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-text-muted mt-2 shrink-0" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>

                {/* Company profile mini */}
                <div className="bg-surface-container-lowest rounded-xl shadow-sm p-6 border border-border">
                  <h3 className="text-base font-bold text-primary mb-3">About {company}</h3>
                  <p className="text-sm text-text-body mb-4 leading-relaxed">
                    {company} is a leading enterprise player on a mission to democratize technology and workflows. Backed by top-tier venture capital, we provide a unified platform that transforms raw data into actionable, visual insights for teams worldwide.
                  </p>
                  <Link
                    href="#"
                    className="text-secondary font-bold text-xs hover:underline flex items-center gap-1 w-max"
                  >
                    View Company Profile <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Right Column - Sticky action bar */}
              <div className="lg:col-span-4">
                <div className="sticky top-[88px] space-y-6">
                  {/* Action card */}
                  <div className="bg-surface-container-lowest rounded-xl shadow-sm p-6 border border-border">
                    <div className="mb-6 pb-6 border-b border-border">
                      <span className="block text-text-muted text-xs font-semibold mb-1 uppercase tracking-wide">
                        Estimated Salary
                      </span>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-2xl font-bold text-primary">{salary}</span>
                        <span className="text-text-muted text-sm font-semibold">/ yr</span>
                      </div>
                      <div className="mt-2 flex items-center gap-1 text-warning font-semibold text-xs">
                        <TrendingUp className="w-4.5 h-4.5" />
                        <span>Top 15% for this region</span>
                      </div>
                    </div>
                    <button
                      onClick={handleApply}
                      className="w-full bg-secondary hover:bg-secondary/95 text-white font-bold py-3.5 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm mb-3 cursor-pointer active:scale-[0.98]"
                    >
                      <Send className="w-4.5 h-4.5" />
                      Apply Now
                    </button>
                    <button
                      onClick={() => setIsSaved(!isSaved)}
                      className={`w-full bg-transparent border border-border hover:bg-surface-container-low text-primary font-bold py-3.5 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98] ${
                        isSaved ? "border-secondary text-secondary" : ""
                      }`}
                    >
                      <Bookmark className="w-4.5 h-4.5" style={{ fill: isSaved ? "currentColor" : "none" }} />
                      {isSaved ? "Saved" : "Save Job"}
                    </button>
                    <p className="text-center text-[10px] text-text-muted font-bold mt-4">
                      Usually responds within 3 days
                    </p>
                  </div>

                  {/* Metadata spec details */}
                  <div className="bg-surface-container-lowest rounded-xl shadow-sm p-6 border border-border">
                    <h4 className="font-bold text-primary mb-4 text-sm">Job Details</h4>
                    <ul className="space-y-4 text-sm">
                      <li className="flex gap-3">
                        <Briefcase className="w-5 h-5 text-outline-variant mt-0.5 shrink-0" />
                        <div>
                          <p className="font-bold text-primary text-xs leading-none mb-1">Experience Level</p>
                          <p className="text-text-body text-xs">Mid-Senior level</p>
                        </div>
                      </li>
                      <li className="flex gap-3">
                        <Users className="w-5 h-5 text-outline-variant mt-0.5 shrink-0" />
                        <div>
                          <p className="font-bold text-primary text-xs leading-none mb-1">Company Size</p>
                          <p className="text-text-body text-xs">51-200 employees</p>
                        </div>
                      </li>
                      <li className="flex gap-3">
                        <Tag className="w-5 h-5 text-outline-variant mt-0.5 shrink-0" />
                        <div>
                          <p className="font-bold text-primary text-xs leading-none mb-1">Industry</p>
                          <p className="text-text-body text-xs">Information Technology, SaaS</p>
                        </div>
                      </li>
                    </ul>
                  </div>

                  {/* Share this role */}
                  <div className="flex items-center justify-between px-2 text-xs font-semibold text-text-muted">
                    <span>Share this role</span>
                    <div className="flex gap-2">
                      <button className="w-8 h-8 rounded-full bg-surface-container-low hover:bg-surface-container-high border border-border flex items-center justify-center text-on-surface-variant transition-colors cursor-pointer active:scale-90">
                        <Link2 className="w-4 h-4" />
                      </button>
                      <button className="w-8 h-8 rounded-full bg-surface-container-low hover:bg-surface-container-high border border-border flex items-center justify-center text-on-surface-variant transition-colors cursor-pointer active:scale-90">
                        <Mail className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="h-12" />
          </div>
        </main>
      </div>
    </div>
  );
}

export default function JobDetails() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen bg-background text-text-muted text-sm font-semibold">Loading Details...</div>}>
      <JobDetailsContent />
    </Suspense>
  );
}
