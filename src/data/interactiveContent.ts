import { FlowchartNode, GameScenario, TheaterEpisode } from '../types/mpi';

export const THEATER_EPISODES: TheaterEpisode[] = [
  {
    iktpId: 'iktp111',
    title: 'Cerita Rukun: Keluarga dan Teman Berbeda Suku',
    durationLabel: '4 Adegan · ~2 Menit',
    scenes: [
      {
        sceneNumber: 1,
        heading: 'Pagi Hangat Bersama Keluarga',
        narration:
          'Di rumah, Rina tinggal bersama ayah, ibu, dan kakaknya. Keluarga adalah lingkungan pertama tempat Rina belajar sopan santun, saling menyayangi, dan bekerja sama.',
        visualCaption: 'Keluarga inti: Ayah, Ibu, Kakak, dan Adik saling membantu.',
        accentColor: 'sky',
        highlightWords: ['Keluarga', 'Lingkungan Pertama', 'Saling Menyayangi']
      },
      {
        sceneNumber: 2,
        heading: 'Ayah Jawa, Ibu Kalimantan',
        narration:
          'Ayah Rina berasal dari suku Jawa, sedangkan ibunya dari Kalimantan. Di meja makan, mereka sering bercerita tentang budaya daerah masing-masing dengan penuh rasa syukur.',
        visualCaption: 'Keragaman budaya dalam keluarga memperkaya pengetahuan kita.',
        accentColor: 'emerald',
        highlightWords: ['Suku Berbeda', 'Bersyukur', 'Kekayaan Budaya']
      },
      {
        sceneNumber: 3,
        heading: 'Bermain Tanpa Memilih Teman',
        narration:
          'Saat istirahat di SD Negeri Pagebarang 01, Andi mengajak Rina dan teman barunya bermain bersama. Andi mau berbagi mainan dan tidak membeda-bedakan suku maupun hobi teman.',
        visualCaption: 'Berbagi mainan dan menghargai perbedaan menciptakan persatuan.',
        accentColor: 'amber',
        highlightWords: ['Berbagi', 'Tidak Memilih Teman', 'Persatuan']
      },
      {
        sceneNumber: 4,
        heading: 'Suasana Damai, Aman, dan Nyaman',
        narration:
          'Karena semua anak saling menghargai dan mau bekerja sama, suasana rumah dan sekolah terasa damai, aman, dan nyaman. Itulah ciri anak Indonesia yang hebat!',
        visualCaption: 'Hasil hidup rukun: Damai, Aman, dan Nyaman.',
        accentColor: 'rose',
        highlightWords: ['Hidup Rukun', 'Damai', 'Anak Indonesia']
      }
    ]
  },
  {
    iktpId: 'iktp121',
    title: 'Menjelajah Denah Kampung Kenanga & NKRI',
    durationLabel: '4 Adegan · ~2 Menit',
    scenes: [
      {
        sceneNumber: 1,
        heading: 'Membaca Denah Kampung Kenanga',
        narration:
          'Lihatlah denah Kampung Kenanga! Di bagian utara ada Jalan Melati, di selatan ada Jalan Kenanga, di barat Jalan Anggrek, dan di timur Jalan Dahlia.',
        visualCaption: 'Kompas membantu membaca arah Utara, Selatan, Timur, dan Barat.',
        accentColor: 'sky',
        highlightWords: ['Denah', 'Arah Mata Angin', 'Jalan Kenanga']
      },
      {
        sceneNumber: 2,
        heading: 'Bangunan Umum yang Rukun',
        narration:
          'Di Jalan Kenanga berdiri Masjid, Taman Kenanga, SD Nusantara, dan Pos Ronda. Tak jauh di timur dekat Jalan Dahlia berdiri Gereja. Warga beribadah dan bermain dengan rukun.',
        visualCaption: 'Masjid, Gereja, Sekolah, Taman, dan Pos Ronda dalam satu lingkungan.',
        accentColor: 'emerald',
        highlightWords: ['Masjid', 'Gereja', 'SD Nusantara']
      },
      {
        sceneNumber: 3,
        heading: 'Dari Sulawesi hingga Bali Tetap Satu',
        narration:
          'Indonesia terdiri atas ribuan pulau. Ada suku Bugis, Toraja, Minahasa, Makassar dari Sulawesi, juga suku Bali dengan pakaian adatnya yang indah. Semua berbeda tetapi satu negara.',
        visualCaption: 'Keberagaman suku dari Sabang sampai Merauke tetap bersatu.',
        accentColor: 'amber',
        highlightWords: ['Sulawesi', 'Bali', 'Bhinneka Tunggal Ika']
      },
      {
        sceneNumber: 4,
        heading: 'Rumahku Bagian dari NKRI',
        narration:
          'Desa, sekolah, kota, hingga provinsi kita merupakan bagian dari Negara Kesatuan Republik Indonesia. Menjaga kebersihan lingkungan lewat kerja bakti berarti mencintai NKRI!',
        visualCaption: 'Semua warga ikut kerja bakti menjaga lingkungan NKRI.',
        accentColor: 'rose',
        highlightWords: ['NKRI', 'Kerja Bakti', 'Cinta Tanah Air']
      }
    ]
  },
  {
    iktpId: 'iktp211',
    title: 'Pagi Tertib Andi di Sekolah',
    durationLabel: '4 Adegan · ~2 Menit',
    scenes: [
      {
        sceneNumber: 1,
        heading: 'Berangkat Tepat Waktu',
        narration:
          'Setiap pagi, Andi berangkat ke sekolah tepat waktu dengan seragam merah putih yang rapi. Saat mendapat jadwal piket kelas, Andi datang lebih awal membantu menyapu.',
        visualCaption: 'Datang lebih awal saat piket adalah wujud disiplin.',
        accentColor: 'sky',
        highlightWords: ['Tepat Waktu', 'Seragam Rapi', 'Piket Kelas']
      },
      {
        sceneNumber: 2,
        heading: 'Bel Masuk & Upacara Senin',
        narration:
          'Ketika bel masuk berbunyi, siswa segera masuk kelas dan duduk rapi. Pada hari Senin, seluruh murid mengikuti upacara bendera dengan khidmat.',
        visualCaption: 'Bel berbunyi -> masuk kelas tertib -> belajar lancar.',
        accentColor: 'emerald',
        highlightWords: ['Bel Masuk', 'Upacara Senin', 'Tertib']
      },
      {
        sceneNumber: 3,
        heading: 'Tidak Berlari di Koridor',
        narration:
          'Saat jam istirahat, Andi berjalan santai dan tidak berlari di koridor sekolah. Tujuannya agar tidak menabrak teman dan menjaga keamanan bersama.',
        visualCaption: 'Aturan sekolah melindungi keselamatan semua warga sekolah.',
        accentColor: 'amber',
        highlightWords: ['Aman', 'Koridor', 'Patuh Aturan']
      },
      {
        sceneNumber: 4,
        heading: 'Berani Bertanggung Jawab',
        narration:
          'Jika suatu hari ada siswa yang melanggar aturan, ia tidak boleh berbohong atau menyalahkan teman, melainkan jujur dan berani menerima konsekuensi.',
        visualCaption: 'Disiplin dan berani bertanggung jawab adalah karakter pelajar Pancasila.',
        accentColor: 'rose',
        highlightWords: ['Jujur', 'Konsekuensi', 'Tanggung Jawab']
      }
    ]
  },
  {
    iktpId: 'iktp221',
    title: 'Musyawarah Membuat Kesepakatan Kelas',
    durationLabel: '4 Adegan · ~2 Menit',
    scenes: [
      {
        sceneNumber: 1,
        heading: 'Munculnya Masalah di Kelas',
        narration:
          'Kelas 3 melihat sampah kertas sering berserakan setelah jam menggambar. Ibu Guru mengajak seluruh murid mencari jalan keluar bersama.',
        visualCaption: 'Masalah kelas diselesaikan bersama, bukan saling menyalahkan.',
        accentColor: 'sky',
        highlightWords: ['Masalah Bersama', 'Kelas 3', 'Solusi']
      },
      {
        sceneNumber: 2,
        heading: 'Bermusyawarah dengan Sopan',
        narration:
          'Murid-murid bermusyawarah. Setiap anak mengangkat tangan, berbicara sopan secara bergantian, dan mendengarkan pendapat teman tanpa memaksa kehendak.',
        visualCaption: 'Musyawarah: sopan, bergantian, menghargai pendapat.',
        accentColor: 'emerald',
        highlightWords: ['Musyawarah', 'Sopan', 'Bergantian']
      },
      {
        sceneNumber: 3,
        heading: 'Lahirnya Kesepakatan Kelas',
        narration:
          'Akhirnya semua setuju: setiap selesai menggambar, sisa kertas langsung dibuang ke tempat sampah dan meja dirapikan bersama. Kesepakatan lahir untuk keadilan dan kenyamanan.',
        visualCaption: 'Kesepakatan dibuat bersama bukan dengan paksaan sepihak.',
        accentColor: 'amber',
        highlightWords: ['Kesepakatan', 'Adil', 'Nyaman']
      },
      {
        sceneNumber: 4,
        heading: 'Dipatuhi Semua Warga Kelas',
        narration:
          'Karena dibuat bersama, seluruh siswa melaksanakan kesepakatan dengan gembira. Kelas menjadi bersih, tertib, dan menyenangkan untuk belajar!',
        visualCaption: 'Patuh pada kesepakatan menjaga ketertiban kelas.',
        accentColor: 'rose',
        highlightWords: ['Komitmen', 'Tertib', 'Bersama-sama']
      }
    ]
  },
  {
    iktpId: 'iktp231',
    title: 'Neraca Seimbang Hak & Kewajiban di Rumah',
    durationLabel: '4 Adegan · ~2 Menit',
    scenes: [
      {
        sceneNumber: 1,
        heading: 'Kasih Sayang Orang Tua (Hak)',
        narration:
          'Setiap hari di rumah, anak memperoleh hak berupa kasih sayang, perhatian, makanan dan minuman sehat, serta perlindungan dari ayah dan ibu.',
        visualCaption: 'Hak anak di rumah: kasih sayang, makan, perlindungan.',
        accentColor: 'sky',
        highlightWords: ['Hak Anak', 'Kasih Sayang', 'Perlindungan']
      },
      {
        sceneNumber: 2,
        heading: 'Membantu Pekerjaan Rumah (Kewajiban)',
        narration:
          'Sebagai balasannya, anak memiliki kewajiban di rumah: menghormati orang tua, membantu pekerjaan ringan seperti merapikan buku atau menyapu, dan menjaga kebersihan.',
        visualCaption: 'Kewajiban anak: membantu orang tua dan menjaga kebersihan.',
        accentColor: 'emerald',
        highlightWords: ['Kewajiban', 'Membantu Orang Tua', 'Kebersihan']
      },
      {
        sceneNumber: 3,
        heading: 'Belajar Sebelum Bermain',
        narration:
          'Sore hari, Andi mengerjakan tugas sekolah sesuai jadwal terlebih dahulu. Setelah kewajiban belajar selesai, barulah ia menikmati haknya untuk bermain.',
        visualCaption: 'Dahulukan kewajiban sebelum menuntut hak.',
        accentColor: 'amber',
        highlightWords: ['Belajar Sesuai Jadwal', 'Bermain', 'Disiplin']
      },
      {
        sceneNumber: 4,
        heading: 'Hak dan Kewajiban Harus Seimbang',
        narration:
          'Hak dan kewajiban saling berkaitan dan melengkapi seperti dua sisi timbangan. Jika kewajiban dilakukan dengan tulus, hak pun terpenuhi dengan penuh kebahagiaan.',
        visualCaption: 'Timbangan seimbang = keluarga harmonis.',
        accentColor: 'rose',
        highlightWords: ['Seimbang', 'Saling Berkaitan', 'Harmonis']
      }
    ]
  },
  {
    iktpId: 'iktp241',
    title: 'Hak Istirahat & Kewajiban Siswa di Sekolah',
    durationLabel: '4 Adegan · ~2 Menit',
    scenes: [
      {
        sceneNumber: 1,
        heading: 'Belajar Nyaman & Bimbingan Guru',
        narration:
          'Di ruang kelas yang bersih, siswa memperoleh hak belajar dengan nyaman serta mendapat bimbingan dari guru. Siswa juga berhak atas bantuan fasilitas belajar sesuai aturan.',
        visualCaption: 'Hak siswa: belajar nyaman, bimbingan guru, fasilitas belajar.',
        accentColor: 'sky',
        highlightWords: ['Belajar Nyaman', 'Bimbingan Guru', 'Fasilitas Belajar']
      },
      {
        sceneNumber: 2,
        heading: 'Menggunakan Jam Istirahat',
        narration:
          'Saat bel istirahat berbunyi, siswa berhak menggunakan waktunya di perpustakaan untuk membaca buku, di kantin untuk makan, atau bermain bersama teman di taman sekolah.',
        visualCaption: 'Jam istirahat: perpustakaan, kantin, atau taman sekolah.',
        accentColor: 'emerald',
        highlightWords: ['Jam Istirahat', 'Perpustakaan', 'Kantin & Taman']
      },
      {
        sceneNumber: 3,
        heading: 'Merawat Fasilitas Bersama',
        narration:
          'Siswa dan guru sama-sama berhak memakai fasilitas sekolah. Oleh sebab itu, siswa wajib membuang sampah pada tempatnya, merawat buku perpustakaan, dan menjaga ketertiban.',
        visualCaption: 'Semua warga sekolah wajib merawat fasilitas bersama.',
        accentColor: 'amber',
        highlightWords: ['Warga Sekolah', 'Kebersihan', 'Ketertiban']
      },
      {
        sceneNumber: 4,
        heading: 'Menyampaikan Hak dengan Sopan',
        narration:
          'Jika hak di sekolah belum terpenuhi, siswa tidak boleh marah-marah. Sampaikan dengan sopan, lalu berdiskusi dan bermusyawarah bersama guru agar semua senang.',
        visualCaption: 'Sampaikan keluhan dengan sopan melalui diskusi dan musyawarah.',
        accentColor: 'rose',
        highlightWords: ['Sopan', 'Berdiskusi', 'Musyawarah']
      }
    ]
  }
];

