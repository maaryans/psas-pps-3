import { BabCP, LearningUnit, SubbabTP, TraceabilityRow } from '../types/mpi';

export const SCHOOL_META = {
  schoolName: 'SD Negeri Pagebarang 01',
  subject: 'Pendidikan Pancasila',
  phaseClass: 'Fase B · Kelas 3 SD',
  teachers: 'Guru FA - Guru IY',
  academicYear: '2026/2027',
  themeTitle: 'Ulangan Akhir Semester',
  modelPedagogi:
    'Model Pembelajaran Berbasis Masalah Kontekstual & Pembelajaran Mendalam (Deep Learning: Berkesadaran, Bermakna, Menggembirakan) berpadu dengan TPACK dan Alur Memahami–Mengaplikasi–Merefleksi.',
  modelReason:
    'Anak kelas 3 SD (usia 8–9 tahun) berada pada tahap berpikir operasional konkret. Mereka paling mudah memahami nilai Pancasila, identitas diri, denah lingkungan, aturan, serta hak dan kewajiban melalui cerita nyata sehari-hari, simulasi visual konkret (denah & neraca), musyawarah langkah demi langkah, serta permainan keputusan yang langsung memberi umpan balik membangun.'
};

export const SOURCE_AUDIT = {
  moduleTitle: 'Modul Pembelajaran Pendidikan Pancasila SD/MI Kelas III Semester I (Cet. XII)',
  attachedPages: [
    'Halaman 25–29: Asesmen Sumatif Bab 1 (Pilihan Ganda, PG Kompleks, Menjodohkan, Isian Singkat, Uraian), Asesmen Keterampilan, Remedial, Pengayaan, Refleksi Diri, dan Proyek Penguatan Karakter.',
    'Halaman 30–32: Asesmen Sumatif Tengah Semester (Pilihan Ganda, PG Kompleks, Menjodohkan, Isian Singkat, Uraian).',
    'Halaman 54–56: Materi lanjutan Hak Siswa di Sekolah (bantuan fasilitas belajar & jam istirahat), Asesmen Formatif, Ayo Bekerja Sama (tabel gambar hak & kewajiban), Asesmen Berdiferensiasi Proyek, AKM Literasi teks Andi, dan Simulasi TKA.',
    'Halaman 57–61: Asesmen Sumatif Bab 2, Asesmen Keterampilan, Remedial, Pengayaan, Refleksi Diri, dan Proyek Penguatan Karakter.',
    'Halaman 62–64 & 66: Asesmen Sumatif Akhir Semester (Pilihan Ganda, PG Kompleks, Menjodohkan, Isian Singkat, dan Uraian).'
  ],
  missingPages: [
    'Halaman 1–24: Teks paparan materi inti Bab 1 (Aku Anak Indonesia) tidak terlampir pada foto sumber.',
    'Halaman 33–53: Teks paparan materi inti Bab 2 bagian awal hingga pertengahan (Aturan Sekolah, Kesepakatan Sekolah, Hak & Kewajiban di Rumah, awal Hak di Sekolah) tidak terlampir.',
    'Halaman 65: Satu halaman lanjutan Isian Singkat / awal Uraian ASAS di antara halaman 64 dan 66 tidak terlampir.',
    'Rumusan TP & IKTP pada pengorganisasian awal masih bertanda [belum diisi], dan logo resmi SD Negeri Pagebarang 01 belum tersedia.'
  ],
  assumptions: [
    'Rumusan TP dan IKTP untuk 6 subbab disusun secara transparan berdasarkan 4 poin Rumusan CP Bab 1 & 4 poin Rumusan CP Bab 2 yang diberikan guru, lalu diselaraskan dengan ruang lingkup soal dan tugas pada halaman lampiran (hal. 25–32 & 54–66).',
    'Penjelasan konsep dasar pada halaman yang tidak terlampir (misal arti keluarga inti, contoh lengkap aturan rumah/sekolah, definisi hak dan kewajiban) dilengkapi dengan prinsip Kurikulum Merdeka Kelas 3 SD dan ditandai label "Kurikulum Merdeka (Pelengkap)" agar mudah ditinjau oleh Guru FA & Guru IY.'
  ]
};

export const BABS: BabCP[] = [
  {
    id: 'bab1',
    number: 'Bab 1',
    title: 'Aku Anak Indonesia',
    cpPoints: [
      'Mengenal dan menulis identitas dirinya dan temannya.',
      'Menghargai identitas teman dan keluarganya.',
      'Bercerita dan menggambar denah rumah.',
      'Mengidentifikasi lingkungan tempat tinggal sebagai bagian tidak terpisahkan dari wilayah Negara Kesatuan Republik Indonesia.'
    ],
    summary:
      'Mengenal diri, keluarga, dan keberagaman teman di Indonesia dengan sikap rukun, serta memahami denah lingkungan tempat tinggal sebagai bagian dari NKRI.',
    imageKey: 'bab1'
  },
  {
    id: 'bab2',
    number: 'Bab 2',
    title: 'Aku Patuh Aturan',
    cpPoints: [
      'Mengetahui dan melaksanakan aturan sekolah.',
      'Membuat dan melaksanakan kesepakatan di sekolah.',
      'Memahami dan melaksanakan hak dan kewajiban di rumah.',
      'Memahami dan melaksanakan hak dan kewajiban di sekolah.'
    ],
    summary:
      'Membiasakan disiplin menaati aturan dan kesepakatan bersama di sekolah, serta menyeimbangkan hak dan kewajiban di rumah maupun di sekolah.',
    imageKey: 'bab2'
  }
];

export const SUBBABS: SubbabTP[] = [
  {
    id: 'tp11',
    babId: 'bab1',
    code: 'Subbab 1.1',
    title: 'Aku, Keluarga, dan Temanku',
    tpFormulation:
      'Peserta didik mampu mengenal serta menuliskan identitas diri, keluarga, dan teman, serta menunjukkan sikap rukun dan saling menghargai keberagaman.',
    tpSourceNote: 'Asumsi terstruktur dari CP Bab 1 poin 1–2 & lampiran hal. 25–31.',
    iktpId: 'iktp111',
    iktpCode: 'IKTP 1.1.1',
    iktpFormulation:
      'Mengidentifikasi anggota keluarga inti, keragaman identitas teman (suku, budaya, hobi), serta memberikan contoh sikap hidup rukun, berbagi, dan gotong royong.'
  },
  {
    id: 'tp12',
    babId: 'bab1',
    code: 'Subbab 1.2',
    title: 'Tempat Tinggalku Bagian dari NKRI',
    tpFormulation:
      'Peserta didik mampu membaca dan menceritakan denah lingkungan rumah serta memahami lingkungan tempat tinggal sebagai bagian tidak terpisahkan dari NKRI.',
    tpSourceNote: 'Asumsi terstruktur dari CP Bab 1 poin 3–4 & lampiran hal. 25, 27, 30–32.',
    iktpId: 'iktp121',
    iktpCode: 'IKTP 1.2.1',
    iktpFormulation:
      'Membaca denah lingkungan tempat tinggal dengan arah mata angin, mengenal keragaman suku/budaya Nusantara, dan menjelaskan keterkaitan rumah–desa–kota–provinsi dengan NKRI.'
  },
  {
    id: 'tp21',
    babId: 'bab2',
    code: 'Subbab 2.1',
    title: 'Aturan Sekolahku',
    tpFormulation:
      'Peserta didik mampu mengetahui, menjelaskan fungsi, dan melaksanakan aturan serta tata tertib sekolah secara disiplin dan bertanggung jawab.',
    tpSourceNote: 'Asumsi terstruktur dari CP Bab 2 poin 1 & lampiran hal. 56–64.',
    iktpId: 'iktp211',
    iktpCode: 'IKTP 2.1.1',
    iktpFormulation:
      'Menyebutkan contoh aturan sekolah (tepat waktu, seragam rapi, upacara Senin, piket), fungsi ketertiban aturan, dan sikap berani bertanggung jawab saat melanggar.'
  },
  {
    id: 'tp22',
    babId: 'bab2',
    code: 'Subbab 2.2',
    title: 'Kesepakatan Sekolahku',
    tpFormulation:
      'Peserta didik mampu memahami cara membuat kesepakatan kelas atau sekolah melalui musyawarah dan melaksanakannya bersama.',
    tpSourceNote: 'Asumsi terstruktur dari CP Bab 2 poin 2 & lampiran hal. 56–64.',
    iktpId: 'iktp221',
    iktpCode: 'IKTP 2.2.1',
    iktpFormulation:
      'Menjelaskan proses musyawarah yang sopan dan bergantian untuk membuat kesepakatan sekolah serta menunjukkan sikap mematuhinya demi keadilan dan kenyamanan.'
  },
  {
    id: 'tp23',
    babId: 'bab2',
    code: 'Subbab 2.3',
    title: 'Hak dan Kewajibanku di Rumah',
    tpFormulation:
      'Peserta didik mampu memahami, membedakan, dan melaksanakan hak serta kewajiban sebagai anak di rumah secara seimbang.',
    tpSourceNote: 'Asumsi terstruktur dari CP Bab 2 poin 3 & lampiran hal. 26, 31, 56–64.',
    iktpId: 'iktp231',
    iktpCode: 'IKTP 2.3.1',
    iktpFormulation:
      'Mengidentifikasi hak anak di rumah (kasih sayang, perhatian, makan/minum, perlindungan) dan kewajiban di rumah (membantu orang tua, patuh, menjaga kebersihan) secara seimbang.'
  },
  {
    id: 'tp24',
    babId: 'bab2',
    code: 'Subbab 2.4',
    title: 'Hak dan Kewajibanku di Sekolah',
    tpFormulation:
      'Peserta didik mampu memahami dan melaksanakan hak serta kewajiban sebagai siswa di sekolah dengan tertib dan sopan.',
    tpSourceNote: 'Asumsi terstruktur dari CP Bab 2 poin 4 & lampiran hal. 54–64.',
    iktpId: 'iktp241',
    iktpCode: 'IKTP 2.4.1',
    iktpFormulation:
      'Mengidentifikasi hak siswa di sekolah (belajar nyaman, bimbingan guru, fasilitas belajar, jam istirahat) dan kewajiban siswa (belajar rajin, menjaga kebersihan & ketertiban).'
  }
];

