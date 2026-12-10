"use client";

import React, { useState } from "react";
import { LearningStyle, QUESTIONS, RESULTS_DATA } from "./quizData";

export default function BelajarPasPage() {
  const [step, setStep] = useState<"landing" | "quiz" | "lead" | "result">("landing");
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, LearningStyle>>({});
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [formError, setFormError] = useState("");

  const handleStartQuiz = () => {
    setStep("quiz");
    setCurrentIdx(0);
    setAnswers({});
  };

  const handleSelectOption = (style: LearningStyle) => {
    const qId = QUESTIONS[currentIdx].id;
    setAnswers({ ...answers, [qId]: style });
    if (currentIdx < QUESTIONS.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      setStep("lead");
    }
  };

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || !userEmail.trim()) {
      setFormError("Mohon isi nama panggilan dan alamat email kamu terlebih dahulu.");
      return;
    }
    setFormError("");
    setStep("result");
  };

  const getDominantStyle = (): LearningStyle => {
    const scores: Record<LearningStyle, number> = { Visual: 0, Auditori: 0, Kinestetik: 0 };
    Object.values(answers).forEach((s) => {
      scores[s] += 1;
    });
    return (Object.keys(scores) as LearningStyle[]).reduce((a, b) =>
      scores[a] >= scores[b] ? a : b
    );
  };

  const resultInfo = RESULTS_DATA[getDominantStyle()];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div onClick={() => setStep("landing")} className="flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white font-bold flex items-center justify-center">B</div>
            <span className="font-bold text-lg text-slate-900">
              Belajar<span className="text-indigo-600">Pas</span>
            </span>
          </div>
          <span className="text-xs font-medium bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full">
            Tes Gaya Belajar Gratis
          </span>
        </div>
      </header>

      <main className="flex-grow max-w-4xl w-full mx-auto px-4 py-8">
        {step === "landing" && (
          <div className="space-y-10 text-center max-w-2xl mx-auto">
            <div className="inline-block bg-indigo-100 text-indigo-700 text-xs font-semibold px-3 py-1 rounded-full">
              Khusus Siswa SMA & Mahasiswa
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 leading-tight">
              Sudah Belajar Berjam-jam, Tapi Materi Tetap Cepat Lupa?
            </h1>
            <p className="text-slate-600 text-base md:text-lg">
              Temukan gaya belajar dominanmu (Visual, Auditori, atau Kinestetik) hanya dalam <strong>2 menit</strong>!
            </p>
            <div>
              <button
                onClick={handleStartQuiz}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-4 rounded-xl shadow cursor-pointer"
              >
                Mulai Cek Gaya Belajarku Sekarang →
              </button>
              <p className="text-xs text-slate-400 mt-2">100% Gratis • 8 Pertanyaan • Hasil Langsung Keluar</p>
            </div>
            <div className="grid md:grid-cols-3 gap-4 text-left pt-4">
              <div className="bg-white p-5 rounded-xl border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-1">1. Jawab 8 Situasi</h3>
                <p className="text-sm text-slate-600">Pilih kebiasaan yang paling sesuai dengan dirimu.</p>
              </div>
              <div className="bg-white p-5 rounded-xl border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-1">2. Isi Nama & Email</h3>
                <p className="text-sm text-slate-600">Buka kartu hasil analisis gaya belajarmu.</p>
              </div>
              <div className="bg-white p-5 rounded-xl border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-1">3. Terapkan Tipsnya</h3>
                <p className="text-sm text-slate-600">Gunakan cara belajar yang tepat sebelum ujian.</p>
              </div>
            </div>
          </div>
        )}

        {step === "quiz" && (
          <div className="max-w-2xl mx-auto bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex justify-between text-sm text-slate-500 mb-2">
              <span>Pertanyaan {currentIdx + 1} dari {QUESTIONS.length}</span>
              <span>{Math.round(((currentIdx + 1) / QUESTIONS.length) * 100)}%</span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full mb-6">
              <div
                className="bg-indigo-600 h-2 rounded-full transition-all"
                style={{ width: `${((currentIdx + 1) / QUESTIONS.length) * 100}%` }}
              />
            </div>
            <h2 className="text-xl font-bold text-slate-900 mb-5">{QUESTIONS[currentIdx].question}</h2>
            <div className="space-y-3">
              {QUESTIONS[currentIdx].options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(opt.style)}
                  className="w-full text-left p-4 rounded-xl border border-slate-200 hover:border-indigo-500 hover:bg-indigo-50 transition flex gap-3 cursor-pointer"
                >
                  <span className="font-bold text-indigo-600">{String.fromCharCode(65 + idx)}.</span>
                  <span className="text-slate-700">{opt.text}</span>
                </button>
              ))}
            </div>
            {currentIdx > 0 && (
              <button
                onClick={() => setCurrentIdx(currentIdx - 1)}
                className="mt-5 text-sm text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                ← Kembali
              </button>
            )}
          </div>
        )}

        {step === "lead" && (
          <div className="max-w-md mx-auto bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Hasilmu Sudah Siap!</h2>
            <p className="text-sm text-slate-600 mb-5">Masukkan nama dan email untuk melihat gaya belajarmu.</p>
            <form onSubmit={handleLeadSubmit} className="space-y-4 text-left">
              <input
                type="text"
                placeholder="Nama Panggilan"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300"
              />
              <input
                type="email"
                placeholder="Alamat Email"
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300"
              />
              {formError && <p className="text-xs text-red-600">{formError}</p>}
              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl cursor-pointer"
              >
                Lihat Hasil Gaya Belajarku
              </button>
            </form>
          </div>
        )}

        {step === "result" && (
          <div className="max-w-2xl mx-auto bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
            <p className="text-sm text-slate-500">Halo, <strong>{userName}</strong> ({userEmail})!</p>
            <span className={`inline-block text-xs font-bold px-3 py-1 rounded-full border ${resultInfo.badge}`}>
              Dominan: {getDominantStyle()}
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900">{resultInfo.title}</h2>
            <p className="text-slate-600">{resultInfo.summary}</p>
            <div>
              <h3 className="font-bold text-slate-900 mb-2">Tips Belajar Khusus untuk Kamu:</h3>
              <ul className="list-disc pl-5 space-y-2 text-slate-700 text-sm">
                {resultInfo.tips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>
            <button
              onClick={handleStartQuiz}
              className="px-5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium hover:bg-slate-50 cursor-pointer"
            >
              Ulangi Kuis
            </button>
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-5 text-center text-xs text-slate-400">
        © 2026 BelajarPas • Produk Digital Edukasi Gaya Belajar
      </footer>
    </div>
  );
}