export const FLOWCHART_NODES: FlowchartNode[] = [
  {
    id: 'n1',
    step: 1,
    title: 'Situasi / Masalah Muncul di Kelas',
    shortRole: 'Awal Cerita',
    description:
      'Kelas terlihat berantakan setelah jam istirahat, atau ada siswa yang merasa hak belajarnya terganggu karena teman berbicara keras.',
    exampleDialogue: '"Teman-teman, kelas kita kotor dan agak berisik. Yuk kita cari solusinya bersama!"',
    nextIds: ['n2'],
    outcomeType: 'proses'
  },
  {
    id: 'n2',
    step: 2,
    title: 'Pilih Cara Penyelesaian',
    shortRole: 'Titik Keputusan',
    description:
      'Bagaimana cara kita menyelesaikan masalah aturan atau membuat kesepakatan di sekolah? Pilih jalur yang tepat di bawah ini.',
    exampleDialogue: '"Apakah kita langsung marah/memaksa, atau kita bermusyawarah dengan sopan?"',
    nextIds: ['n3_salah', 'n3_benar'],
    outcomeType: 'keputusan'
  },
  {
    id: 'n3_salah',
    step: 3,
    title: 'Jalur Kurang Tepat: Marah / Memaksa Sepihak',
    shortRole: 'Dampak Negatif',
    description:
      'Jika langsung marah-marah, menyalahkan teman, atau memaksakan aturan sepihak, teman merasa tidak adil dan suasana kelas menjadi tegang.',
    exampleDialogue: '"Pokoknya harus ikut mauku!" -> Teman jadi sedih dan menolak bekerja sama.',
    nextIds: ['n2'],
    outcomeType: 'koreksi'
  },
  {
    id: 'n3_benar',
    step: 3,
    title: 'Jalur Pancasila: Musyawarah & Bicara Sopan',
    shortRole: 'Proses Musyawarah',
    description:
      'Siswa dan guru berdiskusi bersama. Setiap murid mengangkat tangan, berbicara sopan secara bergantian, dan menghargai pendapat teman.',
    exampleDialogue: '"Bu Guru, bagaimana kalau kita sepakat menjaga tenang saat belajar dan piket bersama?"',
    nextIds: ['n4'],
    outcomeType: 'proses'
  },
  {
    id: 'n4',
    step: 4,
    title: 'Lahir Kesepakatan Kelas yang Adil',
    shortRole: 'Hasil Kesepakatan',
    description:
      'Seluruh warga kelas menyetujui kesepakatan bersama. Aturan disepakati demi ketertiban, kenyamanan, dan keadilan.',
    exampleDialogue: '"Setuju! Semua wajib membuang sampah di tempat sampah dan tidak berlari di koridor."',
    nextIds: ['n5_patuh', 'n5_langgar'],
    outcomeType: 'keputusan'
  },
  {
    id: 'n5_langgar',
    step: 5,
    title: 'Jika Ada yang Melanggar Kesepakatan',
    shortRole: 'Tanggung Jawab',
    description:
      'Jika siswa melanggar, ia jujur mengakui dan berani menerima konsekuensi; teman lain mengingatkan dengan sopan, tidak mengejek.',
    exampleDialogue: '"Maaf teman-teman, aku tadi lupa piket. Aku siap merapikan kursi sekarang."',
    nextIds: ['n6'],
    outcomeType: 'koreksi'
  },
  {
    id: 'n5_patuh',
    step: 5,
    title: 'Semua Warga Sekolah Mematuhi Aturan',
    shortRole: 'Pelaksanaan',
    description:
      'Siswa menjalankan kewajiban belajar rajin dan menjaga kebersihan. Guru membimbing dengan ramah.',
    exampleDialogue: '"Kelas sudah bersih! Ayo kita mulai belajar dengan semangat."',
    nextIds: ['n6'],
    outcomeType: 'proses'
  },
  {
    id: 'n6',
    step: 6,
    title: 'Kelas Tertib, Aman, dan Hak Belajar Terpenuhi',
    shortRole: 'Tujuan Tercapai',
    description:
      'Karena kewajiban dan kesepakatan dipatuhi bersama, hak setiap siswa untuk belajar dengan nyaman pun terpenuhi secara seimbang!',
    exampleDialogue: '"Belajar di kelas terasa damai, adil, dan menyenangkan!"',
    nextIds: ['n1'],
    outcomeType: 'sukses'
  }
];

