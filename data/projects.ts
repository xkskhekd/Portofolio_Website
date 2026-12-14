export type Project = {
  slug: string;
  title: string;
  category: "electrical" | "ml" | "other";
  categoryLabel: string;
  description: string;
  tech: string[];
  result: string;
  overview: string;
  problem: string;
  approach: string;
  implementation: string;
  outcome: string;
  images: [string, ...string[]]; // minimal 1 gambar; halaman detail memakai sampai 3
  projectUrl: string;
  publishedAt: string;
};

export const projects: Project[] = [
  // ===== ELECTRICAL ENGINEERING =====
  {
    slug: "portable-emergency-solar-power-system",
    title: "Perancangan Sistem Energi Darurat Berbasis PLTS Portable untuk Wilayah Pascabencana",
    category: "electrical",
    categoryLabel: "Electrical Engineering",
    description:
      "Proyek ini merupakan implementasi sistem PLTS portable yang dikembangkan untuk mendukung kebutuhan listrik di wilayah pascabencana banjir di Desa Geunci, Sawang, Aceh. Sistem dirancang berdasarkan hasil survei lapangan, estimasi kebutuhan energi, serta keterbatasan anggaran agar mampu menyediakan sumber listrik yang aman, mudah dipindahkan, dan siap digunakan pada kondisi darurat.",
    tech: [
      "Panel Surya (2x 100 WP)",
      "Baterai VRLA (12V 100Ah)",
      "Solar Charge Controller (PWM)",
      "Inverter 500W",
      "MCB Proteksi (AC 2A, DC 20A)",
      "Microsoft Visio",
    ],
    result:
      "Sistem PLTS portable berhasil diimplementasikan dalam waktu dua minggu menggunakan konfigurasi 200 Wp panel surya, baterai VRLA 100 Ah, dan inverter 500 W. Sistem beroperasi secara stabil di lapangan, mampu melayani kebutuhan listrik masyarakat selama lebih dari satu bulan, serta tetap andal meskipun menghadapi kondisi cuaca dan lingkungan pascabencana.",
    overview:
      "Merancang dan membangun sistem energi darurat berbasis PLTS portable untuk menyediakan pasokan listrik sementara bagi masyarakat terdampak banjir hingga jaringan PLN kembali beroperasi.",
    problem:
      "Bencana banjir menyebabkan terputusnya pasokan listrik PLN selama lebih dari satu bulan sehingga aktivitas di posko, musholla, dan dapur umum menjadi sangat terbatas. Dibutuhkan sistem energi darurat yang dapat dipasang dengan cepat, aman, serta mudah dioperasikan di lapangan.",
    approach:
      "Melakukan survei kebutuhan masyarakat, mengestimasi kebutuhan energi, menentukan kapasitas sistem, memilih konfigurasi komponen berdasarkan kebutuhan dan anggaran, kemudian merancang wiring diagram, melakukan perakitan, instalasi, serta pengujian sistem sebelum digunakan masyarakat.",
    implementation:
      "Saya tergabung dalam tim riset yang bertanggung jawab menentukan kapasitas sistem, menyusun wiring diagram, membantu proses perakitan, melakukan commissioning dan pengujian menggunakan dummy load, serta memastikan sistem bekerja dengan baik melalui pengujian proses pengisian baterai dan sistem proteksi. Selain itu, saya juga melakukan sosialisasi kepada masyarakat mengenai cara pengoperasian dan perawatan dasar sistem agar dapat digunakan secara mandiri selama masa pemulihan.",
    outcome:
      "Sistem berhasil menyediakan sumber listrik sementara bagi fasilitas umum di wilayah terdampak dan digunakan hingga jaringan PLN kembali pulih. Instalasi mendukung kebutuhan dasar seperti penerangan, pengisian perangkat elektronik, serta operasional musholla dan dapur umum selama masa tanggap darurat.",
    images: [
      "/images/projects/DisSolar1.jpg",
      "/images/projects/DisSolar2.jpg",
      "/images/projects/DisSolar4.jpg",
    ],
    projectUrl: "https://drive.google.com/your-link-here",
    publishedAt: "2025",
  },
  {
    slug: "dol-induction-motor-control-panel",
    title: "Implementasi Panel Kontrol Motor Induksi 3 Fasa Berbasis DOL untuk Feed Pump CPO",
    category: "electrical",
    categoryLabel: "Electrical Engineering",
    description:
      "Proyek ini merupakan implementasi panel kontrol motor induksi tiga fasa berbasis DOL pada sistem feed pump di industri kelapa sawit. Seluruh proses dilakukan berdasarkan wiring diagram dan spesifikasi yang diberikan oleh engineer perusahaan, mulai dari perakitan panel, wiring, hingga pengujian sistem sebelum dioperasikan.",
    tech: [
      "Motor Induksi 3 Fasa (37 kW, 400V)",
      "Magnetic Contactor",
      "Circuit Breaker (CB)",
      "Thermal Overload Relay (TOR)",
      "Push Button (Start / Stop / Emergency)",
      "Lampu Indikator",
      "Panel Modular Drawer System",
      "Alat Ukur (Monitoring)",
    ],
    result:
      "Implementasi berhasil diselesaikan dalam waktu satu minggu dengan seluruh panel beroperasi sesuai desain perusahaan. Pengujian menunjukkan sistem kontrol, proteksi, dan operasi motor berjalan normal setelah proses wiring dan commissioning selesai dilakukan.",
    overview:
      "Mengimplementasikan panel kontrol motor induksi tiga fasa berbasis Direct On Line (DOL) untuk sistem feed pump CPO guna mendukung operasi industri yang aman, andal, dan mudah dipelihara.",
    problem:
      "Sistem kontrol motor industri harus mampu mengoperasikan feed pump secara aman dan andal, sekaligus memudahkan proses pemeliharaan melalui penggunaan panel tipe drawer yang dapat dilepas tanpa mengganggu panel lainnya.",
    approach:
      "Mempelajari wiring diagram, menerjemahkan desain menjadi panel fisik, melakukan wiring setiap komponen sesuai SOP perusahaan, kemudian melaksanakan pengujian fungsi kontrol dan sistem proteksi sebelum panel dioperasikan.",
    implementation:
      "Saya memimpin tim magang dalam pelaksanaan pekerjaan berdasarkan arahan supervisor, mulai dari membaca wiring diagram, mengoordinasikan pembagian tugas, melakukan perakitan panel, wiring komponen kontrol, hingga pengujian indikator, emergency stop, tegangan, arus, dan fungsi sistem sebelum panel digunakan pada lingkungan produksi.",
    outcome:
      "Sebanyak 10 panel drawer berhasil dirakit dan diimplementasikan pada sistem feed pump CPO. Seluruh panel beroperasi sesuai fungsi dan tetap digunakan dalam proses produksi industri.",
    images: [
      "/images/projects/DOL1.jpg",
      "/images/projects/DOL2.jpg",
      "/images/projects/DOL3.jpg",
    ],
    projectUrl: "https://drive.google.com/your-link-here",
    publishedAt: "2025",
  },
    {
    slug: "embedded-energy-management-system",
    title: "Sistem Hybrid Energy Harvesting Multi-Sumber dengan Energy Management System pada Raspberry Pi 3",
    category: "electrical",
    categoryLabel: "Electrical Engineering",
    description:
      "Sistem hybrid energy harvesting yang memadukan tiga sumber energi, yaitu photovoltaic, pico-hydro, dan piezoelektrik (emulasi), dengan Energy Management System (EMS) berbasis aturan pada Raspberry Pi 3. Sistem memilih satu sumber aktif pada satu waktu (single-source switching) menggunakan MOSFET sebagai saklar dan dioda Schottky sebagai proteksi arus balik, lalu mengisi baterai Li-ion 18650 sambil memantau tegangan dan arus melalui empat sensor INA219.",
    tech: [
      "Python",
      "Raspberry Pi 3",
      "INA219 Current Sensor (4 unit)",
      "pi-ina219",
      "MOSFET IRLZ44N",
      "Dioda Schottky 1N5819",
      "Boost Converter XL6009",
      "Charger TP4056",
      "BMS 1S",
      "Baterai Li-ion 18650 (1S1P)",
      "Breadboard",
    ],
    result:
      "Seluruh 9 dari 9 skenario pengujian EMS dinyatakan lulus (PASS). Waktu respons switching berada pada 295,4 hingga 473,8 ms dan transisi ke kondisi OFF pada 61,4 hingga 64,5 ms. Efisiensi transfer daya dari sumber ke baterai mencapai 76,0% hingga 81,6%, dengan koefisien variasi tegangan 0,19% hingga 0,87% (seluruhnya di bawah 1%).",
    overview:
      "Merancang dan membangun sistem hybrid energy harvesting multi-sumber dengan Energy Management System berbasis aturan pada Raspberry Pi 3, untuk memilih sumber energi aktif secara otomatis dan mengisi baterai Li-ion dengan aman.",
    problem:
      "Karakteristik tegangan dan arus dari photovoltaic, pico-hydro, dan piezoelektrik berbeda sehingga tidak dapat langsung digabungkan dalam satu jalur daya. Tanpa mekanisme manajemen energi yang tepat, sistem berisiko mengalami konflik antar sumber, arus balik (reverse current), serta ketidakstabilan tegangan.",
    approach:
      "Merancang EMS berbasis aturan dengan pendekatan single-source switching, yaitu hanya satu sumber yang aktif pada satu waktu, dipilih oleh Raspberry Pi berdasarkan pembacaan empat sensor INA219. MOSFET IRLZ44N berperan sebagai saklar sumber, dioda Schottky 1N5819 mencegah arus balik, boost converter XL6009 mengondisikan tegangan, dan charger TP4056 dengan BMS 1S mengelola pengisian baterai Li-ion 18650 1S1P. Sumber piezoelektrik diuji melalui emulasi. EMS diuji pada sembilan skenario dengan beban dynamic, mencakup pemilihan sumber tunggal, pemilihan saat tiga sumber tersedia, sumber terbesar tidak stabil, sumber aktif turun, baterai penuh (SoC ≥ 90%), baterai rendah (SoC ≤ 20%), dan perubahan kondisi sumber.",
    implementation:
      "Saya merancang dan membangun sistem pemilihan sumber energi beserta EMS berbasis aturan sebagai tugas akhir, mulai dari arsitektur dan rangkaian daya, pemrograman EMS dengan Python pada Raspberry Pi 3, integrasi empat sensor INA219, hingga pengujian 9 skenario untuk mengukur waktu respons switching, efisiensi, dan stabilitas tegangan.",
    outcome:
      "Sistem berhasil menjalankan pemilihan sumber secara otomatis dengan seluruh 9 skenario pengujian dinyatakan lulus. Perpindahan sumber merespons dalam 295,4 hingga 473,8 ms, sedangkan transisi ke kondisi OFF hanya 61,4 hingga 64,5 ms. Efisiensi pengisian baterai berada pada 76,0% hingga 81,6% dengan variasi tegangan terjaga di bawah 1%. Sumber piezoelektrik pada pengujian ini masih berupa emulasi, bukan dari sumber getaran nyata.",
    // Tambahkan foto asli nanti: rangkaian, grafik pengujian, dll.
    images: ["/images/projects/NOT_YET.png"],
    projectUrl: "https://drive.google.com/your-link-here",
    publishedAt: "2026",
  },

  // ===== MACHINE LEARNING =====
    {
    slug: "adaptive-battery-soc-estimation",
    title: "Estimasi State of Charge Baterai Lithium-Ion Berbasis Machine Learning pada Raspberry Pi 3",
    category: "ml",
    categoryLabel: "Machine Learning",
    description:
      "Project yang membandingkan tiga model machine learning (Polynomial Regression, LightGBM, dan MLPRegressor) untuk mengestimasi State of Charge (SoC) baterai Li-Ion. Model dievaluasi pada tiga dataset gabungan data baterai NASA dan data primer hasil akuisisi di laboratorium dengan baterai asli, lalu dijalankan untuk inferensi real-time pada Raspberry Pi 3.",
    tech: [
      "Python",
      "Google Colab",
      "Scikit-learn",
      "LightGBM",
      "MLPRegressor",
      "Polynomial Regression",
      "Pandas & NumPy",
      "Matplotlib",
      "Raspberry Pi 3",
      "INA219 Current Sensor",
      "I2C",
      "Li-ion Battery",
    ],
    result:
      "LightGBM menjadi model terbaik pada ketiga dataset dengan MAE 2,22%, 2,15%, dan 2,42%, serta keunggulan yang signifikan secara statistik (p < 0,001). Pada Dataset 2 (gabungan data NASA dan lab, group 5-fold cross-validation per siklus), LightGBM mencapai MAE 2,15%, RMSE 4,09%, dan R² 0,983, mengungguli MLPRegressor (MAE 3,42%) dan Polynomial Regression (MAE 6,59%). Di Raspberry Pi 3, LightGBM juga paling cepat dengan waktu inferensi 1,02 ms.",
    overview:
      "Membandingkan tiga model machine learning untuk estimasi State of Charge baterai Lithium-Ion dan mengimplementasikannya pada Raspberry Pi 3 untuk estimasi real-time berbasis data tegangan dan arus sensor.",
    problem:
      "Metode estimasi SoC konvensional seperti Coulomb Counting dan Open Circuit Voltage memiliki keterbatasan pada kondisi operasi yang dinamis karena rentan terhadap akumulasi kesalahan dan perubahan karakteristik baterai. Selain akurat, model juga harus cukup ringan untuk dijalankan secara real-time pada perangkat embedded.",
    approach:
      "Melatih dan membandingkan Polynomial Regression, LightGBM, dan MLPRegressor pada tiga dataset gabungan data NASA dan data primer laboratorium. Ketiganya dipadatkan (downsampled) menjadi jumlah baris tetap per siklus, sehingga berbeda ukuran (10.000 hingga 32.036 baris) dengan 68 siklus. Evaluasi memakai group 5-fold cross-validation per siklus dengan metrik MAE, RMSE, dan R², dilengkapi uji signifikansi statistik. Model kemudian dibandingkan juga dari sisi waktu inferensi, ukuran model, serta penggunaan CPU dan RAM pada Raspberry Pi 3.",
    implementation:
      "Saya mengerjakan keseluruhan pipeline pada tugas akhir ini: akuisisi data tegangan dan arus menggunakan sensor INA219 yang dibaca Raspberry Pi melalui I2C dengan laju satu sampel per detik, pelatihan model secara offline, evaluasi dan uji statistik antar model, hingga deployment model terlatih ke Raspberry Pi 3 untuk inferensi real-time.",
    outcome:
      "Analisis per sumber data pada rentang SoC 20% hingga 90% menunjukkan LightGBM mencapai MAE 0,96% pada data lab (satu sel, kapasitas tetap 2,5887 Ah) dan 3,78% pada data NASA (20 baterai dengan kapasitas 0,902 hingga 2,035 Ah). Perbedaan ini mencerminkan variabilitas data NASA yang lebih besar. Pada pengujian di Raspberry Pi 3, LightGBM paling akurat sekaligus tercepat (inferensi 1,02 ms), dengan konsekuensi ukuran model (809 KB) dan penggunaan CPU yang lebih besar. MLPRegressor ringkas (73 KB, 3,26 ms), sedangkan Polynomial Regression paling kecil (3 KB, 4,56 ms). Penggunaan RAM ketiganya sekitar 118 hingga 131 MB, jauh di bawah kapasitas 1 GB, sehingga seluruh model layak dijalankan pada perangkat embedded.",
    // Tambahkan foto asli nanti (nama file bebas, misalnya soc-1.jpg)
    images: ["/images/projects/NOT_YET.png"],
    projectUrl: "https://github.com/xkskhekd/your-repo-here",
    publishedAt: "2026",
  },
  {
    slug: "ev-battery-rul-prediction",
    title: "EV Battery Remaining Useful Life (RUL) Prediction",
    category: "ml",
    categoryLabel: "Machine Learning",
    description:
      "[DUMMY — lengkapi setelah project selesai] Sistem prediksi sisa umur pakai (Remaining Useful Life) baterai EV berbasis machine learning, menggunakan data historis siklus charge-discharge untuk memprediksi berapa siklus lagi sebelum kapasitas baterai turun ke ambang batas akhir masa pakai.",
    tech: [
      "Python",
      "XGBoost",
      "TensorFlow/Keras (LSTM)",
      "Pandas",
      "Scikit-learn",
      "Streamlit / React + FastAPI",
    ],
    result: "[DUMMY — isi setelah eksperimen selesai, misal: MAE, RMSE, perbandingan skema model]",
    overview:
      "[DUMMY] Memprediksi sisa umur baterai EV dari pola degradasi kapasitas pada data historis siklus charge-discharge, sebagai alat bantu prediktif maintenance untuk sistem battery management.",
    problem:
      "[DUMMY] Metode konvensional untuk memperkirakan umur baterai umumnya reaktif (baru diketahui setelah performa menurun signifikan), sehingga dibutuhkan pendekatan prediktif berbasis data historis degradasi.",
    approach:
      "[DUMMY] Melakukan feature engineering dari data cycle (capacity fade, internal resistance trend), membandingkan model XGBoost/Random Forest sebagai baseline dengan LSTM/GRU untuk menangkap pola degradasi sequential.",
    implementation: "[DUMMY — isi setelah project berjalan]",
    outcome: "[DUMMY — isi setelah project selesai]",
    // Tambahkan foto asli nanti: ev-battery-rul-2.jpg, ev-battery-rul-3.jpg
    images: ["/images/projects/NOT_YET.png"],
    projectUrl: "https://github.com/xkskhekd/your-repo-here",
    publishedAt: "2026",
  },
  {
    slug: "mirage-emotion-recognition-system",
    title: "MIRAGE: AI-Based Emotion Recognition & Recommendation System",
    category: "ml",
    categoryLabel: "Machine Learning",
    description:
      "MIRAGE merupakan aplikasi berbasis web yang mengintegrasikan model CNN dengan sistem rekomendasi berbasis rule-based untuk mendeteksi lima kategori emosi melalui gambar maupun webcam. Proyek ini dikembangkan sebagai capstone bootcamp dengan fokus pada deployment model machine learning ke aplikasi yang dapat digunakan secara nyata.",
    tech: [
      "Tensorflow",
      "Python",
      "Keras",
      "OpenCV",
      "Streamlit",
      "React",
      "TypeScript",
      "Vite",
      "Express.js",
      "Axios",
      "MongoDB",
      "FastAPI",
    ],
    result:
      "Model mencapai test accuracy 86.47%, Macro F1-Score 0.8620, dan Weighted F1-Score 0.8640 dengan lima kelas emosi. Sistem berhasil di-deploy secara end-to-end (frontend Vercel, backend Render) dan terintegrasi dengan aplikasi web untuk kebutuhan prediksi secara interaktif.",
    overview:
      "Sistem deteksi emosi berbasis Convolutional Neural Network (CNN) yang mampu mengenali lima ekspresi wajah dan memberikan rekomendasi berbasis AI untuk meningkatkan self-awareness serta mendukung screening awal kondisi emosional.",
    problem:
      "Banyak pengguna kesulitan mengenali kondisi emosionalnya secara objektif, sementara proses screening awal umumnya masih memerlukan observasi manual. Diperlukan sistem yang mampu melakukan deteksi emosi secara cepat dan memberikan rekomendasi awal yang mudah diakses.",
    approach:
      "Membangun model CNN empat lapis menggunakan dataset Human Face Emotions, menerapkan preprocessing untuk meningkatkan kualitas data, serta mengoptimalkan performa model melalui hyperparameter tuning dan class weight balancing sebelum diintegrasikan ke dalam aplikasi web.",
    implementation:
      "Saya berperan sebagai AI Engineer (Evaluation & Inference) sekaligus penanggung jawab pipeline evaluasi model, mulai dari analisis performa model, pembuatan fungsi inference, hingga persiapan integrasi model ke backend menggunakan FastAPI. Sistem mendukung prediksi melalui upload gambar maupun webcam, menampilkan probabilitas setiap emosi, serta menghasilkan rekomendasi berbasis rule-based yang terintegrasi pada aplikasi web.",
    outcome:
      "Model berhasil diimplementasikan ke dalam aplikasi web dengan fitur autentikasi, dashboard, riwayat prediksi, serta inference berbasis API sehingga dapat digunakan sebagai media self-assessment kondisi emosional.",
    images: [
      "/images/projects/Mirage1.png",
      "/images/projects/Mirage2.png",
      "/images/projects/Mirage3.png",
    ],
    projectUrl: "https://github.com/xkskhekd/miragE_-Capstone",
    publishedAt: "2026",
  },

  // ===== OTHER =====
  {
    slug: "pkm-pm-si-gempi-ar-3d",
    title: "Si Gempi : Interactive AR Comic for High School Legal Literacy",
    category: "other",
    categoryLabel: "Other Projects",
    description:
      "Si Gempi merupakan aplikasi Augmented Reality berbasis marker yang mengintegrasikan komik edukasi hukum dengan objek 3D interaktif. Proyek ini dikembangkan dalam program PKM-PM pendanaan nasional, mencakup pengembangan aplikasi AR menggunakan Unity dan Vuforia, pembuatan aset 3D di Blender, hingga deployment dan demonstrasi langsung di sekolah.",
    tech: [
      "Unity",
      "Vuforia",
      "C#",
      "Blender",
      "Android (APK)",
      "Image Tracking",
      "3D Modeling & Rigging",
    ],
    result:
      "Aplikasi berhasil diimplementasikan dan didemonstrasikan langsung di sekolah, dengan tracking objek yang stabil pada kondisi pencahayaan memadai serta animasi 3D yang meningkatkan pemahaman siswa melalui storytelling interaktif.",
    overview:
      "Mengembangkan aplikasi AR edukatif yang menggabungkan komik hukum dengan model 3D interaktif untuk meningkatkan pemahaman siswa SMA terhadap materi hukum melalui storytelling berbasis teknologi.",
    problem:
      "Materi edukasi hukum konvensional cenderung kurang menarik bagi siswa. Dibutuhkan media pembelajaran yang lebih interaktif, sekaligus tracking objek yang stabil terhadap variasi marker dan kondisi pencahayaan di lapangan.",
    approach:
      "Membangun aplikasi AR berbasis marker (image tracking) menggunakan Vuforia, membuat tiga karakter 3D low-poly beserta environment dan animasi di Blender, kemudian mengintegrasikan seluruh aset ke dalam aplikasi Unity dan melakukan pengujian tracking pada berbagai kondisi pencahayaan.",
    implementation:
      "Saya berperan sebagai Technical Lead (AR & Web), memimpin arsitektur sistem dan implementasi teknis mulai dari pengembangan aplikasi AR (Unity + Vuforia) dengan fitur tracking, animasi, dan UI interaktif, hingga pembuatan aset 3D karakter dan environment di Blender yang dioptimasi untuk performa real-time. Saya juga memimpin proses deployment dan demonstrasi langsung di sekolah.",
    outcome:
      "Aplikasi berhasil menampilkan objek 3D dengan animasi secara real-time dan digunakan sebagai media edukasi hukum berbasis AR yang didemonstrasikan langsung kepada siswa SMA.",
    images: [
      "/images/projects/Gempi1.png",
      "/images/projects/Gempi2.png",
      "/images/projects/Gempi3.png",
    ],
    projectUrl: "https://sigempi.com/",
    publishedAt: "2025",
  },
  {
    slug: "humanoid-robot-reverse-engineering",
    title: "Reverse Engineering & Rekonstruksi Sistem Kendali Robot Humanoid",
    category: "other",
    categoryLabel: "Other Projects",
    description:
      "Project mandiri berbasis riset untuk membongkar, mempelajari, dan merekonstruksi sistem elektronik robot humanoid yang menggunakan custom PCB tanpa mikrokontroler development board (IC disolder langsung). Dikembangkan sebagai bahan pembelajaran sekaligus persiapan kompetisi robotika, project ini masih berjalan hingga saat ini.",
    tech: [
      "Reverse Engineering",
      "PCB Tracing",
      "IC Identification",
      "DC Geared Motor",
      "Position Feedback Sensor",
      "Sistem Kendali Berbasis Mikrokontroler",
    ],
    result:
      "Berhasil mengidentifikasi tipe dan fungsi IC pada PCB asli robot melalui proses tracing rangkaian secara manual. Project masih berjalan menuju tahap perancangan sistem kendali gerak baru, sebagai persiapan untuk kompetisi robotika yang akan diikuti.",
    overview:
      "Merekonstruksi pemahaman terhadap sistem elektronik robot humanoid yang minim dokumentasi, sebagai fondasi untuk merancang sistem kendali gerak yang baru dan dapat dikembangkan lebih lanjut untuk kebutuhan kompetisi.",
    problem:
      "Robot humanoid yang tersedia tidak memiliki dokumentasi teknis maupun mikrokontroler development board yang familiar — seluruh IC kendali disolder langsung ke PCB tanpa label atau referensi yang jelas, sehingga cara kerja sistem elektroniknya harus dipelajari dari nol.",
    approach:
      "Melakukan tracing rangkaian PCB secara manual untuk memetakan jalur sinyal dan komponen, mengidentifikasi tipe serta fungsi tiap IC melalui datasheet dan analisis pin-out, kemudian mempelajari mekanisme kendali aktuator (DC geared motor dengan sensor feedback posisi) sebelum merancang sistem kendali gerak berbasis mikrokontroler yang baru.",
    implementation:
      "Saya bertanggung jawab penuh dalam proses reverse engineering, mulai dari pembongkaran fisik robot, tracing jalur PCB, identifikasi komponen IC, hingga dokumentasi cara kerja sistem elektronik asli. Tahap ini menjadi dasar untuk perancangan sistem kendali gerak baru yang sedang saya kembangkan secara bertahap sebagai persiapan kompetisi.",
    outcome:
      "Project menghasilkan pemahaman mendalam terhadap arsitektur elektronik robot humanoid berbasis custom PCB, serta identifikasi komponen kendali yang menjadi fondasi pengembangan sistem kendali gerak baru. Project masih dalam tahap pengembangan aktif menuju kesiapan kompetisi.",
    // Tambahkan foto asli nanti: robot-humanoid-2.jpg, robot-humanoid-3.jpg
    images: ["/images/projects/NOT_YET.png"],
    projectUrl: "https://drive.google.com/your-link-here",
    publishedAt: "2026",
  },
  {
    slug: "web-logbook-management-system",
    title: "Web-Based Logbook Management System with PDF Reporting",
    category: "other",
    categoryLabel: "Other Projects",
    description:
      "Proyek ini mengembangkan sistem logbook mingguan untuk pekerja dan peserta magang dengan dashboard admin. Sistem dirancang untuk mempermudah pencatatan kegiatan, pengelolaan data user, serta pembuatan laporan dalam format PDF.",
    tech: ["PHP", "MySQL", "JavaScript", "Bootstrap", "mPDF"],
    result:
      "Fitur utama berjalan dengan baik (input, filtering, export PDF). Tampilan PDF dan UI masih dapat disempurnakan, dan kendala keamanan yang muncul saat proses hosting menjadi pelajaran penting tentang pentingnya pengamanan aplikasi web sebelum dipublikasikan.",
    overview:
      "Sistem logbook digital berbasis web untuk pencatatan kegiatan magang dengan fitur manajemen user, pembatasan waktu, dan export laporan PDF.",
    problem:
      "Pencatatan logbook manual tidak efisien dan sulit dikelola, serta membutuhkan sistem terstruktur dengan pembatasan waktu dan akses yang jelas.",
    approach:
      "Membangun sistem berbasis web dengan role user dan admin, serta menerapkan kontrol akses berbasis waktu untuk memastikan integritas data logbook.",
    implementation:
      "Mengembangkan fitur input logbook mingguan dengan batas edit 7 hari, sistem penguncian otomatis, filtering berdasarkan divisi, serta export PDF menggunakan mPDF. Admin memiliki kontrol penuh terhadap data user dan logbook. Sistem diimplementasikan secara fullstack dan digunakan langsung dalam lingkungan kerja.",
    outcome:
      "Sistem berhasil digunakan untuk pencatatan logbook secara digital dan membantu pengelolaan data kegiatan secara lebih terstruktur.",
    // Tambahkan foto asli nanti: logbook-1.jpg, logbook-2.jpg, logbook-3.jpg
    images: ["/images/projects/NOT_YET.png"],
    projectUrl: "https://drive.google.com/your-link-here", // ganti ke link asli
    publishedAt: "2025",
  },
];