export const TRACEABILITY_MATRIX: TraceabilityRow[] = [
  {
    iktpId: 'iktp111',
    iktpCode: 'IKTP 1.1.1',
    cpInduk: 'Bab 1: Aku Anak Indonesia (CP poin 1 & 2)',
    tpInduk: 'Subbab 1.1: Aku, Keluarga, dan Temanku',
    rumusanIktp:
      'Mengidentifikasi anggota keluarga inti, keragaman teman, serta sikap rukun dan menghargai perbedaan.',
    prasyarat: 'Mengenal nama anggota keluarga di rumah dan teman sebangku.',
    materiInti:
      'Keluarga sebagai lingkungan pertama anak; anggota keluarga inti; keberagaman suku, hobi, agama; hidup rukun dan gotong royong.',
    contohKonteks:
      'Andi berbagi mainan tanpa memilih teman; ayah suku Jawa & ibu suku Kalimantan saling menghargai.',
    aktivitasMemahami: 'Membaca segmen materi & menonton Teater Cerita Bab 1.1.',
    aktivitasMengaplikasi: 'Kartu Pilah Sikap Rukun + Game Petualangan Anak Nusantara (misi 1–2).',
    aktivitasMerefleksi: 'Ceklis Refleksi Diri menghargai teman dan menulis cerita singkat keluarga.',
    bentukAsesmen: 'Formatif unit (2 soal) + 8 soal UAS (3 PG, 2 B/S, 2 Jodoh, 1 Isian).',
    questionIds: ['Q01', 'Q02', 'Q03', 'Q19', 'Q20', 'Q31', 'Q32', 'Q43'],
    kriteriaKeberhasilan: 'Skor IKTP >= 75% (minimal 6 dari 8 soal benar).',
    remedial: 'Mengulang konsep lingkungan pertama anak & 3 contoh sikap rukun di rumah.',
    pengayaan: 'Menjelaskan peran sebagai anak di rumah dan menjaga persatuan dengan teman berbeda.'
  },
  {
    iktpId: 'iktp121',
    iktpCode: 'IKTP 1.2.1',
    cpInduk: 'Bab 1: Aku Anak Indonesia (CP poin 3 & 4)',
    tpInduk: 'Subbab 1.2: Tempat Tinggalku Bagian dari NKRI',
    rumusanIktp:
      'Membaca denah lingkungan dengan arah mata angin dan memahami wilayah tempat tinggal sebagai bagian NKRI.',
    prasyarat: 'Mengenal nama jalan/desa rumah sendiri dan arti kata Indonesia.',
    materiInti:
      'Denah kampung (Jalan Melati, Kenanga, Anggrek, Dahlia), arah mata angin, keragaman suku (Sulawesi & Bali), dan keutuhan NKRI.',
    contohKonteks:
      'Masjid terletak di Jalan Kenanga; suku Bugis/Toraja/Minahasa dari Sulawesi; menjaga kebersihan lingkungan bersama warga.',
    aktivitasMemahami: 'Eksplorasi denah modul hal. 27 & Teater Cerita Kampung Kenanga.',
    aktivitasMengaplikasi: 'Lab Virtual Denah Kampung Kenanga interaktif dengan misi arah kompas.',
    aktivitasMerefleksi: 'Menjawab kaitan menjaga lingkungan rumah dengan cinta tanah air NKRI.',
    bentukAsesmen: 'Formatif unit (2 soal) + 8 soal UAS (3 PG, 2 B/S, 2 Jodoh, 1 Isian).',
    questionIds: ['Q04', 'Q05', 'Q06', 'Q21', 'Q22', 'Q33', 'Q34', 'Q44'],
    kriteriaKeberhasilan: 'Skor IKTP >= 75% (minimal 6 dari 8 soal benar).',
    remedial: 'Latihan membaca lokasi bangunan pada denah & kepanjangan NKRI.',
    pengayaan: 'Menjelaskan pentingnya gotong royong dan sikap cinta tanah air di lingkungan rumah.'
  },
  {
    iktpId: 'iktp211',
    iktpCode: 'IKTP 2.1.1',
    cpInduk: 'Bab 2: Aku Patuh Aturan (CP poin 1)',
    tpInduk: 'Subbab 2.1: Aturan Sekolahku',
    rumusanIktp:
      'Mengenal aturan sekolah, tujuan ketertiban, dan sikap bertanggung jawab jika melanggar.',
    prasyarat: 'Mengenal rutinitas pagi sebelum berangkat ke sekolah.',
    materiInti:
      'Aturan sekolah (seragam rapi, datang tepat waktu, upacara Senin, datang lebih awal saat piket), fungsi aturan, dan konsekuensi.',
    contohKonteks:
      'Andi datang tepat waktu dan tidak berlari di koridor; siswa piket datang lebih awal.',
    aktivitasMemahami: 'Membaca teks AKM Andi & menonton Teater Cerita Aturan Sekolah.',
    aktivitasMengaplikasi: 'Flowchart Interaktif solusi pelanggaran aturan & misi Game Pulau Disiplin.',
    aktivitasMerefleksi: 'Refleksi kesediaan menerima konsekuensi jika melanggar aturan.',
    bentukAsesmen: 'Formatif unit (2 soal) + 8 soal UAS (3 PG, 2 B/S, 2 Jodoh, 1 Isian).',
    questionIds: ['Q07', 'Q08', 'Q09', 'Q23', 'Q24', 'Q35', 'Q36', 'Q45'],
    kriteriaKeberhasilan: 'Skor IKTP >= 75% (minimal 6 dari 8 soal benar).',
    remedial: 'Menyebutkan pengertian aturan, 1 contoh aturan sekolah, dan alasan patuh aturan.',
    pengayaan: 'Menjelaskan sikap bijak bila melihat teman melanggar aturan sekolah.'
  },
  {
    iktpId: 'iktp221',
    iktpCode: 'IKTP 2.2.1',
    cpInduk: 'Bab 2: Aku Patuh Aturan (CP poin 2)',
    tpInduk: 'Subbab 2.2: Kesepakatan Sekolahku',
    rumusanIktp:
      'Menjelaskan pembuatan kesepakatan melalui musyawarah dan penerapannya bersama warga sekolah.',
    prasyarat: 'Pernah berdiskusi menentukan jadwal piket atau permainan kelompok.',
    materiInti:
      'Kesepakatan kelas dibuat bersama lewat musyawarah, sikap sopan & bergantian saat berpendapat, tujuan keadilan & kenyamanan.',
    contohKonteks:
      'Kesepakatan membersihkan kelas bersama-sama; tidak memotong pembicaraan teman saat musyawarah.',
    aktivitasMemahami: 'Simulasi alur musyawarah & Teater Cerita Kesepakatan Kelas.',
    aktivitasMengaplikasi: 'Flowchart Interaktif Musyawarah Kelas langkah demi langkah.',
    aktivitasMerefleksi: 'Menilai diri dalam menghormati kesepakatan yang dibuat bersama.',
    bentukAsesmen: 'Formatif unit (2 soal) + 8 soal UAS (3 PG, 2 B/S, 2 Jodoh, 1 Isian).',
    questionIds: ['Q10', 'Q11', 'Q12', 'Q25', 'Q26', 'Q37', 'Q38', 'Q46'],
    kriteriaKeberhasilan: 'Skor IKTP >= 75% (minimal 6 dari 8 soal benar).',
    remedial: 'Membedakan kesepakatan musyawarah dengan perintah sepihak/paksaan.',
    pengayaan: 'Menguraikan manfaat kesepakatan sekolah bagi ketertiban, keadilan, dan kenyamanan.'
  },
  {
    iktpId: 'iktp231',
    iktpCode: 'IKTP 2.3.1',
    cpInduk: 'Bab 2: Aku Patuh Aturan (CP poin 3)',
    tpInduk: 'Subbab 2.3: Hak dan Kewajibanku di Rumah',
    rumusanIktp:
      'Membedakan dan menyeimbangkan hak serta kewajiban anak di lingkungan rumah.',
    prasyarat: 'Mengenal tugas harian anak di rumah bersama orang tua.',
    materiInti:
      'Pengertian hak (diterima) dan kewajiban (dilakukan), contoh hak di rumah, kewajiban di rumah, dan prinsip keseimbangan.',
    contohKonteks:
      'Membantu orang tua merapikan buku atau menyapu halaman sebelum menuntut hak bermain.',
    aktivitasMemahami: 'Segmen konsep & Teater Cerita Hak-Kewajiban di Rumah.',
    aktivitasMengaplikasi: 'Lab Virtual Timbangan Hak & Kewajiban (mode Rumah).',
    aktivitasMerefleksi: 'Ceklis Karakter: melaksanakan kewajiban sebelum menuntut hak.',
    bentukAsesmen: 'Formatif unit (2 soal) + 8 soal UAS (3 PG, 2 B/S, 2 Jodoh, 1 Isian).',
    questionIds: ['Q13', 'Q14', 'Q15', 'Q27', 'Q28', 'Q39', 'Q40', 'Q47'],
    kriteriaKeberhasilan: 'Skor IKTP >= 75% (minimal 6 dari 8 soal benar).',
    remedial: 'Menyebutkan arti hak dan 2 contoh kewajiban anak di rumah.',
    pengayaan: 'Menjelaskan hubungan saling melengkapi antara hak dan kewajiban.'
  },
  {
    iktpId: 'iktp241',
    iktpCode: 'IKTP 2.4.1',
    cpInduk: 'Bab 2: Aku Patuh Aturan (CP poin 4)',
    tpInduk: 'Subbab 2.4: Hak dan Kewajibanku di Sekolah',
    rumusanIktp:
      'Mengidentifikasi hak siswa (termasuk fasilitas belajar & jam istirahat) dan kewajiban siswa di sekolah.',
    prasyarat: 'Mengenal kegiatan belajar di kelas, perpustakaan, dan jam istirahat.',
    materiInti:
      'Hak siswa (belajar nyaman, bimbingan guru, bantuan fasilitas belajar, jam istirahat), kewajiban siswa, cara sopan menyampaikan hak.',
    contohKonteks:
      'Membuang sampah di tempat sampah agar fasilitas sekolah bersih; membaca di perpustakaan saat jam istirahat.',
    aktivitasMemahami: 'Mengamati tabel gambar hal. 55 & materi hal. 54.',
    aktivitasMengaplikasi: 'Lab Virtual Timbangan Hak & Kewajiban (mode Sekolah) + Game misi akhir.',
    aktivitasMerefleksi: 'Proyek Penguatan Karakter tanggung jawab tugas di rumah dan sekolah.',
    bentukAsesmen: 'Formatif unit (2 soal) + 8 soal UAS (3 PG, 2 B/S, 2 Jodoh, 1 Isian).',
    questionIds: ['Q16', 'Q17', 'Q18', 'Q29', 'Q30', 'Q41', 'Q42', 'Q48'],
    kriteriaKeberhasilan: 'Skor IKTP >= 75% (minimal 6 dari 8 soal benar).',
    remedial: 'Memasangkan 3 aktivitas sekolah dengan hak dan kewajiban yang tepat.',
    pengayaan: 'Menjelaskan langkah sopan bermusyawarah jika hak di sekolah belum terpenuhi.'
  }
];

