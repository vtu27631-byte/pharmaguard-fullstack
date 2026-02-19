"use client";

import { useState } from "react";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [drug, setDrug] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!file || !drug) {
      alert("Please upload VCF file and select drug.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("drug", drug);

    setLoading(true);

    try {
      const res = await fetch(
        "https://pharmaguard-api-luu0.onrender.com/analyze",
        { method: "POST", body: formData }
      );
      const data = await res.json();
      setResult(data);
    } catch (err) {
      alert("Backend connection error");
    }

    setLoading(false);
  };

  return (
    <div className="bg-gradient-to-br from-[#071a17] via-[#0c2d27] to-[#031312] text-white min-h-screen">

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-10 py-6">
        <h1 className="text-2xl font-bold text-teal-400">PharmaGuard</h1>
        <div className="hidden md:flex gap-8 text-slate-300">
          <a href="#features" className="hover:text-teal-300">Features</a>
          <a href="#analytics" className="hover:text-teal-300">Analytics</a>
          <a href="#analysis" className="hover:text-teal-300">Upload</a>
        </div>
        <button
          onClick={() =>
            document.getElementById("analysis")?.scrollIntoView({ behavior: "smooth" })
          }
          className="bg-teal-500 px-6 py-2 rounded-full font-semibold hover:bg-teal-600"
        >
          Get Started
        </button>
      </nav>

      {/* HERO */}
      <section className="text-center mt-24 px-6">
        <span className="bg-teal-800/40 text-teal-300 px-4 py-2 rounded-full text-sm">
          AI-Powered Precision Medicine
        </span>

        <h2 className="text-5xl md:text-6xl font-extrabold mt-6 leading-tight">
          Personalized Drug Risk
          <br />
          <span className="text-teal-400">Prediction Platform</span>
        </h2>

        <p className="text-slate-400 max-w-3xl mx-auto mt-6 text-lg">
          Predict drug response using genomic data, reduce adverse reactions,
          and generate CPIC-aligned clinical recommendations powered by AI.
        </p>

        <button
          onClick={() =>
            document.getElementById("analysis")?.scrollIntoView({ behavior: "smooth" })
          }
          className="mt-8 bg-teal-500 px-10 py-4 rounded-full text-lg font-semibold hover:bg-teal-600 shadow-xl"
        >
          Start Analysis →
        </button>
      </section>

      {/* FEATURES */}
      <section id="features" className="mt-32 px-6 text-center">
        <h3 className="text-4xl font-bold mb-12">
          Enterprise-Grade Features
        </h3>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            { title: "VCF Analysis", desc: "Process genetic variant files with multi-gene panel support." },
            { title: "Risk Prediction", desc: "AI-powered drug-gene interaction analysis." },
            { title: "Clinical Reports", desc: "Generate CPIC-aligned recommendations." },
            { title: "HIPAA Compliant", desc: "Secure encryption & protected data pipeline." },
            { title: "Analytics Dashboard", desc: "Monitor risk distribution and performance metrics." },
            { title: "Fast Processing", desc: "Optimized pipeline for rapid genomic analysis." },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-lg border border-white/10 p-8 rounded-2xl hover:scale-105 transition"
            >
              <h4 className="text-xl font-semibold text-teal-400 mb-4">
                {item.title}
              </h4>
              <p className="text-slate-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ANALYTICS MOCK DASHBOARD */}
      <section id="analytics" className="mt-32 px-6">
        <h3 className="text-4xl font-bold text-center mb-12">
          Analytics Dashboard
        </h3>

        <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {[
            { label: "Total Analyses", value: "1,247" },
            { label: "Success Rate", value: "98.5%" },
            { label: "Avg Processing Time", value: "2.3s" },
            { label: "Active Users", value: "89" },
          ].map((stat, i) => (
            <div key={i} className="bg-white/5 p-6 rounded-2xl border border-white/10">
              <p className="text-slate-400">{stat.label}</p>
              <h4 className="text-3xl font-bold mt-2 text-teal-400">
                {stat.value}
              </h4>
            </div>
          ))}
        </div>
      </section>

      {/* ANALYSIS SECTION */}
      <section id="analysis" className="mt-32 pb-32 px-6">
        <div className="max-w-3xl mx-auto bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-3xl shadow-2xl">

          <h3 className="text-3xl font-bold text-center mb-8">
            Upload Genetic File
          </h3>

          <input
            type="file"
            accept=".vcf"
            onChange={(e) =>
              setFile(e.target.files ? e.target.files[0] : null)
            }
            className="mb-6 w-full text-sm"
          />

          <select
            value={drug}
            onChange={(e) => setDrug(e.target.value)}
            className="mb-6 w-full p-3 rounded-lg bg-slate-800 border border-slate-700"
          >
            <option value="">Select Drug</option>
            <option>CODEINE</option>
            <option>WARFARIN</option>
            <option>CLOPIDOGREL</option>
            <option>SIMVASTATIN</option>
            <option>AZATHIOPRINE</option>
            <option>FLUOROURACIL</option>
          </select>

          <button
            onClick={handleSubmit}
            className="bg-teal-500 hover:bg-teal-600 w-full py-4 rounded-xl text-lg font-semibold"
          >
            {loading ? "Analyzing..." : "Analyze Risk"}
          </button>

          {result && (
            <div className="mt-10 bg-slate-800 p-6 rounded-2xl">
              <h4 className="text-xl font-semibold mb-4 text-teal-400">
                Risk Result
              </h4>
              <p><strong>Risk:</strong> {result.risk_assessment?.risk_label}</p>
              <p><strong>Gene:</strong> {result.pharmacogenomic_profile?.primary_gene}</p>
              <p><strong>Phenotype:</strong> {result.pharmacogenomic_profile?.phenotype}</p>
            </div>
          )}

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black/30 text-center py-6 border-t border-white/10">
        <p className="text-slate-400">
          © 2026 PharmaGuard. All Rights Reserved.
        </p>
        <p className="text-teal-400 font-semibold mt-2">
          DEVELOPED BY SQUAD X
        </p>
      </footer>

    </div>
  );
}