export const GAME_SCENARIOS: GameScenario[] = [
  {
    id: 'g1',
    iktpId: 'iktp111',
    islandName: 'Pulau Harmoni · Keluarga',
    situation: 'Adikmu kesulitan merapikan mainannya setelah bermain di ruang tamu. Apa sikap terbaikmu?',
    choices: [
      {
        text: 'Membantu adik merapikan mainan bersama-sama dengan ramah.',
        isBest: true,
        points: 100,
        feedback: 'Hebat! Saling membantu di rumah adalah wujud hidup rukun dalam keluarga.'
      },
      {
        text: 'Membiarkannya saja lalu memarahi adik karena ruang tamu berantakan.',
        isBest: false,
        points: 0,
        feedback: 'Kurang tepat. Memarahi adik membuat suasana rumah gaduh dan tidak rukun.'
      },
      {
        text: 'Menyuruh orang tua yang membereskannya karena bukan mainanmu.',
        isBest: false,
        points: 20,
        feedback: 'Belum tepat. Menjaga kebersihan rumah adalah tanggung jawab bersama anggota keluarga.'
      }
    ]
  },
  {
    id: 'g2',
    iktpId: 'iktp111',
    islandName: 'Pulau Harmoni · Sekolah',
    situation: 'Ada murid pindahan baru dari luar pulau dengan logat bahasa daerah yang unik. Bagaimana sikapmu?',
    choices: [
      {
        text: 'Menyapanya, mengajaknya bermain bersama, dan menghargai logat daerahnya.',
        isBest: true,
        points: 100,
        feedback: 'Tepat sekali! Menghargai perbedaan menumbuhkan nilai persatuan.'
      },
      {
        text: 'Hanya mau berteman dengan teman lama yang satu suku saja.',
        isBest: false,
        points: 0,
        feedback: 'Hindari memilih-milih teman! Anak Indonesia mau berteman dengan siapa saja.'
      },
      {
        text: 'Menertawakan cara bicaranya agar teman-teman lain ikut tertawa.',
        isBest: false,
        points: 0,
        feedback: 'Mengejek teman dapat menyakiti hati dan merusak kerukunan kelas.'
      }
    ]
  },
  {
    id: 'g3',
    iktpId: 'iktp121',
    islandName: 'Pulau Nusantara · Denah',
    situation: 'Pada denah Kampung Kenanga, Taman Kenanga dan SD Nusantara berada di sebelah selatan Jalan Kenanga. Di manakah letak Masjid?',
    choices: [
      {
        text: 'Di pinggir Jalan Kenanga (sisi utara jalan), berdekatan dengan rumah warga.',
        isBest: true,
        points: 100,
        feedback: 'Benar! Mata elang membaca denah! Masjid berada tepat di Jalan Kenanga.'
      },
      {
        text: 'Di ujung paling utara Jalan Melati sebelah barat.',
        isBest: false,
        points: 0,
        feedback: 'Coba amati lagi denah Kampung Kenanga di Lab Virtual: Jalan Melati berisi deretan rumah warga.'
      },
      {
        text: 'Di luar kampung karena bukan bagian lingkungan tempat tinggal.',
        isBest: false,
        points: 0,
        feedback: 'Masjid ada di dalam denah lingkungan tempat tinggal Kampung Kenanga.'
      }
    ]
  },
  {
    id: 'g4',
    iktpId: 'iktp121',
    islandName: 'Pulau Nusantara · NKRI',
    situation: 'Warga kampung mengajak kerja bakti membersihkan selokan sebelum musim hujan. Apa yang sebaiknya kamu lakukan?',
    choices: [
      {
        text: 'Ikut membantu sesuai kemampuan, misalnya menyapu daun dan membuang sampah ke tempatnya.',
        isBest: true,
        points: 100,
        feedback: 'Luar biasa! Menjaga kebersihan lingkungan adalah tanggung jawab semua warga NKRI.'
      },
      {
        text: 'Menganggap kerja bakti hanya tugas ketua RT dan orang dewasa.',
        isBest: false,
        points: 0,
        feedback: 'Kurang tepat. Anak kelas 3 juga bisa ikut bergotong royong membantu tugas ringan.'
      },
      {
        text: 'Bermain sendiri dan membuang bungkus jajanan di pinggir jalan.',
        isBest: false,
        points: 0,
        feedback: 'Membuang sampah sembarangan membuat lingkungan kotor dan mudah banjir.'
      }
    ]
  },
  {
    id: 'g5',
    iktpId: 'iktp211',
    islandName: 'Pulau Disiplin · Aturan',
    situation: 'Hari ini giliranmu piket kelas bersama tiga teman lainnya. Kapan waktu terbaik untuk datang ke sekolah?',
    choices: [
      {
        text: 'Datang lebih awal sebelum bel masuk agar kelas bersih sebelum pelajaran dimulai.',
        isBest: true,
        points: 100,
        feedback: 'Hebat! Siswa piket yang disiplin datang lebih awal.'
      },
      {
        text: 'Datang tepat saat bel masuk sudah berbunyi agar tidak perlu menyapu.',
        isBest: false,
        points: 0,
        feedback: 'Kurang bertanggung jawab! Teman piket lain jadi kerepotan jika kamu datang terlambat.'
      },
      {
        text: 'Membersihkan kelas di tengah jam pelajaran berlangsung.',
        isBest: false,
        points: 20,
        feedback: 'Piket dilakukan sebelum pelajaran dimulai agar tidak mengganggu kegiatan belajar.'
      }
    ]
  },
  {
    id: 'g6',
    iktpId: 'iktp211',
    islandName: 'Pulau Disiplin · Tanggung Jawab',
    situation: 'Kamu tidak sengaja menjatuhkan dan mematahkan penggaris milik sekolah saat piket. Apa tindakanmu?',
    choices: [
      {
        text: 'Jujur melapor kepada guru, meminta maaf, dan bersedia menerima konsekuensi.',
        isBest: true,
        points: 100,
        feedback: 'Jempol! Jujur dan berani bertanggung jawab adalah ciri siswa patuh aturan.'
      },
      {
        text: 'Menyembunyikan penggaris yang patah di bawah lemari kelas.',
        isBest: false,
        points: 0,
        feedback: 'Menghindar atau berbohong bukanlah sikap anak yang bertanggung jawab.'
      },
      {
        text: 'Menuduh teman sebangku yang tidak bersalah.',
        isBest: false,
        points: 0,
        feedback: 'Menyalahkan orang lain melanggar kejujuran dan merusak pertemanan.'
      }
    ]
  },
  {
    id: 'g7',
    iktpId: 'iktp221',
    islandName: 'Pulau Musyawarah · Kesepakatan',
    situation: 'Kelas ingin membuat kesepakatan tentang aturan meminjam buku pojok baca. Bagaimana cara terbaik membuatnya?',
    choices: [
      {
        text: 'Bermusyawarah bersama guru dan semua siswa agar adil dan disepakati bersama.',
        isBest: true,
        points: 100,
        feedback: 'Benar! Musyawarah membuat kesepakatan diterima dengan lapang dada.'
      },
      {
        text: 'Meminta satu siswa yang paling tinggi suaranya menentukan aturan sepihak.',
        isBest: false,
        points: 0,
        feedback: 'Perintah sepihak bukan musyawarah yang adil bagi seluruh kelas.'
      },
      {
        text: 'Tidak perlu membuat kesepakatan agar bebas membawa pulang buku tanpa izin.',
        isBest: false,
        points: 0,
        feedback: 'Kebebasan tanpa aturan membuat buku mudah hilang dan merugikan teman lain.'
      }
    ]
  },
  {
    id: 'g8',
    iktpId: 'iktp221',
    islandName: 'Pulau Musyawarah · Pendapat',
    situation: 'Saat diskusi kelas, temanmu sedang menyampaikan pendapatnya, namun kamu punya ide yang berbeda. Apa yang harus kamu lakukan?',
    choices: [
      {
        text: 'Mendengarkan sampai ia selesai bicara, lalu mengangkat tangan dan bicara sopan.',
        isBest: true,
        points: 100,
        feedback: 'Sempurna! Sopan, bergantian, dan menghargai pendapat adalah adab bermusyawarah.'
      },
      {
        text: 'Langsung memotong pembicaraannya dengan suara keras.',
        isBest: false,
        points: 0,
        feedback: 'Memotong pembicaraan membuat diskusi gaduh dan tidak menghargai teman.'
      },
      {
        text: 'Pergi meninggalkan diskusi karena idemu belum tentu dipilih.',
        isBest: false,
        points: 0,
        feedback: 'Dalam musyawarah kita tetap berpartisipasi sampai keputusan bersama tercapai.'
      }
    ]
  },
  {
    id: 'g9',
    iktpId: 'iktp231',
    islandName: 'Pulau Keseimbangan · Rumah',
    situation: 'Ibu memintamu membantu menyiram tanaman sebelum kamu bermain sepeda dengan teman. Apa sikap terbaikmu?',
    choices: [
      {
        text: 'Menyiram tanaman dengan senang hati terlebih dahulu, baru bermain sepeda.',
        isBest: true,
        points: 100,
        feedback: 'Keren! Mendahulukan kewajiban di rumah membuat hak bermain terasa lebih tenang.'
      },
      {
        text: 'Langsung pergi bermain sepeda karena bermain adalah hak anak.',
        isBest: false,
        points: 0,
        feedback: 'Hak dan kewajiban harus seimbang. Jangan lupakan kewajiban membantu orang tua.'
      },
      {
        text: 'Membentak ibu karena merasa diganggu waktu bermainnya.',
        isBest: false,
        points: 0,
        feedback: 'Anak wajib menghormati dan berbicara sopan kepada orang tua.'
      }
    ]
  },
  {
    id: 'g10',
    iktpId: 'iktp231',
    islandName: 'Pulau Keseimbangan · Keluarga',
    situation: 'Manakah pasangan hak dan kewajiban di rumah yang paling seimbang?',
    choices: [
      {
        text: 'Kewajiban menjaga kebersihan kamar -> Hak beristirahat di kamar yang nyaman.',
        isBest: true,
        points: 100,
        feedback: 'Tepat sekali! Melaksanakan kewajiban membuat kita memperoleh hak.'
      },
      {
        text: 'Kewajiban memerintah orang tua -> Hak mendapat uang jajan banyak.',
        isBest: false,
        points: 0,
        feedback: 'Memerintah orang tua bukan kewajiban dan bukan hak anak.'
      },
      {
        text: 'Kewajiban bermain terus -> Hak tidak pernah belajar.',
        isBest: false,
        points: 0,
        feedback: 'Belajar adalah kewajiban anak, bukan bermain tanpa batas.'
      }
    ]
  },
  {
    id: 'g11',
    iktpId: 'iktp241',
    islandName: 'Pulau Prestasi · Sekolah',
    situation: 'Saat jam istirahat, kamu ingin membaca buku cerita di perpustakaan sekolah. Apa kewajibanmu di sana?',
    choices: [
      {
        text: 'Menjaga ketenangan agar tidak mengganggu teman lain dan merapikan buku kembali.',
        isBest: true,
        points: 100,
        feedback: 'Benar! Hak memakai fasilitas perpustakaan diimbangi kewajiban menjaga ketenangan dan merawat buku.'
      },
      {
        text: 'Berteriak memanggil teman dan melipat halaman buku sembarangan.',
        isBest: false,
        points: 0,
        feedback: 'Berteriak mengganggu ketertiban dan merusak buku merugikan pengguna lain.'
      },
      {
        text: 'Makan makanan berkuah di atas buku perpustakaan.',
        isBest: false,
        points: 0,
        feedback: 'Makan dilakukan di kantin atau area makan, bukan di atas buku perpustakaan.'
      }
    ]
  },
  {
    id: 'g12',
    iktpId: 'iktp241',
    islandName: 'Pulau Prestasi · Solusi Hak',
    situation: 'Suara teman-teman di sebelah mejamu terlalu gaduh sehingga hakmu belajar nyaman terganggu. Apa sikap yang bijak?',
    choices: [
      {
        text: 'Mengingatkan dengan sopan atau berdiskusi bersama guru agar kelas kembali tenang.',
        isBest: true,
        points: 100,
        feedback: 'Bijak sekali! Menyampaikan dengan sopan dan bermusyawarah menjaga kerukunan kelas.'
      },
      {
        text: 'Ikut berteriak lebih keras supaya suara mereka kalah.',
        isBest: false,
        points: 0,
        feedback: 'Berteriak lebih keras malah membuat kelas makin gaduh!'
      },
      {
        text: 'Meninggalkan kelas saat pelajaran berlangsung tanpa izin.',
        isBest: false,
        points: 0,
        feedback: 'Keluar kelas tanpa izin melanggar aturan sekolah.'
      }
    ]
  }
];