export const LEARNING_UNITS: LearningUnit[] = [
  {
    iktpId: 'iktp111',
    babId: 'bab1',
    subbabCode: 'Subbab 1.1',
    title: 'Aku, Keluarga, dan Temanku',
    iktpCode: 'IKTP 1.1.1',
    durationMinutes: 12,
    apersepsi: {
      hookQuestion: 'Siapa orang pertama yang menyambutmu saat pagi hari dan siapa teman bermainmu di sekolah?',
      storyIntro:
        'Setiap anak Indonesia lahir dan tumbuh pertama kali di dalam keluarga. Saat masuk sekolah, kita bertemu banyak teman dengan suku, bahasa, dan hobi yang berbeda-beda.'
    },
    tujuan: [
      'Menyebutkan contoh anggota keluarga inti sebagai lingkungan pertama anak.',
      'Menghargai perbedaan suku, budaya, agama, dan hobi teman di sekolah.',
      'Menunjukkan contoh sikap hidup rukun, berbagi, dan gotong royong.'
    ],
    prasyarat: 'Kamu sudah mengenal nama panggilanmu, nama ayah dan ibu, serta nama teman sebangkumu di kelas 3.',
    konsepSegmen: [
      {
        heading: 'Keluarga: Lingkungan Pertama Anak',
        body: 'Sebelum mengenal sekolah dan masyarakat, seorang anak pertama kali belajar berbicara, bersikap sopan, dan saling menyayangi di dalam keluarga. Anggota keluarga inti terdiri atas ayah, ibu, dan anak (kakak atau adik). Guru bukan anggota keluarga inti, melainkan pendidik di sekolah.',
        keyPoint: 'Lingkungan pertama anak adalah keluarga (ayah, ibu, kakak, adik).',
        sourceTag: 'Lampiran Modul'
      },
      {
        heading: 'Keberagaman Teman adalah Kekayaan',
        body: 'Di sekolah dan lingkungan rumah, teman-teman kita bisa berasal dari daerah, suku, warna kulit, bahasa, maupun hobi yang berbeda. Seperti kisah keluarga di buku modul, ayah dapat berasal dari suku Jawa dan ibu dari Kalimantan. Perbedaan itu bukan alasan untuk bertengkar, melainkan kekayaan bangsa Indonesia yang patut disyukuri.',
        keyPoint: 'Keragaman budaya adalah kekayaan dan anugerah bagi bangsa Indonesia.',
        sourceTag: 'Lampiran Modul'
      },
      {
        heading: 'Hidup Rukun dan Persatuan',
        body: 'Teman yang baik mau berbagi mainan, tidak memilih-milih teman, dan saling menghargai pendapat. Di rumah maupun sekolah, sikap saling membantu dan bergotong royong menciptakan suasana damai, aman, dan nyaman.',
        keyPoint: 'Sikap menghargai perbedaan dan gotong royong menumbuhkan persatuan serta suasana damai.',
        sourceTag: 'Lampiran Modul'
      }
    ],
    contohKonkret: {
      title: 'Teladan Sikap Rukun di Rumah dan Sekolah',
      description: 'Contoh tindakan nyata yang sesuai dengan nilai persatuan anak Indonesia:',
      items: [
        'Andi mau berbagi mainan dan bermain bergantian tanpa memilih-milih teman.',
        'Menyapa tetangga saat berpapasan dan ikut membantu kerja bakti membersihkan halaman.',
        'Bekerja sama dengan teman kelompok saat mengerjakan tugas kelas tanpa mengejek.',
        'Tetap bersikap sopan dan saling menghormati walau teman memiliki hobi atau suku berbeda.'
      ]
    },
    miskonsepsi: [
      {
        myth: 'Lingkungan pertama seorang anak adalah sekolah.',
        truth: 'Lingkungan pertama seorang anak adalah keluarga.',
        why: 'Anak pertama kali diasuh, dididik, dan mengenal nilai kehidupan di rumah bersama ayah dan ibu sebelum masuk usia sekolah.'
      },
      {
        myth: 'Berteman sebaiknya hanya dengan anak yang sukunya atau hobinya sama.',
        truth: 'Anak Indonesia mau berteman dengan siapa saja tanpa membeda-bedakan.',
        why: 'Memilih-milih teman membuat suasana tidak rukun, sedangkan berteman dengan semua orang menumbuhkan persatuan.'
      }
    ],
    aktivitasMini: {
      prompt: 'Pilihlah kartu sikap yang menunjukkan hidup rukun dengan keluarga dan teman!',
      cards: [
        {
          label: 'Bergantian memakai mainan saat bermain bersama',
          isCorrect: true,
          feedback: 'Benar! Berbagi dan bergantian menunjukkan sikap saling menghargai.'
        },
        {
          label: 'Mengejek logat bahasa teman dari daerah lain',
          isCorrect: false,
          feedback: 'Kurang tepat. Mengejek perbedaan dapat melukai perasaan teman dan merusak persatuan.'
        },
        {
          label: 'Membantu ibu dan ayah merapikan rumah bersama',
          isCorrect: true,
          feedback: 'Tepat sekali! Saling membantu adalah ciri hidup rukun di keluarga.'
        }
      ]
    },
    latihanFormatif: [
      {
        id: 'f11-1',
        question: 'Lingkungan pertama seorang anak dalam mengenal kehidupan dan kasih sayang adalah ....',
        options: ['sekolah', 'keluarga', 'pasar', 'kantor'],
        correctIndex: 1,
        explanationCorrect: 'Tepat! Keluarga adalah lingkungan pertama anak sebelum mengenal sekolah dan masyarakat.',
        explanationWrong: 'Hati-hati! Sekolah adalah lingkungan kedua. Lingkungan pertama seorang anak adalah keluarga.'
      },
      {
        id: 'f11-2',
        question: 'Saat bermain bersama teman yang berbeda suku, Andi mau berbagi mainan dan tidak memilih-milih teman. Sikap Andi mencerminkan nilai ....',
        options: ['persatuan dan kebersamaan', 'kemalasan', 'keegoisan', 'permusuhan'],
        correctIndex: 0,
        explanationCorrect: 'Benar! Tidak membeda-bedakan teman dan mau berbagi adalah wujud persatuan dan kebersamaan.',
        explanationWrong: 'Belum tepat. Mau berbagi dan berteman dengan siapa saja mencerminkan nilai persatuan dan kebersamaan.'
      }
    ],
    penerapanKontekstual: {
      literasiPrompt: 'Tuliskan secara singkat di Portofolio: siapa saja anggota keluargamu di rumah dan 1 kegiatan kerja sama yang paling kamu sukai bersama mereka.',
      numerasiPrompt: 'Hitung jumlah anggota keluargamu di rumah ditambah 3 teman dekatmu di kelas. Berapa jumlah seluruhnya? Setiap orang unik dan berharga!'
    },
    refleksi: [
      'Apakah aku sudah mau berteman dengan siapa saja tanpa membeda-bedakan?',
      'Apakah aku sudah membantu dan bersikap rukun dengan anggota keluargaku?'
    ],
    rangkuman: [
      'Keluarga adalah lingkungan pertama anak; anggota keluarga inti meliputi ayah, ibu, kakak, dan adik.',
      'Teman di sekolah beragam suku, bahasa, agama, dan hobi.',
      'Menghargai perbedaan, berbagi, dan gotong royong membuat suasana menjadi damai, aman, dan nyaman.'
    ],
    remedialTasks: [
      'Sebutkan siapa saja anggota keluarga inti di rumahmu.',
      'Tuliskan 2 contoh sikap rukun yang bisa kamu lakukan hari ini bersama teman.'
    ],
    pengayaanTasks: [
      'Jelaskan mengapa keberagaman suku dan budaya di kelas justru membuat kegiatan belajar lebih seru dan kaya.'
    ]
  },
  {
    iktpId: 'iktp121',
    babId: 'bab1',
    subbabCode: 'Subbab 1.2',
    title: 'Tempat Tinggalku Bagian dari NKRI',
    iktpCode: 'IKTP 1.2.1',
    durationMinutes: 14,
    apersepsi: {
      hookQuestion: 'Bagaimana cara kamu menunjukkan letak rumah atau sekolahmu kepada teman baru agar tidak tersesat?',
      storyIntro:
        'Kita dapat menggunakan denah dan arah mata angin untuk mengenali tempat tinggal kita. Lingkungan rumah, sekolah, desa, kota, hingga provinsi tempat kita tinggal semuanya adalah bagian dari NKRI.'
    },
    tujuan: [
      'Membaca denah lingkungan sederhana menggunakan nama jalan dan arah mata angin.',
      'Mengenal keragaman suku bangsa di Indonesia (contoh: suku di Sulawesi dan Bali).',
      'Memahami bahwa lingkungan tempat tinggal merupakan bagian tidak terpisahkan dari NKRI.'
    ],
    prasyarat: 'Kamu mengetahui arah depan, belakang, kiri, dan kanan serta nama desa/kota tempat tinggalmu.',
    konsepSegmen: [
      {
        heading: 'Membaca Denah Lingkungan dan Arah Mata Angin',
        body: 'Denah adalah gambar yang menunjukkan letak suatu tempat atau bangunan secara sederhana. Pada denah Kampung Kenanga di modul, terdapat Jalan Melati di sebelah utara, Jalan Kenanga di selatan, Jalan Anggrek di barat, dan Jalan Dahlia di timur. Kita bisa melihat letak Masjid di Jalan Kenanga, Gereja di dekat Jalan Dahlia, serta Taman Kenanga, SD Nusantara, dan Pos Ronda.',
        keyPoint: 'Denah memakai nama jalan, simbol bangunan, dan kompas arah mata angin (Utara, Selatan, Timur, Barat).',
        sourceTag: 'Lampiran Modul'
      },
      {
        heading: 'Keragaman Suku Bangsa Nusantara',
        body: 'Indonesia memiliki banyak pulau dan suku bangsa. Contoh dari modul: Suku Bugis, Buton, Toraja, Makassar, Tomini, Minahasa, dan Kulawi berasal dari Pulau Sulawesi. Sementara pakaian adat berkebaya dan udeng/hiasan kepala khas berasal dari Suku Bali. Walaupun berbeda-beda, kita tetap satu bangsa.',
        keyPoint: 'Suku Bugis, Toraja, Minahasa, Makassar berasal dari Pulau Sulawesi; semuanya satu bangsa Indonesia.',
        sourceTag: 'Lampiran Modul'
      },
      {
        heading: 'Tempat Tinggalku Bagian dari NKRI',
        body: 'NKRI adalah singkatan dari Negara Kesatuan Republik Indonesia. Wilayah NKRI meliputi desa, kelurahan, kecamatan, kota/kabupaten, hingga provinsi di seluruh Indonesia. Menjaga kebersihan lingkungan tempat tinggal dan merawat fasilitas umum adalah tanggung jawab semua warga sebagai bentuk cinta tanah air.',
        keyPoint: 'Desa, sekolah, dan lingkungan rumah kita merupakan bagian tak terpisahkan dari NKRI.',
        sourceTag: 'Lampiran Modul'
      }
    ],
    contohKonkret: {
      title: 'Mengenal Lingkungan Kampung Kenanga & Cinta NKRI',
      description: 'Hubungan antara denah tempat tinggal dan sikap cinta tanah air:',
      items: [
        'Masjid dan Gereja berdiri rukun di lingkungan yang sama, menandakan toleransi warga.',
        'Taman Kenanga dan Pos Ronda adalah fasilitas umum yang dijaga bersama lewat kerja bakti.',
        'Menjaga kebersihan halaman rumah dan selokan adalah tanggung jawab semua warga.',
        'Memakai produk lokal, rukun dengan tetangga, dan merawat fasilitas umum mencerminkan cinta NKRI.'
      ]
    },
    miskonsepsi: [
      {
        myth: 'Menjaga kebersihan lingkungan hanya tugas ketua RT atau petugas kebersihan saja.',
        truth: 'Menjaga kebersihan lingkungan adalah tanggung jawab semua warga.',
        why: 'Semua warga ikut merasakan lingkungan yang bersih, sehat, dan nyaman.'
      },
      {
        myth: 'NKRI hanyalah ibu kota negara, bukan desa atau rumah kita.',
        truth: 'Seluruh wilayah dari desa, kota, hingga provinsi adalah bagian dari NKRI.',
        why: 'Negara Kesatuan Republik Indonesia tersusun atas seluruh daerah tempat tinggal kita semua.'
      }
    ],
    aktivitasMini: {
      prompt: 'Uji pemahaman denah dan NKRI! Klik pernyataan yang benar:',
      cards: [
        {
          label: 'NKRI adalah singkatan dari Negara Kesatuan Republik Indonesia',
          isCorrect: true,
          feedback: 'Betul sekali! Ingat baik-baik kepanjangan NKRI.'
        },
        {
          label: 'Suku Bugis, Toraja, dan Minahasa berasal dari Pulau Sumatra',
          isCorrect: false,
          feedback: 'Kurang tepat. Suku Bugis, Buton, Toraja, Makassar, Tomini, Minahasa, dan Kulawi berasal dari Pulau Sulawesi.'
        },
        {
          label: 'Kerja bakti membersihkan jalan kampung bertujuan menjaga lingkungan tetap sehat',
          isCorrect: true,
          feedback: 'Benar! Lingkungan yang bersih dan rapi membuat warga hidup nyaman.'
        }
      ]
    },
    latihanFormatif: [
      {
        id: 'f12-1',
        question: 'Pada denah di buku modul halaman 27, bangunan Masjid terletak di ....',
        options: ['Jalan Melati', 'Jalan Kenanga', 'Jalan Anggrek', 'Jalan Dahlia'],
        correctIndex: 1,
        explanationCorrect: 'Hebat! Pada denah Kampung Kenanga, Masjid berada tepat di pinggir Jalan Kenanga.',
        explanationWrong: 'Ayo lihat lagi di Lab Virtual Denah! Masjid menghadap ke Jalan Kenanga.'
      },
      {
        id: 'f12-2',
        question: 'Menjaga kebersihan lingkungan tempat tinggal merupakan tanggung jawab ....',
        options: ['ketua RT saja', 'orang tua saja', 'guru saja', 'semua warga'],
        correctIndex: 3,
        explanationCorrect: 'Benar! Kebersihan lingkungan adalah tanggung jawab bersama seluruh warga.',
        explanationWrong: 'Belum tepat. Semua warga—termasuk anak-anak—ikut bertanggung jawab menjaga kebersihan lingkungan.'
      }
    ],
    penerapanKontekstual: {
      literasiPrompt: 'Coba buka menu Lab & Game lalu jelajahi Denah Kampung Kenanga untuk menemukan posisi SD Nusantara dan Pos Ronda.',
      numerasiPrompt: 'Pada denah Kampung Kenanga terdapat 4 jalan utama dan 5 bangunan umum (Masjid, Gereja, Taman Kenanga, SD Nusantara, Pos Ronda). Berapa jumlah rumah warga pada denah jika ada 4 rumah di Jalan Melati dan 2 rumah di samping Masjid?'
    },
    refleksi: [
      'Sudahkah aku mengenal letak bangunan penting di sekitar rumahku?',
      'Bagaimana caraku menjaga kebersihan lingkungan sebagai anak Indonesia?'
    ],
    rangkuman: [
      'Denah membantu kita mengetahui letak rumah, sekolah, tempat ibadah, dan jalan dengan bantuan arah mata angin.',
      'Indonesia memiliki beragam suku bangsa, seperti suku-suku di Pulau Sulawesi dan Suku Bali.',
      'Lingkungan tempat tinggal kita (rumah, desa, kota, provinsi) adalah bagian dari Negara Kesatuan Republik Indonesia (NKRI).'
    ],
    remedialTasks: [
      'Tuliskan kepanjangan NKRI dengan benar.',
      'Sebutkan 4 arah mata angin utama (Utara, Selatan, Timur, Barat) sambil menunjuk arah di rumahmu.'
    ],
    pengayaanTasks: [
      'Gambarlah denah sederhana rute dari rumahmu menuju SD Negeri Pagebarang 01 di buku tulismu.'
    ]
  },
  {
    iktpId: 'iktp211',
    babId: 'bab2',
    subbabCode: 'Subbab 2.1',
    title: 'Aturan Sekolahku',
    iktpCode: 'IKTP 2.1.1',
    durationMinutes: 12,
    apersepsi: {
      hookQuestion: 'Bayangkan apa yang terjadi jika di sekolah tidak ada jam masuk dan semua siswa berlari di koridor saat teman lain belajar?',
      storyIntro:
        'Aturan dibuat bukan untuk menakut-nakuti siswa, melainkan agar kegiatan belajar berjalan tertib, aman, dan nyaman bagi semua warga sekolah.'
    },
    tujuan: [
      'Menjelaskan tujuan utama dibuatnya aturan di sekolah.',
      'Memberikan contoh aturan sekolah (datang tepat waktu, seragam rapi, upacara Senin, piket kelas).',
      'Menunjukkan sikap disiplin serta berani bertanggung jawab menerima konsekuensi jika melanggar.'
    ],
    prasyarat: 'Kamu sudah terbiasa mengikuti tata tertib kelas 3 di SD Negeri Pagebarang 01.',
    konsepSegmen: [
      {
        heading: 'Apa Itu Aturan dan Mengapa Penting?',
        body: 'Aturan adalah petunjuk atau tata tertib yang harus dipatuhi bersama agar kehidupan menjadi tertib, aman, dan teratur. Tujuan utama aturan di sekolah bukanlah untuk menghukum atau membatasi siswa, melainkan menciptakan ketertiban dan kelancaran belajar.',
        keyPoint: 'Aturan dibuat agar kehidupan menjadi tertib, aman, dan kegiatan belajar berjalan lancar.',
        sourceTag: 'Lampiran Modul'
      },
      {
        heading: 'Contoh Aturan di Sekolah',
        body: 'Setiap pagi seperti cerita Andi di modul, siswa berangkat tepat waktu dan memakai seragam rapi. Saat bel masuk berbunyi, semua siswa segera masuk kelas dan duduk rapi. Setiap hari Senin mengikuti upacara bendera dengan tertib. Bila mendapat jadwal piket kelas, siswa datang lebih awal untuk membersihkan kelas.',
        keyPoint: 'Datang tepat waktu, seragam rapi, upacara Senin, dan piket lebih awal adalah aturan sekolah.',
        sourceTag: 'Lampiran Modul'
      },
      {
        heading: 'Disiplin dan Berani Bertanggung Jawab',
        body: 'Mematuhi aturan menunjukkan sikap disiplin dan tanggung jawab. Aturan sekolah berlaku untuk semua warga sekolah (siswa, guru, kepala sekolah), bukan siswa tertentu saja. Jika tidak sengaja melanggar aturan—misalnya pulang sebelum bel atau terlambat—kita harus jujur, tidak berbohong atau menyalahkan teman, dan berani menerima konsekuensi.',
        keyPoint: 'Jika melanggar aturan, bersikaplah jujur dan berani menerima konsekuensi.',
        sourceTag: 'Lampiran Modul'
      }
    ],
    contohKonkret: {
      title: 'Kebiasaan Patuh Aturan Ala Siswa Teladan',
      description: 'Perilaku sehari-hari yang sesuai dengan tata tertib sekolah:',
      items: [
        'Berangkat sekolah lebih awal saat mendapat giliran piket kelas.',
        'Duduk rapi dan menyimak guru ketika pelajaran dimulai setelah bel masuk.',
        'Tidak berlari-larian di koridor sekolah agar tidak menabrak teman.',
        'Mengaku jujur kepada guru jika lupa mengerjakan PR atau datang terlambat.'
      ]
    },
    miskonsepsi: [
      {
        myth: 'Aturan sekolah dibuat supaya siswa takut dan sering dihukum.',
        truth: 'Aturan sekolah dibuat untuk menciptakan ketertiban, keamanan, dan kenyamanan belajar.',
        why: 'Konsekuensi diberikan untuk mendidik agar disiplin, bukan untuk menakut-nakuti.'
      },
      {
        myth: 'Jika melanggar aturan, lebih baik diam atau menyalahkan teman agar tidak dimarahi.',
        truth: 'Sikap yang tepat saat melanggar aturan adalah jujur dan berani bertanggung jawab.',
        why: 'Jujur dan menerima konsekuensi membantu kita memperbaiki diri.'
      }
    ],
    aktivitasMini: {
      prompt: 'Pilihlah tindakan yang menunjukkan kepatuhan pada aturan sekolah!',
      cards: [
        {
          label: 'Mengikuti upacara hari Senin dengan tertib dan seragam rapi',
          isCorrect: true,
          feedback: 'Benar! Ini adalah aturan wajib di lingkungan sekolah.'
        },
        {
          label: 'Pulang sekolah sebelum bel pulang berbunyi tanpa izin',
          isCorrect: false,
          feedback: 'Tidak tepat. Pulang sebelum waktunya tanpa izin termasuk melanggar aturan sekolah.'
        },
        {
          label: 'Datang lebih awal saat mendapat jadwal piket kelas',
          isCorrect: true,
          feedback: 'Hebat! Piket berjalan lancar sehingga kelas siap dipakai belajar.'
        }
      ]
    },
    latihanFormatif: [
      {
        id: 'f21-1',
        question: 'Tujuan utama adanya aturan di sekolah adalah ....',
        options: ['membuat siswa takut', 'menciptakan ketertiban', 'menghukum siswa', 'membatasi teman'],
        correctIndex: 1,
        explanationCorrect: 'Tepat sekali! Aturan dibuat untuk menciptakan ketertiban dan kenyamanan bersama.',
        explanationWrong: 'Ingat ya, aturan tidak dibuat untuk menakut-nakuti, melainkan untuk menciptakan ketertiban.'
      },
      {
        id: 'f21-2',
        question: 'Jika kita tidak sengaja melanggar aturan sekolah, sikap yang paling tepat adalah ....',
        options: ['menyalahkan teman', 'berbohong kepada guru', 'berani menerima konsekuensi', 'pulang diam-diam'],
        correctIndex: 2,
        explanationCorrect: 'Bagus! Mengakui kesalahan dan menerima konsekuensi menunjukkan sikap tanggung jawab.',
        explanationWrong: 'Berbohong atau menyalahkan teman bukanlah sikap anak Pancasila. Kita harus berani bertanggung jawab.'
      }
    ],
    penerapanKontekstual: {
      literasiPrompt: 'Bacalah kembali cerita Andi di hal. 56: Andi berangkat tepat waktu, berseragam rapi, dan tidak berlari di koridor. Nilai Pancasila apa yang terlihat?',
      numerasiPrompt: 'Bel masuk berbunyi pukul 07.00. Jika siswa piket datang 15 menit lebih awal, pukul berapa siswa piket harus tiba di sekolah? (Jawaban: 06.45).'
    },
    refleksi: [
      'Aturan sekolah mana yang sudah rutin aku patuhi minggu ini?',
      'Bagaimana sikapku jika ada teman yang lupa menaati aturan kelas?'
    ],
    rangkuman: [
      'Aturan sekolah dibuat agar kegiatan belajar berjalan tertib, aman, dan nyaman.',
      'Aturan berlaku bagi semua warga sekolah.',
      'Patuh aturan mencerminkan sikap disiplin; melanggar aturan disikapi dengan berani bertanggung jawab.'
    ],
    remedialTasks: [
      'Tuliskan kembali pengertian aturan dengan bahasamu sendiri.',
      'Sebutkan 3 contoh aturan yang ada di SD Negeri Pagebarang 01.'
    ],
    pengayaanTasks: [
      'Bagaimana cara menasihati teman dengan sopan jika ia berlari di koridor kelas?'
    ]
  },
  {
    iktpId: 'iktp221',
    babId: 'bab2',
    subbabCode: 'Subbab 2.2',
    title: 'Kesepakatan Sekolahku',
    iktpCode: 'IKTP 2.2.1',
    durationMinutes: 12,
    apersepsi: {
      hookQuestion: 'Pernahkah kelasmu berdiskusi bersama Bu Guru atau Pak Guru untuk menentukan aturan piket atau kebersihan kelas?',
      storyIntro:
        'Berbeda dengan perintah satu arah, kesepakatan kelas dibuat bersama-sama lewat musyawarah sehingga semua siswa merasa adil dan senang melaksanakannya.'
    },
    tujuan: [
      'Menjelaskan bahwa kesepakatan sekolah dibuat melalui musyawarah bersama.',
      'Mempraktikkan cara menyampaikan pendapat yang sopan, bergantian, dan menghargai pendapat teman.',
      'Melaksanakan kesepakatan kelas untuk menjaga keadilan, ketertiban, dan kenyamanan.'
    ],
    prasyarat: 'Kamu pernah mengikuti diskusi kelompok atau pemilihan pengurus kelas.',
    konsepSegmen: [
      {
        heading: 'Kesepakatan Dibuat Melalui Musyawarah',
        body: 'Kesepakatan sekolah atau kesepakatan kelas adalah aturan bersama yang disetujui oleh siswa dan guru. Kesepakatan sebaiknya dibuat melalui musyawarah (diskusi bersama), bukan melalui paksaan, ancaman, atau perintah sepihak.',
        keyPoint: 'Kesepakatan sekolah dibuat bersama-sama melalui musyawarah.',
        sourceTag: 'Lampiran Modul'
      },
      {
        heading: 'Cara Menyampaikan Pendapat saat Musyawarah',
        body: 'Saat bermusyawarah di kelas, setiap siswa boleh mengusulkan ide. Kita harus berbicara dengan bahasa yang sopan, bergantian (tidak memotong pembicaraan teman), tidak memaksa kehendak, dan menghargai pendapat orang lain.',
        keyPoint: 'Saat musyawarah kita harus sopan, bergantian, dan menghargai pendapat teman.',
        sourceTag: 'Lampiran Modul'
      },
      {
        heading: 'Tujuan dan Pelaksanaan Kesepakatan',
        body: 'Kesepakatan kelas dibuat demi ketertiban, kenyamanan, dan keadilan bagi seluruh warga kelas. Contohnya: kesepakatan menjaga kebersihan kelas dengan membersihkan kelas bersama-sama, mengerjakan tugas tepat waktu, dan tidak berbicara keras saat guru menjelaskan.',
        keyPoint: 'Kesepakatan kelas bertujuan mewujudkan ketertiban, kenyamanan, dan keadilan bersama.',
        sourceTag: 'Lampiran Modul'
      }
    ],
    contohKonkret: {
      title: 'Contoh Kesepakatan Kelas 3',
      description: 'Hal-hal yang biasa disepakati bersama di kelas:',
      items: [
        'Membersihkan ruang kelas bersama-sama sesuai jadwal piket yang disetujui.',
        'Mengangkat tangan dan menunggu giliran sebelum berbicara saat diskusi.',
        'Mengerjakan dan mengumpulkan tugas tepat waktu.',
        'Tidak berlari di koridor saat jam istirahat agar tidak ada yang terjatuh.'
      ]
    },
    miskonsepsi: [
      {
        myth: 'Kesepakatan kelas dibuat oleh ketua kelas sendirian tanpa bertanya kepada teman lain.',
        truth: 'Kesepakatan kelas dibuat bersama-sama melalui musyawarah.',
        why: 'Jika dibuat bersama, semua siswa merasa pendapatnya dihargai dan lebih bersemangat menaatinya.'
      },
      {
        myth: 'Kesepakatan dibuat agar siswa bebas melakukan apa saja tanpa aturan.',
        truth: 'Kesepakatan dibuat untuk ketertiban, keadilan, dan kenyamanan bersama.',
        why: 'Kebebasan tanpa aturan justru mengganggu hak teman lain untuk belajar nyaman.'
      }
    ],
    aktivitasMini: {
      prompt: 'Pilih sikap yang tepat saat kelas sedang bermusyawarah membuat kesepakatan!',
      cards: [
        {
          label: 'Mengangkat tangan dan mendengarkan pendapat teman hingga selesai',
          isCorrect: true,
          feedback: 'Benar! Bergantian dan menghargai pendapat adalah inti musyawarah.'
        },
        {
          label: 'Memaksa semua teman setuju hanya dengan usulan kita sendiri',
          isCorrect: false,
          feedback: 'Kurang tepat. Memaksa kehendak bertentangan dengan nilai musyawarah Pancasila.'
        },
        {
          label: 'Ikut melaksanakan hasil kesepakatan walaupun usul kita tidak terpilih',
          isCorrect: true,
          feedback: 'Luar biasa! Itu tanda anak Indonesia yang lapang dada dan adil.'
        }
      ]
    },
    latihanFormatif: [
      {
        id: 'f22-1',
        question: 'Kesepakatan kelas sebaiknya dibuat melalui ....',
        options: ['paksaan', 'perintah sepihak', 'musyawarah', 'ancaman'],
        correctIndex: 2,
        explanationCorrect: 'Benar! Musyawarah membuat semua warga kelas terlibat dan sepakat dengan adil.',
        explanationWrong: 'Bukan paksaan atau sepihak ya. Kesepakatan dibuat bersama lewat musyawarah.'
      },
      {
        id: 'f22-2',
        question: 'Siswa dan guru sepakat menjaga kebersihan kelas. Sikap yang sesuai dengan kesepakatan tersebut adalah ....',
        options: ['membiarkan kelas kotor', 'membersihkan kelas bersama-sama', 'meninggalkan kelas saat piket', 'membuang sampah sembarangan'],
        correctIndex: 1,
        explanationCorrect: 'Tepat! Membersihkan kelas bersama-sama mewujudkan kesepakatan kebersihan.',
        explanationWrong: 'Yuk patuhi kesepakatan! Caranya dengan membersihkan kelas bersama-sama.'
      }
    ],
    penerapanKontekstual: {
      literasiPrompt: 'Coba lihat menu Lab & Game -> Flowchart Interaktif untuk melihat langkah demi langkah musyawarah kelas!',
      numerasiPrompt: 'Di kelas 3 terdapat 24 siswa. Saat voting musyawarah jadwal piket, 18 siswa memilih opsi A dan sisanya memilih opsi B. Berapa siswa yang memilih opsi B?'
    },
    refleksi: [
      'Apakah aku sudah mendengarkan pendapat teman dengan sopan saat berdiskusi?',
      'Apakah aku menaati kesepakatan kelas meski tidak ada guru yang melihat?'
    ],
    rangkuman: [
      'Kesepakatan sekolah dibuat bersama melalui musyawarah untuk keadilan, kenyamanan, dan ketertiban.',
      'Saat musyawarah, sampaikan pendapat dengan sopan, bergantian, dan hargai pendapat teman.',
      'Setelah disepakati, semua warga sekolah wajib melaksanakannya.'
    ],
    remedialTasks: [
      'Tuliskan 2 kata kunci tentang cara membuat kesepakatan kelas (Musyawarah & Bersama).',
      'Sebutkan 2 aturan sopan saat teman sedang berbicara di diskusi kelas.'
    ],
    pengayaanTasks: [
      'Rancang 3 usulan kesepakatan kelas yang membuat kelasmu semakin nyaman dan bersih.'
    ]
  },
  {
    iktpId: 'iktp231',
    babId: 'bab2',
    subbabCode: 'Subbab 2.3',
    title: 'Hak dan Kewajibanku di Rumah',
    iktpCode: 'IKTP 2.3.1',
    durationMinutes: 12,
    apersepsi: {
      hookQuestion: 'Apa saja kebaikan yang kamu terima dari ayah dan ibu setiap hari, dan apa tugas yang kamu lakukan untuk membalasnya?',
      storyIntro:
        'Di rumah, kamu menerima kasih sayang, makanan bergizi, dan tempat tinggal yang aman. Itulah hakmu. Sebagai anak, kamu juga punya tugas membantu orang tua dan menghormati mereka. Itulah kewajibanmu.'
    },
    tujuan: [
      'Membedakan pengertian hak dan kewajiban secara sederhana.',
      'Menyebutkan contoh hak anak di rumah dan kewajiban anak di rumah.',
      'Membiasakan melaksanakan kewajiban sebelum menuntut hak agar hidup seimbang.'
    ],
    prasyarat: 'Kamu mengetahui tugas-tugas harianmu di rumah seperti merapikan tempat tidur atau belajar.',
    konsepSegmen: [
      {
        heading: 'Apa Bedanya Hak dan Kewajiban?',
        body: 'Hak adalah sesuatu yang harus kita terima atau peroleh. Kewajiban adalah sesuatu yang harus kita lakukan dengan penuh tanggung jawab. Hak dan kewajiban tidak dapat dipisahkan: keduanya saling berkaitan, saling melengkapi, dan harus dilaksanakan secara seimbang.',
        keyPoint: 'Hak = sesuatu yang kita terima; Kewajiban = sesuatu yang harus kita lakukan secara seimbang.',
        sourceTag: 'Kurikulum Merdeka (Pelengkap)'
      },
      {
        heading: 'Hak Anak di Rumah',
        body: 'Berdasarkan soal-soal pada modul, hak anak di rumah meliputi: mendapatkan kasih sayang dan perhatian orang tua, memperoleh makan dan minum, mendapat perlindungan agar merasa aman, serta mendapat waktu belajar dan bermain yang wajar.',
        keyPoint: 'Hak di rumah: kasih sayang, perhatian, makan/minum, perlindungan, dan bermain.',
        sourceTag: 'Lampiran Modul'
      },
      {
        heading: 'Kewajiban Anak di Rumah',
        body: 'Kewajiban anak di rumah meliputi: membantu orang tua (seperti membantu pekerjaan rumah, menyapu halaman, merapikan buku), patuh dan menghormati orang tua, menjaga kebersihan rumah, serta belajar sesuai jadwal. Jika kewajiban dilaksanakan dengan baik, hak kita pun akan terpenuhi dengan baik!',
        keyPoint: 'Melaksanakan kewajiban terlebih dahulu membuat hak kita terpenuhi secara seimbang.',
        sourceTag: 'Lampiran Modul'
      }
    ],
    contohKonkret: {
      title: 'Keseimbangan Hak dan Kewajiban di Rumah',
      description: 'Pasangan nyata antara kewajiban yang dilakukan dan hak yang diperoleh:',
      items: [
        'Kewajiban membantu menyapu & merapikan kamar -> Hak tinggal di rumah yang bersih dan nyaman.',
        'Kewajiban belajar sesuai jadwal -> Hak mendapat waktu bermain setelah tugas selesai.',
        'Kewajiban menghormati dan patuh pada nasihat orang tua -> Hak memperoleh kasih sayang dan perlindungan.'
      ]
    },
    miskonsepsi: [
      {
        myth: 'Anak berhak memerintah orang tua atau menuntut hadiah tanpa membantu di rumah.',
        truth: 'Memerintah orang tua bukan hak anak; anak wajib menghormati orang tua dan mendahulukan kewajiban.',
        why: 'Hak dan kewajiban harus seimbang. Dengan membantu orang tua, suasana keluarga menjadi harmonis.'
      },
      {
        myth: 'Bermain sepanjang hari tanpa belajar adalah hak anak.',
        truth: 'Anak berhak bermain secukupnya, tetapi tetap memiliki kewajiban belajar dan membantu orang tua.',
        why: 'Bermain tanpa batas waktu dapat membuat tugas sekolah dan kebersihan rumah terabaikan.'
      }
    ],
    aktivitasMini: {
      prompt: 'Kelompokkan contoh berikut: manakah yang merupakan KEWAJIBAN anak di rumah?',
      cards: [
        {
          label: 'Membantu orang tua merapikan meja dan menyapu halaman',
          isCorrect: true,
          feedback: 'Betul! Membantu orang tua adalah kewajiban anak yang baik di rumah.'
        },
        {
          label: 'Mendapatkan kasih sayang dan perlindungan dari ayah dan ibu',
          isCorrect: false,
          feedback: 'Itu adalah HAK yang diterima anak di rumah, bukan kewajiban.'
        },
        {
          label: 'Belajar sesuai jadwal di rumah dengan tertib',
          isCorrect: true,
          feedback: 'Tepat! Belajar dengan rajin adalah kewajiban seorang pelajar di rumah.'
        }
      ]
    },
    latihanFormatif: [
      {
        id: 'f23-1',
        question: 'Berikut ini yang merupakan HAK anak di rumah adalah ....',
        options: ['membantu orang tua', 'mendapatkan kasih sayang', 'membersihkan halaman', 'menyapu kamar'],
        correctIndex: 1,
        explanationCorrect: 'Benar! Mendapatkan kasih sayang adalah hak yang diterima anak, sedangkan membantu dan menyapu adalah kewajiban.',
        explanationWrong: 'Hati-hati membedakan hak dan kewajiban! Membantu dan membersihkan halaman adalah kewajiban; kasih sayang adalah hak.'
      },
      {
        id: 'f23-2',
        question: 'Hubungan antara hak dan kewajiban yang benar adalah ....',
        options: ['dapat dipisahkan', 'tidak penting', 'harus seimbang dan saling melengkapi', 'hak selalu didahulukan tanpa kewajiban'],
        correctIndex: 2,
        explanationCorrect: 'Tepat sekali! Hak dan kewajiban saling berkaitan dan harus dilakukan secara seimbang.',
        explanationWrong: 'Hak dan kewajiban tidak boleh dipisahkan; keduanya harus dilaksanakan secara seimbang.'
      }
    ],
    penerapanKontekstual: {
      literasiPrompt: 'Perhatikan cerita Andi di hal. 56: di rumah Andi membantu orang tua dan belajar sesuai jadwal. Coba uji keseimbangan di Lab Virtual Timbangan Hak & Kewajiban!',
      numerasiPrompt: 'Siti belajar di rumah selama 45 menit dan membantu ibu selama 15 menit. Berapa menit total waktu kewajiban yang dilakukan Siti sebelum ia bermain?'
    },
    refleksi: [
      'Apakah aku sudah melakukan kewajiban di rumah sebelum meminta hak bermain?',
      'Bagaimana perasaanku saat membantu ayah dan ibu di rumah?'
    ],
    rangkuman: [
      'Hak adalah sesuatu yang diterima; kewajiban adalah sesuatu yang harus dilakukan.',
      'Hak anak di rumah: kasih sayang, perhatian, makan/minum, perlindungan, dan bermain.',
      'Kewajiban anak di rumah: membantu orang tua, menghormati orang tua, menjaga kebersihan, dan belajar.'
    ],
    remedialTasks: [
      'Tuliskan perbedaan singkat antara hak dan kewajiban.',
      'Sebutkan 2 hakmu di rumah dan 2 kewajibanmu di rumah.'
    ],
    pengayaanTasks: [
      'Ceritakan bagaimana caramu menyusun jadwal harian di rumah agar waktu belajar, membantu orang tua, dan bermain tetap seimbang.'
    ]
  },
  {
    iktpId: 'iktp241',
    babId: 'bab2',
    subbabCode: 'Subbab 2.4',
    title: 'Hak dan Kewajibanku di Sekolah',
    iktpCode: 'IKTP 2.4.1',
    durationMinutes: 14,
    apersepsi: {
      hookQuestion: 'Saat jam istirahat, kamu boleh membaca di perpustakaan, makan di kantin, atau bermain di taman sekolah. Setelah itu, apa kewajibanmu?',
      storyIntro:
        'Di sekolah, semua siswa memiliki hak untuk belajar dengan nyaman dan menggunakan fasilitas sekolah. Agar fasilitas itu tetap awet dan kelas tetap nyaman, setiap siswa wajib menjaganya.'
    },
    tujuan: [
      'Menyebutkan hak siswa di sekolah termasuk mendapat bantuan fasilitas belajar dan menggunakan jam istirahat.',
      'Menyebutkan kewajiban siswa di sekolah (belajar rajin, menjaga kebersihan, menaati tata tertib, menghormati guru).',
      'Menjelaskan cara menyampaikan pendapat dengan sopan apabila hak belum terpenuhi.'
    ],
    prasyarat: 'Kamu sudah memahami perbedaan hak dan kewajiban pada unit sebelumnya.',
    konsepSegmen: [
      {
        heading: 'Hak Siswa di Sekolah (Sumber Langsung Hal. 54 & 57–58)',
        body: 'Setiap siswa berhak belajar dengan nyaman, mendapatkan pelajaran dan bimbingan guru, serta menggunakan fasilitas sekolah bersama-sama dengan guru. Di modul halaman 54 dijelaskan dua hak penting lainnya: (d) mendapat bantuan fasilitas belajar (peralatan sekolah, beasiswa, atau bantuan pemerintah sesuai syarat untuk mencerdaskan kehidupan bangsa), dan (e) menggunakan jam istirahat untuk kegiatan di perpustakaan, kantin, atau taman (bermain, membaca, atau makan).',
        keyPoint: 'Hak siswa: belajar nyaman, bimbingan guru, bantuan fasilitas belajar, dan menggunakan jam istirahat.',
        sourceTag: 'Lampiran Modul'
      },
      {
        heading: 'Kewajiban Siswa di Sekolah (Sumber Langsung Hal. 54–58)',
        body: 'Agar hak belajar nyaman terwujud, siswa wajib belajar dengan sungguh-sungguh, menaati tata tertib sekolah, menjaga kebersihan (seperti membuang sampah di tempat sampah), menjaga ketertiban kelas, bersikap sopan kepada guru, dan saling menghargai antarteman.',
        keyPoint: 'Kewajiban siswa: belajar rajin, menjaga kebersihan & ketertiban, sopan kepada guru, menghargai teman.',
        sourceTag: 'Lampiran Modul'
      },
      {
        heading: 'Jika Hak Belum Terpenuhi, Apa Sikap Kita?',
        body: 'Bagaimana jika suatu saat hak kita di sekolah belum terpenuhi, misalnya buku di perpustakaan habis atau meja kelas kotor? Kita tidak boleh marah-marah atau merusak barang. Sikap yang tepat adalah menyampaikan dengan sopan kepada guru, bermusyawarah, dan berdiskusi mencari solusi bersama.',
        keyPoint: 'Jika hak belum terpenuhi, sampaikan dengan sopan, bermusyawarah, dan berdiskusi.',
        sourceTag: 'Lampiran Modul'
      }
    ],
    contohKonkret: {
      title: 'Mengamati Gambar Hak & Kewajiban di Sekolah (Hal. 55)',
      description: 'Tiga gambar kegiatan siswa di modul halaman 55 beserta hak dan kewajibannya:',
      items: [
        'Membuang sampah di tempat sampah -> Hak: menggunakan fasilitas sekolah yang bersih · Kewajiban: menjaga kebersihan sekolah.',
        'Belajar tertib di kelas bersama guru -> Hak: mendapat pelajaran & bimbingan guru · Kewajiban: memperhatikan guru & menjaga ketertiban kelas.',
        'Membaca buku di perpustakaan -> Hak: memanfaatkan fasilitas perpustakaan · Kewajiban: menjaga ketenangan dan merawat buku agar tidak rusak.'
      ]
    },
    miskonsepsi: [
      {
        myth: 'Fasilitas sekolah seperti meja dan buku perpustakaan hanya boleh dipakai oleh guru atau siswa tertentu.',
        truth: 'Semua warga sekolah (siswa dan guru) berhak menggunakan fasilitas sekolah sesuai aturan.',
        why: 'Karena milik bersama, semua warga sekolah juga wajib ikut merawatnya.'
      },
      {
        myth: 'Kalau hak kita di sekolah terganggu oleh teman, kita boleh langsung membalas dengan marah.',
        truth: 'Sebaiknya kita menyampaikan dengan sopan, berdiskusi, atau melapor baik-baik kepada guru.',
        why: 'Musyawarah dan cara sopan menjaga kerukunan tetap terpelihara.'
      }
    ],
    aktivitasMini: {
      prompt: 'Cocokkan tindakan di sekolah dengan maknanya! Klik pernyataan yang merupakan HAK siswa di sekolah:',
      cards: [
        {
          label: 'Menggunakan jam istirahat untuk membaca di perpustakaan atau makan di kantin',
          isCorrect: true,
          feedback: 'Benar! Menggunakan jam istirahat adalah hak siswa yang dijelaskan di modul hal. 54.'
        },
        {
          label: 'Bersikap sopan saat berbicara dengan guru di kelas',
          isCorrect: false,
          feedback: 'Bersikap sopan kepada guru adalah KEWAJIBAN siswa, bukan hak.'
        },
        {
          label: 'Mendapat bimbingan guru dan belajar di ruang kelas yang nyaman',
          isCorrect: true,
          feedback: 'Tepat sekali! Itu adalah hak utama siswa di sekolah.'
        }
      ]
    },
    latihanFormatif: [
      {
        id: 'f24-1',
        question: 'Siapa saja yang berhak menggunakan fasilitas sekolah seperti perpustakaan dan taman sekolah?',
        options: ['Kepala sekolah saja', 'Guru saja', 'Siswa dan guru (semua warga sekolah)', 'Siswa kelas 6 saja'],
        correctIndex: 2,
        explanationCorrect: 'Betul! Siswa dan guru sebagai warga sekolah berhak menggunakan fasilitas sekolah sekaligus wajib menjaganya.',
        explanationWrong: 'Fasilitas sekolah disediakan untuk seluruh warga sekolah, baik siswa maupun guru.'
      },
      {
        id: 'f24-2',
        question: 'Rani ingin mendapatkan haknya belajar dengan nyaman di kelas. Agar hak tersebut terpenuhi, kewajiban yang harus dilakukan Rani adalah ....',
        options: ['berbicara keras saat pelajaran', 'mengganggu teman sebangku', 'menaati aturan kelas', 'tidak mengerjakan tugas'],
        correctIndex: 2,
        explanationCorrect: 'Benar! Menaati aturan kelas membuat suasana kelas tenang sehingga hak belajar nyaman terwujud.',
        explanationWrong: 'Mengganggu teman atau berbicara keras justru merusak kenyamanan belajar. Kewajiban kita adalah menaati aturan kelas.'
      }
    ],
    penerapanKontekstual: {
      literasiPrompt: 'Simulasikan tabel gambar hal. 55 di Lab Virtual Timbangan Hak & Kewajiban untuk mode Sekolah.',
      numerasiPrompt: 'Di perpustakaan kelas ada 30 buku cerita. Saat jam istirahat, 12 siswa meminjam masing-masing 1 buku. Berapa buku yang masih tersisa di rak perpustakaan?'
    },
    refleksi: [
      'Sudahkah aku membuang sampah pada tempatnya dan menjaga ketertiban selama jam sekolah?',
      'Apakah aku menggunakan jam istirahat dengan aman tanpa berlari di koridor?'
    ],
    rangkuman: [
      'Hak siswa di sekolah: belajar nyaman, bimbingan guru, bantuan fasilitas belajar, dan menggunakan jam istirahat.',
      'Kewajiban siswa di sekolah: belajar rajin, menjaga kebersihan dan ketertiban, sopan kepada guru, dan menghargai teman.',
      'Jika hak belum terpenuhi, sampaikan dengan sopan dan musyawarah.'
    ],
    remedialTasks: [
      'Sebutkan 3 tempat yang dapat dikunjungi saat jam istirahat sesuai modul halaman 54 (perpustakaan, kantin, taman).',
      'Tuliskan 2 kewajiban siswa agar kelas selalu bersih dan tertib.'
    ],
    pengayaanTasks: [
      'Buatlah cerita singkat tentang pengalamanmu mematuhi aturan di sekolah, hak yang kamu peroleh, dan manfaatnya di menu Portofolio!'
    ]
  }
];
