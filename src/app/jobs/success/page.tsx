"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";

export default function ApplicationSuccess() {
  const router = useRouter();
  const [jobTitle, setJobTitle] = useState("Senior Frontend Developer");
  const [company, setCompany] = useState("TechCorp Indonesia");

  useEffect(() => {
    // Dynamic values from localStorage if available
    const storedTitle = localStorage.getItem("appliedJobTitle");
    const storedCompany = localStorage.getItem("appliedCompany");
    if (storedTitle) setJobTitle(storedTitle);
    if (storedCompany) setCompany(storedCompany);
  }, []);

  return (
    <div className="bg-neutral-bg min-h-screen w-full flex items-center justify-center p-6 text-on-surface antialiased font-sans">
      {/* Success Modal/Card Container */}
      <motion.main
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", duration: 0.5 }}
        className="w-full max-w-lg bg-surface-container-lowest rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-border p-8 md:p-12 flex flex-col items-center text-center relative overflow-hidden"
      >
        {/* Subtle decorative blur bg */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-success opacity-[0.05] rounded-full blur-2xl pointer-events-none" />

        {/* Success Icon */}
        <motion.div
          initial={{ rotate: -15, scale: 0 }}
          animate={{ rotate: 0, scale: 1 }}
          transition={{ type: "spring", delay: 0.1, stiffness: 200 }}
          className="mb-6 text-success hover:scale-115 transition-transform duration-300 cursor-pointer shrink-0"
        >
          <CheckCircle2 className="w-20 h-20 text-success fill-success/10" />
        </motion.div>

        {/* Headline */}
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4 tracking-tight">
          Lamaran Berhasil Terkirim!
        </h1>

        {/* Subtext */}
        <p className="text-sm md:text-base text-on-surface-variant mb-10 max-w-sm leading-relaxed">
          Lamaran Anda untuk <span className="font-semibold text-slate-800">{jobTitle}</span> di{" "}
          <span className="font-semibold text-slate-800">{company}</span> telah dikirim. Anda dapat memantau statusnya di Job Tracker.
        </p>

        {/* Action Buttons */}
        <div className="w-full flex flex-col sm:flex-row gap-4 shrink-0">
          <button
            onClick={() => router.push("/jobs")}
            className="w-full sm:w-1/2 py-3 px-4 rounded-lg border border-border text-primary font-semibold text-sm hover:bg-surface-container-low transition-colors duration-200 flex justify-center items-center gap-2 cursor-pointer active:scale-95"
          >
            Cari Lowongan Lain
          </button>
          <button
            onClick={() => router.push("/")}
            className="w-full sm:w-1/2 py-3 px-4 rounded-lg bg-secondary text-white font-semibold text-sm hover:bg-secondary/95 shadow-sm hover:shadow transition-all duration-200 flex justify-center items-center gap-2 cursor-pointer active:scale-95"
          >
            Ke Job Tracker
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.main>
    </div>
  );
}