export interface DenahBuilding {
  id: string;
  name: string;
  street: string;
  directionFromCenter: string;
  category: 'ibadah' | 'sekolah' | 'umum' | 'rumah';
  description: string;
  pancasilaValue: string;
}

export const DENAH_BUILDINGS: DenahBuilding[] = [
  {
    id: 'jalan_melati_houses',
    name: 'Deretan Rumah Warga Utara',
    street: 'Jalan Melati',
    directionFromCenter: 'Utara',
    category: 'rumah',
    description: 'Empat rumah warga yang rapi berjejer di sepanjang Jalan Melati di sisi utara denah.',
    pancasilaValue: 'Tetangga saling menyapa dan hidup rukun.'
  },
  {
    id: 'gereja',
    name: 'Gereja',
    street: 'Jalan Dahlia (Sisi Timur Laut)',
    directionFromCenter: 'Timur Laut',
    category: 'ibadah',
    description: 'Tempat ibadah umat Kristiani yang berdiri rapi di dekat Jalan Dahlia sebelah timur.',
    pancasilaValue: 'Menghormati keberagaman agama dan menjaga ketenangan saat beribadah.'
  },
  {
    id: 'masjid',
    name: 'Masjid',
    street: 'Jalan Kenanga',
    directionFromCenter: 'Tengah (Jalan Kenanga)',
    category: 'ibadah',
    description: 'Bangunan Masjid yang terletak tepat di Jalan Kenanga (sesuai soal Isian Singkat No. 3 halaman 27).',
    pancasilaValue: 'Menjaga kebersihan tempat ibadah dan bertoleransi antarumat beragama.'
  },
  {
    id: 'taman',
    name: 'Taman Kenanga',
    street: 'Jalan Kenanga (Sisi Barat Daya)',
    directionFromCenter: 'Barat Daya',
    category: 'umum',
    description: 'Taman hijau tempat anak-anak bermain bersama dengan rukun tanpa membeda-bedakan teman.',
    pancasilaValue: 'Bermain bergantian dan tidak membuang sampah di taman.'
  },
  {
    id: 'sd_nusantara',
    name: 'SD Nusantara',
    street: 'Jalan Kenanga (Sisi Selatan)',
    directionFromCenter: 'Selatan',
    category: 'sekolah',
    description: 'Sekolah dasar tempat anak-anak belajar aturan, kesepakatan kelas, serta hak dan kewajiban.',
    pancasilaValue: 'Datang tepat waktu, seragam rapi, dan belajar dengan rajin.'
  },
  {
    id: 'pos_ronda',
    name: 'Pos Ronda',
    street: 'Jalan Kenanga (Sisi Tenggara)',
    directionFromCenter: 'Tenggara',
    category: 'umum',
    description: 'Pos keamanan lingkungan yang dijaga warga secara bergantian demi keamanan kampung.',
    pancasilaValue: 'Gotong royong dan tanggung jawab bersama menjaga keamanan NKRI.'
  }
];

