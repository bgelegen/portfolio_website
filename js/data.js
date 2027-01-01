/* ============================================================
   SİTE İÇERİĞİ: projeler, deneyim ve yetkinlikler BURADAN düzenlenir.
   Her metin L("Türkçe", "English") biçimindedir; iki dili yan yana yazın.
   Diğer sabit metinler: Türkçesi index.html, İngilizcesi js/i18n.js içinde.
   ============================================================ */
window.PORTFOLIO = (function () {
  const L = (tr, en) => ({ tr, en: en === undefined ? tr : en });

  /* ---------------- PROJELER ----------------
     `lead: true` olan projeler geniş, diğerleri alttaki kartlarda gösterilir. */
  const projects = [
    {
      id: "hukuk-burosu", lead: true,
      image: "assets/projects/hukuk.avif", width: 1440, height: 900,
      alt: L("Gelegen Hukuk Bürosu web sitesinin giriş sayfası", "Home page of the Gelegen Law Office website"),
      link: "https://gelegenhukuk.com", linkLabel: "gelegenhukuk.com",
      title: L("Hukuk bürosu web sitesi", "Law office website"),
      period: L("Eylül 2026 – Aralık 2026", "September 2026 – December 2026"),
      problem: L("Malatya'daki Gelegen Hukuk Bürosu'nun çalışma alanlarını tanıtacak ve randevu talebi alacak kurumsal bir siteye ihtiyacı vardı.",
                 "Gelegen Law Office in Malatya needed a corporate site to present its practice areas and take appointment requests."),
      role: L("Arayüz tasarımından geliştirmeye, arama motoru düzenlemelerinden güvenlik başlıklarına kadar sitenin tamamını hazırladım.",
              "I built the whole site, from interface design and development to search optimisation and security headers."),
      result: L("Randevu formu ve 25'ten fazla hukuk makalesiyle her ekran boyutuna uyumlu bir site.",
                "A site that fits every screen size, with an appointment form and more than 25 legal articles."),
      highlights: [
        L("Telefon, tablet ve masaüstü ekranlara uyumlu kurumsal arayüz.", "Corporate interface adapted to phone, tablet and desktop."),
        L("Çalışma alanları, avukat tanıtımları ve makaleler için sayfa yapısı.", "Page structure for practice areas, lawyer profiles and articles."),
        L("SEO düzenlemeleri, site haritası ve yapılandırılmış veri.", "SEO work, sitemap and structured data."),
        L("İletişim formunda alan doğrulama ve spam önleme, sitede güvenlik başlıkları.", "Form validation, spam prevention and security headers."),
        L("PageSpeed önerilerine göre görsel ve sayfa yapısı optimizasyonu.", "Image and page structure optimised following PageSpeed advice."),
      ],
      tech: [L("HTML"), L("CSS"), L("JavaScript"), L("SEO")],
    },
    {
      id: "yer-kontrol-istasyonu", lead: true,
      image: "assets/projects/yer-kontrol.avif", width: 890, height: 528,
      alt: L("Yer kontrol istasyonu arayüzü: harita, uçuş göstergeleri ve komut paneli", "Ground control station interface: map, flight instruments and command panel"),
      title: L("Yer kontrol istasyonu", "Ground control station"),
      period: L("Eylül 2024 – Ağustos 2025", "September 2024 – August 2025"),
      problem: L("TEKNOFEST Savaşan İHA yarışmasında hava aracının tek ekrandan izlenmesi, yönetilmesi ve uçuş verisinin hakem sunucusuna aktarılması gerekiyordu.",
                 "In the TEKNOFEST Fighting UAV competition the aircraft had to be monitored and controlled from one screen, with flight data sent to the referee server."),
      role: L("Masaüstü uygulamasının arayüzünü, komut altyapısını ve veri iletişimini geliştirdim.",
              "I developed the desktop application's interface, command layer and data communication."),
      result: L("Takım, 693 başvuru arasından finale kalan 40 takımdan biri oldu.",
                "The team was one of 40 finalists selected from 693 applicants."),
      highlights: [
        L("Aracın davranışını ve durumunu gösteren gerçek zamanlı HUD ekranı.", "Real-time HUD showing the aircraft's behaviour and status."),
        L("Konumu, yasaklı alanları ve diğer araçları gösteren interaktif harita.", "Interactive map with position, restricted areas and other aircraft."),
        L("Kalkış, iniş ve mod değiştirme komutları.", "Take-off, landing and mode change commands."),
        L("Hakem sunucusuyla haberleşme altyapısı.", "Communication layer with the referee server."),
        L("Photoshop ile hazırlanan gösterge ve arayüz tasarımı.", "Gauges and interface design prepared in Photoshop."),
      ],
      tech: [L("Python"), L("PyQt"), L("Qt Designer"), L("MAVLink"), L("Photoshop")],
    },
    {
      id: "tubitak-2209a",
      image: "assets/projects/siniflandirma.svg",
      title: L("Yapay zekâ ile hedef sınıflandırma", "Target classification with AI"),
      period: L("Kasım 2025 – Devam ediyor", "November 2025 – Present"),
      summary: L("TÜBİTAK 2209-A desteğiyle yürüttüğüm araştırma projesi. Simülasyonda üretilen sensör verisinden gerçek ve sahte hedefleri ayıran, ardından öncelik sırasına koyan bir model geliştiriyorum.",
                 "A research project supported by TÜBİTAK 2209-A. I am developing a model that separates real targets from decoys using simulated sensor data, then ranks them by priority."),
      highlights: [
        L("Gazebo ile 3D simülasyon ortamı ve senaryo üretimi.", "3D simulation environment and scenario generation in Gazebo."),
        L("ROS üzerinde konum, hız, irtifa, RCS ve termal iz verisini gerçek zamanlı işleyen sensör benzetimleri.", "Sensor emulation on ROS processing position, speed, altitude, RCS and thermal data in real time."),
        L("Simülasyon verisiyle makine öğrenmesi modellerinin eğitilmesi ve karşılaştırılması.", "Training and comparing machine learning models on simulation data."),
        L("Yaklaşma hızı, irtifa ve çarpma süresine dayalı önceliklendirme algoritması.", "Prioritisation algorithm based on approach speed, altitude and time to impact."),
      ],
      tech: [L("Python"), L("ROS"), L("Gazebo"), L("Makine öğrenmesi", "Machine learning")],
    },
    {
      id: "otonom-kamikaze",
      image: "assets/projects/kamikaze.svg",
      title: L("Otonom kamikaze algoritması", "Autonomous kamikaze algorithm"),
      period: L("Eylül 2025 – Ağustos 2026", "September 2025 – August 2026"),
      summary: L("TEKNOFEST'in kamikaze görevi için, sunucudan gelen koordinata göre yaklaşma, dalış ve pas geçme aşamalarını kendi başına yöneten görev yazılımı.",
                 "Mission software for TEKNOFEST's kamikaze task that runs the approach, dive and go-around phases on its own from coordinates sent by the server."),
      highlights: [
        L("Rüzgâr sürüklenmesini azaltan rota planlama ve uçuş stabilizasyonu.", "Route planning and flight stabilisation that reduce wind drift."),
        L("Gerçek zamanlı görüntü işleme ile hedef tespiti ve doğrulama.", "Target detection and verification with real-time image processing."),
        L("Dalışta pitch ve roll stabilizasyonu, ardından otomatik kurtarma manevrası.", "Pitch and roll stabilisation in the dive, followed by automatic recovery."),
        L("İrtifa, hız ve G-kuvveti için yazılımsal güvenlik sınırları.", "Software safety limits for altitude, speed and G-force."),
      ],
      tech: [L("Python"), L("OpenCV"), L("Görüntü işleme", "Image processing"), L("Kontrol sistemleri", "Control systems")],
    },
    {
      id: "portfolyo",
      image: "assets/projects/portfolyo.svg",
      title: L("Kişisel portfolyo sitesi", "Personal portfolio website"),
      period: L("Temmuz 2026 – Eylül 2026", "July 2026 – September 2026"),
      link: "https://github.com/bgelegen/portfolio_website", linkLabel: L("Kaynak kodu", "Source code"),
      summary: L("Şu an incelediğiniz site. Tüm ekran boyutlarına uyumlu, Türkçe ve İngilizce, açık ve koyu temalı.",
                 "The site you are looking at. It fits every screen size, in Turkish and English, with light and dark themes."),
      highlights: [
        L("Proje, yetkinlik ve deneyim içeriği tek bir veri dosyasından yönetilir.", "Projects, skills and experience are managed from a single data file."),
        L("Yapılandırılmış veri, site haritası ve meta etiketlerle SEO.", "SEO with structured data, a sitemap and meta tags."),
        L("Doğrulama ve spam önleme kontrolleri olan teklif formu.", "Offer form with validation and spam prevention."),
      ],
      tech: [L("HTML"), L("CSS"), L("JavaScript")],
    },
  ];

  /* ---------------- DENEYİM ----------------
     Aynı kurumdaki görevler tek başlık altında toplanır. */
  const experiences = [
    {
      org: L("IKARUS AR-GE"), logo: "assets/logos/ikarus_siyah.webp", mono: true,
      about: L("TEKNOFEST yarışmalarına hazırlanan üniversite takımı", "University team competing in TEKNOFEST"),
      roles: [
        {
          role: L("Yazılım Mühendisi", "Software Engineer"),
          period: L("Eylül 2024 – Ağustos 2025", "September 2024 – August 2025"),
          desc: L("Haberleşme ve yer kontrol istasyonu geliştirme görevlerinden sorumluydum.", "Responsible for communication and ground control station development."),
          points: [
            L("Yer kontrol istasyonunun arayüz ve komut altyapısını geliştirdim.", "Developed the interface and command layer of the ground control station."),
            L("Araç ile istasyon arasındaki veri iletişimini kurdum ve optimize ettim.", "Built and optimised data communication between aircraft and station."),
            L("Aviyonik ve yapısal alanlarda ekibe destek verdim.", "Supported the team in avionics and structures."),
          ],
        },
        {
          role: L("Yazılım Mühendisi ve Yönetim Ekibi Üyesi", "Software Engineer and Management Team Member"),
          period: L("Eylül 2025 – Ağustos 2026", "September 2025 – August 2026"),
          desc: L("Görüntü işleme ve otonom görev algoritmalarından sorumluydum; 55 kişilik ekibin 7 kişilik yönetim kadrosunda yer aldım.", "Responsible for image processing and autonomous mission algorithms, and one of 7 managers in a team of 55."),
          points: [
            L("Görüntü işleme ve görev algoritması geliştirme çalışmalarını yürüttüm.", "Carried out image processing and mission algorithm development."),
            L("Takımın organizasyonuna, teknik ve idari kararlarına katıldım.", "Took part in the team's organisation and its technical and administrative decisions."),
          ],
        },
        {
          role: L("Yazılım Mühendisi ve Takım Kaptanı", "Software Engineer and Team Captain"),
          period: L("Eylül 2026 – Devam ediyor", "September 2026 – Present"), current: true,
          desc: L("43 kişilik takımın kaptanıyım; dört ayrı yarışmaya yönelik proje geliştirme süreçlerine liderlik ediyorum.", "Captain of a 43-person team, leading project development for four separate competitions."),
          points: [
            L("Alt takım kaptanlarıyla düzenli toplantılar yaparak departmanlar arası koordinasyonu sağlıyorum.", "Coordinate departments through regular meetings with sub-team captains."),
            L("İş dağılımını, takım içi iletişimi ve idari süreçleri yönetiyorum.", "Manage work allocation, internal communication and administration."),
            L("Proje takvimini yarışma tarihlerine göre planlıyor ve takip ediyorum.", "Plan and track the project schedule against competition dates."),
          ],
        },
      ],
    },
    {
      org: L("Araştırma ve Geliştirme Topluluğu", "Research and Development Society"),
      about: L("Samsun Üniversitesi öğrenci topluluğu", "Student society at Samsun University"),
      roles: [{
        role: L("Topluluk Başkanı", "President"),
        period: L("Eylül 2026 – Devam ediyor", "September 2026 – Present"), current: true,
        desc: L("75 kişilik topluluğun başkanıyım; her bölümden öğrenciye açık eğitim, söyleşi ve teknik geziler düzenliyoruz.", "President of a 75-member society that runs training, talks and technical visits open to students of every department."),
        points: [
          L("Etkinliklerin planlanmasına ve yürütülmesine liderlik ediyorum.", "Lead the planning and running of events."),
          L("Etkinlikleri tüm üniversiteye duyuruyorum.", "Announce events across the whole university."),
          L("Farklı bölümlerden öğrencileri havacılık ve uzay çalışmalarına dahil ediyorum.", "Bring students from different departments into aviation and space work."),
        ],
      }],
    },
    {
      org: L("T3 Vakfı", "T3 Foundation"), logo: "assets/logos/t3.webp",
      about: L("Deneyap Teknoloji Atölyeleri", "Deneyap Technology Workshops"),
      roles: [{
        role: L("Sen Geleceksin Bursiyeri", "Sen Geleceksin Scholar"),
        period: L("Ocak 2026 – Devam ediyor", "January 2026 – Present"), current: true,
        desc: L("Burs programı kapsamında öğrencilere teknik eğitim ve mentorluk veriyorum.", "I teach and mentor students as part of the scholarship programme."),
        points: [
          L("Temel programlama ve teknoloji üzerine uygulamalı eğitimler veriyorum.", "Give hands-on training in basic programming and technology."),
          L("Proje geliştirme süreçlerinde teknik rehberlik sağlıyorum.", "Provide technical guidance during project development."),
          L("Atölye çalışmalarının planlanmasına destek oluyorum.", "Support the planning of workshops."),
        ],
      }],
    },
    {
      org: L("Google Developer Groups Turkey"), logo: "assets/logos/gdg.webp",
      about: L("Yazılım ve teknoloji topluluğu", "Software and technology community"),
      roles: [{
        role: L("Tasarımcı ve Yönetim Ekibi Üyesi", "Designer and Management Team Member"),
        period: L("Eylül 2024 – Haziran 2025", "September 2024 – June 2025"),
        desc: L("Topluluğun görsel iletişimini yürüttüm.", "Ran the community's visual communication."),
        points: [
          L("Etkinlik afişleri ve sosyal medya içerikleri tasarladım.", "Designed event posters and social media content."),
          L("Etkinliklerin planlanmasına ve koordinasyonuna katkı sağladım.", "Contributed to planning and coordinating events."),
        ],
      }],
    },
  ];

  /* ---------------- YETKİNLİKLER ---------------- */
  const skills = [
    {
      icon: "web", title: L("Web ve mobil geliştirme", "Web and mobile development"),
      desc: L("Kurumsal siteler ve uygulamalar: tasarım, geliştirme, hız ve arama motoru görünürlüğü.", "Corporate sites and applications: design, development, speed and search visibility."),
      tools: [L("JavaScript"), L("TypeScript"), L("React"), L("Flutter"), L("HTML/CSS"), L("Three.js"), L("Firebase"), L("FastAPI"), L("SEO")],
    },
    {
      icon: "code", title: L("Yazılım geliştirme", "Software development"),
      desc: L("Masaüstü uygulamaları, haberleşme altyapısı ve algoritmalar.", "Desktop applications, communication layers and algorithms."),
      tools: [L("Python"), L("C/C++"), L("C#"), L("Nesne yönelimli programlama", "Object-oriented programming"), L("Veri yapıları ve algoritmalar", "Data structures and algorithms"), L("Git/GitHub"), L("Linux")],
    },
    {
      icon: "vision", title: L("Yapay zekâ ve görüntü işleme", "AI and image processing"),
      desc: L("Görüntüden tespit, sınıflandırma ve model eğitimi.", "Detection from images, classification and model training."),
      tools: [L("Makine öğrenmesi", "Machine learning"), L("Görüntü işleme", "Image processing"), L("OpenCV")],
    },
    {
      icon: "design", title: L("Arayüz ve görsel tasarım", "Interface and visual design"),
      desc: L("Ekran tasarımından afiş ve sosyal medya içeriğine kadar.", "From screen design to posters and social media content."),
      tools: [L("Figma"), L("Adobe Photoshop"), L("Qt Designer")],
    },
    {
      icon: "drone", title: L("Simülasyon ve otonom sistemler", "Simulation and autonomous systems"),
      desc: L("Sensör benzetimi, görev planlama ve yer istasyonu yazılımları.", "Sensor emulation, mission planning and ground station software."),
      tools: [L("ROS/Gazebo"), L("Mission Planner"), L("QGroundControl")],
    },
    {
      icon: "team", title: L("Ekip yönetimi ve eğitim", "Team leadership and teaching"),
      desc: L("Takım kaptanlığı, topluluk başkanlığı ve öğrenci mentorluğu.", "Team captain, society president and student mentor."),
      tools: [L("Proje planlama", "Project planning"), L("Koordinasyon", "Coordination"), L("Mentorluk", "Mentoring"), L("Etkinlik yönetimi", "Event management")],
    },
  ];

  return { projects, experiences, skills };
})();
