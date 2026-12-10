export type LearningStyle = "Visual" | "Auditori" | "Kinestetik";

export interface Question {
  id: number;
  question: string;
  options: {
    text: string;
    style: LearningStyle;
  }[];
}

export const QUESTIONS: Question[] = [
  {
    id: 1,
    question: "Saat mempelajari materi baru, cara mana yang paling cepat membuatmu paham?",
    options: [
      { text: "Melihat diagram, peta konsep (mind map), atau catatan warna-warni.", style: "Visual" },
      { text: "Mendengarkan penjelasan guru/podcast atau membacanya dengan suara keras.", style: "Auditori" },
      { text: "Langsung mencoba mempraktikkannya atau membuat simulasi sendiri.", style: "Kinestetik" },
    ],
  },
  {
    id: 2,
    question: "Ketika harus menghafal rumus atau istilah sebelum ujian, apa yang kamu lakukan?",
    options: [
      { text: "Menulis ulang di kertas dengan stabilo warna-warni dan menempelkannya.", style: "Visual" },
      { text: "Mengucapkannya berulang-ulang atau membuat singkatan yang enak didengar.", style: "Auditori" },
      { text: "Menghafal sambil berjalan mondar-mandir atau menggerakkan tangan.", style: "Kinestetik" },
    ],
  },
  {
    id: 3,
    question: "Gangguan apa yang paling membuat konsentrasimu buyar saat sedang belajar?",
    options: [
      { text: "Meja belajar yang berantakan atau tampilan layar yang terlalu ramai.", style: "Visual" },
      { text: "Suara bising, obrolan orang di sekitar, atau suara notifikasi HP.", style: "Auditori" },
      { text: "Harus duduk diam terlalu lama tanpa bisa bergerak atau melakukan sesuatu.", style: "Kinestetik" },
    ],
  },
  {
    id: 4,
    question: "Jika membeli gadget atau aplikasi baru, bagaimana caramu mempelajari cara pakainya?",
    options: [
      { text: "Melihat buku panduan bergambar atau menonton video tutorial.", style: "Visual" },
      { text: "Bertanya langsung kepada teman yang sudah paham cara pakainya.", style: "Auditori" },
      { text: "Langsung menekan tombol-tombolnya dan mencoba fitur-fiturnya sendiri.", style: "Kinestetik" },
    ],
  },
  {
    id: 5,
    question: "Saat diskusi kelompok atau rapat kelas, peran apa yang paling nyaman untukmu?",
    options: [
      { text: "Mencatat poin-poin penting atau membuat slide presentasi yang rapi.", style: "Visual" },
      { text: "Menjelaskan ide secara lisan dan aktif berdiskusi tanya jawab.", style: "Auditori" },
      { text: "Menyiapkan alat peraga, contoh nyata, atau mengoordinasi aksi lapangan.", style: "Kinestetik" },
    ],
  },
  {
    id: 6,
    question: "Bagaimana caramu mengingat seseorang yang baru saja kamu temui?",
    options: [
      { text: "Ingat wajahnya, gaya berpakaiannya, atau tempat pertama kali bertemu.", style: "Visual" },
      { text: "Ingat namanya, nada suaranya, atau topik yang dibicarakan saat itu.", style: "Auditori" },
      { text: "Ingat aktivitas yang dilakukan bersama atau kesan gerak-geriknya.", style: "Kinestetik" },
    ],
  },
  {
    id: 7,
    question: "Ketika waktu istirahat belajar tiba, kegiatan apa yang paling sering kamu pilih?",
    options: [
      { text: "Menonton video pendek, melihat ilustrasi, atau membaca komik/artikel.", style: "Visual" },
      { text: "Mendengarkan musik favorit atau mengobrol santai dengan teman.", style: "Auditori" },
      { text: "Melakukan peregangan tubuh, jalan-jalan sebentar, atau bermain game fisik.", style: "Kinestetik" },
    ],
  },
  {
    id: 8,
    question: "Jika harus menjelaskan arah jalan ke suatu tempat kepada teman, bagaimana caramu?",
    options: [
      { text: "Menggambarkan denah atau mengirimkan tangkapan layar peta.", style: "Visual" },
      { text: "Menjelaskan patokan jalan secara runtut lewat telepon atau pesan suara.", style: "Auditori" },
      { text: "Mengantarnya langsung atau memperagakan arah belokan dengan tangan.", style: "Kinestetik" },
    ],
  },
];

export const RESULTS_DATA: Record<
  LearningStyle,
  { title: string; badge: string; summary: string; tips: string[] }
> = {
  Visual: {
    title: "Tipe Pembelajar Visual (Belajar Lewat Penglihatan)",
    badge: "bg-blue-100 text-blue-800 border-blue-200",
    summary: "Kamu paling mudah menyerap informasi lewat gambar, grafik, warna, dan tata letak rapi.",
    tips: [
      "Gunakan Mind Map (peta konsep) dan diagram alur untuk merangkum bab yang panjang.",
      "Pakai stabilo warna-warni untuk membedakan definisi, rumus, dan contoh soal.",
      "Tonton video pembelajaran yang memiliki ilustrasi visual sebelum membaca buku teks.",
      "Rapikan meja belajar agar fokus matamu tidak terganggu oleh benda-benda di sekitar.",
    ],
  },
  Auditori: {
    title: "Tipe Pembelajar Auditori (Belajar Lewat Pendengaran)",
    badge: "bg-amber-100 text-amber-800 border-amber-200",
    summary: "Kamu sangat peka terhadap suara, intonasi, dan penjelasan lisan saat memahami materi.",
    tips: [
      "Rekam rangkuman materi dengan suaramu sendiri, lalu dengarkan ulang saat santai.",
      "Belajar bersama teman untuk saling menjelaskan materi secara lisan.",
      "Gunakan bantuan video penjelasan atau podcast edukasi saat memahami topik sulit.",
      "Cari tempat belajar yang tenang atau gunakan musik instrumental pelan tanpa lirik.",
    ],
  },
  Kinestetik: {
    title: "Tipe Pembelajar Kinestetik (Belajar Lewat Praktik)",
    badge: "bg-emerald-100 text-emerald-800 border-emerald-200",
    summary: "Kamu belajar paling efektif ketika terlibat langsung dan mencoba simulasi nyata.",
    tips: [
      "Terapkan teknik Pomodoro (25 menit fokus belajar, 5 menit berdiri/peregangan).",
      "Langsung kerjakan latihan soal atau studi kasus daripada hanya membaca teori.",
      "Gunakan kartu catatan (flashcards) atau tulis ulang poin penting dengan tangan.",
      "Belajar sambil berjalan pelan di kamar saat sedang menghafal konsep utama.",
    ],
  },
};