export const REFLEKSI_ITEMS = [
  { id: 'r1', bab: 'Bab 1', text: 'Mampu membedakan keanekaragaman suku dan budaya di Indonesia.' },
  { id: 'r2', bab: 'Bab 1', text: 'Mampu menghargai perbedaan sesama teman di rumah dan sekolah.' },
  { id: 'r3', bab: 'Bab 1', text: 'Mampu menumbuhkan rasa cinta tanah air dan memahami tempat tinggal bagian dari NKRI.' },
  { id: 'r4', bab: 'Bab 2', text: 'Mampu memahami peraturan dan fungsi aturan di sekolah.' },
  { id: 'r5', bab: 'Bab 2', text: 'Mampu menjelaskan kesepakatan kelas yang dibuat melalui musyawarah.' },
  { id: 'r6', bab: 'Bab 2', text: 'Mampu mengidentifikasi dan menyeimbangkan hak serta kewajiban di rumah dan sekolah.' }
];

export const KARAKTER_ITEMS = [
  { id: 'k1', bab: 'Bab 1', text: 'Saya membantu orang tua di rumah dengan senang hati.' },
  { id: 'k2', bab: 'Bab 1', text: 'Saya mau berteman dengan siapa saja tanpa membeda-bedakan.' },
  { id: 'k3', bab: 'Bab 1', text: 'Saya bangga menjadi anak Indonesia dan menjaga kebersihan lingkungan.' },
  { id: 'k4', bab: 'Bab 2', text: 'Saya selalu berusaha menaati aturan sekolah dan menghormati kesepakatan bersama.' },
  { id: 'k5', bab: 'Bab 2', text: 'Saya melaksanakan kewajiban sebelum menuntut hak.' },
  { id: 'k6', bab: 'Bab 2', text: 'Saya mau menerima konsekuensi jika melanggar aturan.' }
];

export const BADGE_DEFINITIONS = [
  {
    id: 'b_pembaca',
    title: 'Bintang Pembelajar',
    requirement: 'Selesaikan minimal 3 unit materi belajar.',
    color: 'sky'
  },
  {
    id: 'b_penjelajah',
    title: 'Penjelajah Denah NKRI',
    requirement: 'Selesaikan misi arah kompas di Lab Denah Kampung Kenanga.',
    color: 'emerald'
  },
  {
    id: 'b_seimbang',
    title: 'Penjaga Neraca Adil',
    requirement: 'Capai keseimbangan penuh di Lab Timbangan Hak & Kewajiban.',
    color: 'amber'
  },
  {
    id: 'b_musyawarah',
    title: 'Duta Musyawarah',
    requirement: 'Telusuri tuntas alur Flowchart Musyawarah hingga kelas tertib.',
    color: 'indigo'
  },
  {
    id: 'b_petualang',
    title: 'Juara Anak Nusantara',
    requirement: 'Raih skor >= 800 di Game Petualangan Anak Nusantara.',
    color: 'rose'
  },
  {
    id: 'b_uas',
    title: 'Siap Ulangan Akhir Semester',
    requirement: 'Selesaikan Evaluasi UAS 48 Soal dengan nilai >= 75.',
    color: 'emerald'
  }
];
