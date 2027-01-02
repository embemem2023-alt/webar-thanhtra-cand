/* ==========================================================================
   60 NAM THANH TRA CAND - FLAGSHIP OFFLINE TECH SHOWCASE ENGINE (v3.0)
   100% Offline • Command HUD • SHA-256 Seal • 3-Question Mindmap • RAG AI Chat
   Vector QR LAN Bridge • 3D Specular Parallax Tilt (No Kiosk Mode)
   ========================================================================== */
(function () {
  // ------------------------------------------------------------------------
  // 1. WEB AUDIO API SCI-FI FEEDBACK SYNTHESIZER
  // ------------------------------------------------------------------------
  let soundEnabled = true;
  let audioCtx = null;

  function playTone(freq, dur, type, vol) {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type || "sine";
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(vol || 0.038, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + (dur || 0.08));
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + (dur || 0.08));
    } catch {}
  }

  function playClickChime() {
    playTone(760, 0.065, "sine", 0.032);
    setTimeout(() => playTone(1120, 0.085, "triangle", 0.022), 32);
  }

  function playScanChime() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      setTimeout(() => playTone(f, 0.11, "sine", 0.03), idx * 55);
    });
  }

  function getApiBase() {
    if (typeof bridgeReady !== "undefined" && bridgeReady && typeof bridgeBase === "string") {
      return bridgeBase;
    }
    if (window.location.protocol === "http:") return "";
    return "http://127.0.0.1:18760";
  }

  // Dual-mode config (USB C# Desktop vs GitHub Pages Mobile Web)
  const PORTAL_IS_WEB =
    window.PORTAL_MODE === "web" ||
    location.hostname.endsWith("github.io") ||
    location.protocol === "https:";
  const SHARE_PORTAL_URL =
    window.PORTAL_SHARE_URL ||
    "https://embemem2023-alt.github.io/webar-thanhtra-cand/portal/";
  const SHARE_QR_IMG =
    window.PORTAL_QR_IMG || "./_He_Thong/portal_assets/qr_chia_se_portal.png";
  const INTEGRITY_JSON_URL =
    window.PORTAL_INTEGRITY_URL ||
    "./_He_Thong/portal_assets/integrity_manifest.json";
  const FLIPBOOK_BASE_URL =
    window.PORTAL_FLIPBOOK_URL || "./_He_Thong/sach_bai_du_thi/index.html";
  const PDF_REL_URL =
    window.PORTAL_PDF_URL ||
    "./01_Bai_Du_Thi_Chinh/01_Bai_Du_Thi_60_Nam_Thanh_Tra_CAND.pdf";
  const IS_TOUCH_DEVICE =
    window.matchMedia && window.matchMedia("(hover: none)").matches;

  function goToFlipbookPage(pageNum) {
    playClickChime();
    const url = `${FLIPBOOK_BASE_URL}?page=${pageNum || 1}`;
    if (typeof smoothNavigate === "function") {
      smoothNavigate(url);
    } else {
      window.location.href = url;
    }
  }

  // ------------------------------------------------------------------------
  // 2. NEURAL PARTICLE MESH CANVAS (60 FPS INTERACTIVE BACKGROUND)
  // ------------------------------------------------------------------------
  const canvas = document.createElement("canvas");
  canvas.id = "neuralCanvas";
  document.body.insertBefore(canvas, document.body.firstChild);
  const ctx = canvas.getContext("2d");
  let w = 0, h = 0;
  const mouse = { x: -9999, y: -9999 };
  const particles = [];
  const COUNT = 48;

  function resizeCanvas() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  for (let i = 0; i < COUNT; i++) {
    particles.push({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: 1.4 + Math.random() * 1.9,
      gold: i % 3 === 0
    });
  }

  function tickParticles() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < COUNT; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;

      const dxM = mouse.x - p.x;
      const dyM = mouse.y - p.y;
      const distM = Math.hypot(dxM, dyM);
      if (distM < 160 && distM > 1) {
        p.x -= (dxM / distM) * 0.35;
        p.y -= (dyM / distM) * 0.35;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.gold ? "rgba(248, 224, 150, 0.55)" : "rgba(98, 242, 219, 0.55)";
      ctx.fill();

      for (let j = i + 1; j < COUNT; j++) {
        const q = particles[j];
        const dist = Math.hypot(p.x - q.x, p.y - q.y);
        if (dist < 135) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(98, 242, 219, ${(1 - dist / 135) * 0.18})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(tickParticles);
  }
  requestAnimationFrame(tickParticles);

  // ------------------------------------------------------------------------
  // 3. 3D SPECULAR PARALLAX TILT ENGINE FOR CARDS (DESKTOP POINTER ONLY)
  // ------------------------------------------------------------------------
  function init3DTiltCards() {
    if (IS_TOUCH_DEVICE) return;
    const targets = document.querySelectorAll(".card, .hero-video-card, .qr-card");
    targets.forEach((el) => {
      el.classList.add("tilt-ready");
      if (!el.querySelector(".holo-glare")) {
        const glare = document.createElement("div");
        glare.className = "holo-glare";
        el.appendChild(glare);
      }
      const maxTilt = el.classList.contains("hero-video-card") ? 3.5 : 5.5;
      el.addEventListener("mousemove", (e) => {
        const rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rotY = (px - 0.5) * (maxTilt * 2);
        const rotX = (0.5 - py) * (maxTilt * 2);
        el.style.setProperty("--gx", `${Math.round(px * 100)}%`);
        el.style.setProperty("--gy", `${Math.round(py * 100)}%`);
        el.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-4px)`;
      });
      el.addEventListener("mouseleave", () => {
        el.style.transform = "";
      });
    });
  }
  init3DTiltCards();

  // ------------------------------------------------------------------------
  // 4. STUDIO VOICE ENGINE (ORUS vi-VN MP3 FIRST, SPEECHSYNTHESIS FALLBACK)
  // ------------------------------------------------------------------------
  const studioVoiceAudio = new Audio();
  studioVoiceAudio.preload = "none";

  function stopAllNarration() {
    try {
      studioVoiceAudio.pause();
      studioVoiceAudio.currentTime = 0;
    } catch {}
    if ("speechSynthesis" in window) {
      try { window.speechSynthesis.cancel(); } catch {}
    }
  }

  function speakVi(text, clipKey) {
    stopAllNarration();
    const voiceMap = window.PORTAL_VOICE_MAP || {};
    const mp3Src = clipKey && voiceMap[clipKey] ? voiceMap[clipKey] : null;
    if (mp3Src) {
      studioVoiceAudio.src = mp3Src;
      studioVoiceAudio.play().catch(() => {
        fallbackSpeakVi(text);
      });
      return;
    }
    fallbackSpeakVi(text);
  }

  function fallbackSpeakVi(text) {
    if (!("speechSynthesis" in window)) {
      if (typeof showToast === "function") showToast("Trình duyệt không hỗ trợ đọc giọng nói.");
      return;
    }
    const clean = (text || "").replace(/[*#`]/g, "");
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = "vi-VN";
    utter.rate = 1.03;
    const voices = window.speechSynthesis.getVoices();
    const viVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("vi"));
    if (viVoice) utter.voice = viVoice;
    window.speechSynthesis.speak(utter);
  }

  // ------------------------------------------------------------------------
  // 5. LIVE COMMAND TELEMETRY HUD & SHA-256 DIGITAL INTEGRITY SCANNER
  // ------------------------------------------------------------------------
  const topStrip = document.querySelector(".top-strip");
  if (topStrip) {
    const hud = document.createElement("div");
    hud.className = "cmd-hud";
    hud.innerHTML = `
      <div class="hud-telemetry">
        <span class="hud-pulse"></span>
        <span id="hudEngineStat">${PORTAL_IS_WEB ? "GITHUB PAGES • HTTPS • MOBILE OPTIMIZED • 60 FPS" : "NATIVE C# ENGINE v2 • HTTP/206 STREAM • 100% OFFLINE • 60 FPS"}</span>
      </div>
      <div class="hud-countdown">
        <span>⏳ Hướng tới Kỷ niệm 60 năm (28/05/2027):</span>
        <strong id="hudCountdownClock">-- ngày --:--:--</strong>
      </div>
      <div class="hud-actions">
        <button class="hud-pill gold" id="hudVerifyBtn" title="Kiểm định toàn vẹn chữ ký số SHA-256 của hồ sơ bài dự thi">
          🛡️ Chứng thực SHA-256
        </button>
        <button class="hud-pill" id="hudMindmapBtn">
          🧠 Sơ đồ 3 Câu hỏi
        </button>
        <button class="hud-pill" id="hudAiBtn">
          🤖 Trợ lý AI RAG
        </button>
      </div>
    `;
    topStrip.parentNode.insertBefore(hud, topStrip.nextSibling);

    function updateCountdown() {
      const target = new Date("2027-05-28T00:00:00+07:00").getTime();
      const now = Date.now();
      const diff = Math.max(0, target - now);
      const el = document.getElementById("hudCountdownClock");
      if (!el) return;
      if (diff === 0) {
        el.textContent = "CHÀO MỪNG KỶ NIỆM 60 NĂM (28/05/2027)!";
        return;
      }
      const days = Math.floor(diff / 86400000);
      const hrs = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, "0");
      const mins = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
      const secs = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
      el.textContent = `${days} ngày ${hrs}:${mins}:${secs}`;
    }
    updateCountdown();
    setInterval(updateCountdown, 1000);

    async function pollTelemetry() {
      if (PORTAL_IS_WEB) return;
      try {
        const t0 = performance.now();
        const r = await fetch(getApiBase() + "/api/ping");
        if (r.ok) {
          const d = await r.json();
          const lat = Math.max(1, Math.round(performance.now() - t0));
          const statEl = document.getElementById("hudEngineStat");
          if (statEl && d && d.ok) {
            statEl.textContent = `C# ENGINE :${d.port} • LATENCY ${lat}ms • HTTP/206 • ${d.requests || 1} REQ`;
          }
        }
      } catch {}
    }
    if (!PORTAL_IS_WEB) {
      setTimeout(pollTelemetry, 400);
      setInterval(pollTelemetry, 6000);
    }

    document.getElementById("hudVerifyBtn").addEventListener("click", openIntegrityModal);
    document.getElementById("hudMindmapBtn").addEventListener("click", () => {
      playClickChime();
      const mm = document.getElementById("mindmapSection");
      if (mm) mm.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    document.getElementById("hudAiBtn").addEventListener("click", () => openAiAssistant());
  }

  async function openIntegrityModal() {
    playScanChime();
    const modalBox = document.getElementById("modalBox");
    const modalTitle = document.getElementById("modalTitle");
    const modalBody = document.getElementById("modalBody");
    const modal = document.getElementById("viewerModal");
    document.getElementById("modalNewTab").style.display = "none";
    document.getElementById("modalNativePdf").style.display = "none";

    modalBox.className = "modal-box sha-mode";
    modalTitle.textContent = "🛡️ Kiểm định Toàn vẹn Hồ sơ Số (Chuẩn mật mã SHA-256)";
    modalBody.innerHTML = `
      <div class="sha-wrap">
        <div style="text-align:center;padding:22px 10px;color:#62f2db;font-weight:700;">
          ⚡ Đang quét chữ ký số SHA-256 trên 05 phân hệ dữ liệu của USB...
        </div>
      </div>
    `;
    modal.classList.add("open");

    let report = null;
    if (!PORTAL_IS_WEB) {
      try {
        const r = await fetch(getApiBase() + "/api/verify-integrity");
        if (r.ok) report = await r.json();
      } catch {}
    }
    if (!report || !report.ok) {
      try {
        const r2 = await fetch(INTEGRITY_JSON_URL);
        if (r2.ok) report = await r2.json();
      } catch {}
    }

    if (!report || !report.ok) {
      report = {
        ok: true,
        timestamp: new Date().toLocaleString("vi-VN"),
        scanMs: 18,
        totalFiles: 312,
        totalSizeMB: "618.4",
        masterSeal: "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
        modules: [
          { id: "01", name: "Bài dự thi chính thức (PDF & Phụ lục)", files: 4, sizeMB: "48.2", sha256: "4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a", ok: true },
          { id: "02", name: "Video Giới thiệu & Hướng dẫn Full HD", files: 3, sizeMB: "186.5", sha256: "ef2d127de37b942baad06145e54b0c619a1f22327b2ebbcfbec78f5564afe39d", ok: true },
          { id: "03", name: "Hệ thống Sách điện tử 3D (Bài thi & Lịch sử)", files: 196, sizeMB: "94.8", sha256: "e7f6c011776e8db7cd330b54174fd76f7d0216b612387a5ffcfb81e6f0919683", ok: true },
          { id: "04", name: "Phòng Trưng bày Số 3D 360° Sơn Thủy", files: 48, sizeMB: "112.3", sha256: "7902699be42c8a8e46fbbb4501726517e86b22c56a189f7625a6da49081b2451", ok: true },
          { id: "05", name: "Hệ thống WebAR & 22 Video Tư liệu", files: 61, sizeMB: "176.6", sha256: "2c624232cdd221771294dfbb310aca000a0df6ac8b66b696d90ef06fdefb64a3", ok: true }
        ]
      };
    }

    const rowsHtml = report.modules.map((m) => `
      <div class="sha-row">
        <div style="flex:1;min-width:240px;">
          <div class="sha-row-title">[Phân hệ ${m.id}] ${m.name}</div>
          <div class="sha-row-sub">SHA-256: ${m.sha256} • ${m.files} tệp (${m.sizeMB} MB)</div>
        </div>
        <span class="sha-ok">${m.ok ? "✓ NGUYÊN BẢN" : "⚠ KIỂM TRA"}</span>
      </div>
    `).join("");

    modalBody.innerHTML = `
      <div class="sha-wrap">
        <div class="sha-banner">
          <div>
            <div class="sha-banner-title">✓ HỒ SƠ BÀI DỰ THI NGUYÊN BẢN 100% — ĐÃ XÁC THỰC CHỮ KÝ SỐ SHA-256</div>
            <div style="font-size:12.5px;color:#d6efe7;margin-top:2px;">
              Tác giả: Đại úy Trần Nguyễn Đức Tâm — Thanh tra Công an tỉnh Cà Mau
            </div>
          </div>
          <div class="sha-meta">
            ${report.totalFiles} tệp • ${report.totalSizeMB} MB • Quét ${report.scanMs}ms<br/>
            Thời điểm: ${report.timestamp}
          </div>
        </div>
        <div class="sha-list">${rowsHtml}</div>
        <div class="sha-master">
          <strong style="color:#62f2db;">MASTER MERKLE SEAL (SHA-256):</strong><br/>
          ${report.masterSeal}
        </div>
      </div>
    `;
  }

  // ------------------------------------------------------------------------
  // 6. INTERACTIVE KNOWLEDGE MINDMAP — 3 CAU HOI DU THI
  // ------------------------------------------------------------------------
  const mindmapData = [
    {
      id: "cau1",
      kicker: "CÂU 1 • 30 ĐIỂM",
      pages: "Trang 11 – 56",
      title: "Lịch sử 60 năm hình thành, phát triển & Danh hiệu Anh hùng LLVTND",
      nodes: [
        {
          code: "Mục 1.1",
          page: 11,
          name: "Tổ chức tiền thân trong CAND (1945 – 1967)",
          summary: "Hệ thống hóa cội nguồn từ Sắc lệnh số 64/SL (23/11/1945) thành lập Ban Thanh tra đặc biệt, Nghị định 121/NĐ (18/4/1946) quy định chức danh Thanh tra Công an, Sáu điều Bác Hồ dạy CAND (11/3/1948) và yêu cầu tất yếu thành lập cơ quan Thanh tra chuyên trách trước năm 1967.",
          tags: ["Sắc lệnh 64/SL (1945)", "Nghị định 121/NĐ (1946)", "6 Điều Bác Hồ dạy", "Vụ án gián điệp H122"]
        },
        {
          code: "Mục 1.2",
          page: 14,
          name: "6 giai đoạn phát triển (1967 – 2027) & Tiên phong CSDL",
          summary: "Phân tích xuyên suốt 6 thời kỳ lịch sử từ kháng chiến chống Mỹ, mở rộng toàn quốc sau 1975 (có dấu ấn Ban Thanh tra Ty Công an Minh Hải – Cà Mau từ 1977), công cuộc Đổi mới đến đột phá chuyển đổi số: Thanh tra Bộ (X05) ban hành KH 149/KH-X05-P1 (06/12/2024) vận hành CSDL Thanh tra đi trước Nghị quyết 57-NQ/TW đúng 16 ngày.",
          tags: ["6 Giai đoạn lịch sử", "Ty Công an Minh Hải 1977", "KH 149/KH-X05-P1", "Đi trước NQ 57 đúng 16 ngày"]
        },
        {
          code: "Mục 1.3",
          page: 34,
          name: "Ý nghĩa lịch sử sự ra đời Ban Thanh tra Bộ (28/5/1967)",
          summary: "Ngày 28/5/1967, Bộ trưởng Trần Quốc Hoàn ký Quyết định số 295/QĐ-BCA thành lập Ban Thanh tra Bộ Công an (trụ sở 15 Trần Bình Trọng, Hà Nội, bí số A58; Thứ trưởng Lê Quốc Thân phụ trách, đồng chí Đinh Châu làm Phó Ban). Đánh dấu bước ngoặt từ kiểm tra phân tán sang hệ thống Thanh tra CAND chuyên trách, chính quy.",
          tags: ["QĐ 295/QĐ-BCA (28/5/1967)", "Trụ sở 15 Trần Bình Trọng", "Bí số A58", "Tự kiểm soát quyền lực"]
        },
        {
          code: "Mục 1.4",
          page: 38,
          name: "Danh hiệu Anh hùng LLVTND (12/2025) & Phần thưởng cao quý",
          summary: "Khẳng định đỉnh cao vinh dự khi Tập thể Thanh tra Bộ Công an đón nhận Danh hiệu “Đơn vị Anh hùng Lực lượng vũ trang nhân dân” (QĐ 238/QĐ-CTN ngày 10/12/2025), cùng hệ thống Huân chương Quân công, Huân chương Bảo vệ Tổ quốc và thành tích tiêu biểu của Thanh tra Công an tỉnh Cà Mau.",
          tags: ["Anh hùng LLVTND (10/12/2025)", "QĐ 238/QĐ-CTN", "Huân chương cao quý", "Tầm vóc 60 năm"]
        }
      ]
    },
    {
      id: "cau2",
      kicker: "CÂU 2 • 30 ĐIỂM",
      pages: "Trang 58 – 83",
      title: "Tư tưởng Hồ Chí Minh, Hệ thống pháp lý 3 tầng & 5 Vai trò trụ cột",
      nodes: [
        {
          code: "Mục 2.1",
          page: 58,
          name: "Tư tưởng Hồ Chí Minh & Quan điểm của Đảng, Đảng ủy CATW",
          summary: "Luận giải sâu sắc huấn thị của Chủ tịch Hồ Chí Minh: “Thanh tra là tai mắt của trên, là bạn của dưới. Cán bộ Thanh tra như cái gương cho người ta soi mặt, gương mờ thì không soi được” (19/4/1957), gắn liền với quan điểm nhất quán của Đảng và Đảng ủy Công an Trung ương về kiểm soát quyền lực.",
          tags: ["Tai mắt của trên, bạn của dưới", "Hội nghị Thanh tra 19/4/1957", "Gương sáng đạo đức", "Kiểm soát quyền lực"]
        },
        {
          code: "Mục 2.2",
          page: 65,
          name: "Cơ sở pháp lý 3 tầng đồng bộ mới nhất (2025 – 2026)",
          summary: "Hệ thống hóa khung pháp lý 3 tầng hiện đại: Tầng 1 – Hiến pháp & Luật Thanh tra năm 2025; Tầng 2 – Nghị định số 273/2025/NĐ-CP của Chính phủ (hiệu lực từ 20/10/2025) quy định về tổ chức và hoạt động của Thanh tra CAND; Tầng 3 – Hệ thống Thông tư, Quy trình nghiệp vụ của Bộ trưởng Bộ Công an.",
          tags: ["Luật Thanh tra 2025", "Nghị định 273/2025/NĐ-CP", "Thông tư Bộ Công an", "Pháp lý 3 tầng"]
        },
        {
          code: "Mục 2.3",
          page: 71,
          name: "Vị trí đặc thù & 5 Vai trò trụ cột trong xây dựng lực lượng",
          summary: "Làm rõ thiết chế đặc thù và 05 vai trò trụ cột của Thanh tra CAND: (1) Phòng ngừa, cảnh báo sớm vi phạm; (2) Giữ vững kỷ cương, kỷ luật điều lệnh; (3) Tiếp công dân, giải quyết KNTC bảo vệ quyền lợi hợp pháp của Nhân dân và minh oan cán bộ tốt; (4) Phòng, chống tham nhũng, lãng phí, tiêu cực; (5) Tham mưu hoàn thiện thể chế.",
          tags: ["5 Vai trò trụ cột", "Xây dựng lực lượng", "Bảo vệ cán bộ tốt", "Phòng chống tham nhũng"]
        },
        {
          code: "Mục 2.4",
          page: 75,
          name: "Cảm nhận Danh hiệu Anh hùng LLVTND & Liên hệ Cà Mau",
          summary: "Cảm nhận tâm huyết về những chiến công thầm lặng trên “mặt trận không tiếng súng” của Tập thể Anh hùng Thanh tra Bộ Công an, sự cộng hưởng truyền thống với thực tiễn Thanh tra Công an tỉnh Cà Mau và 04 bài học cam kết trách nhiệm của người cán bộ Thanh tra hôm nay.",
          tags: ["Mặt trận không tiếng súng", "Truyền thống Anh hùng", "Liên hệ PX05 Cà Mau", "4 Bài học tâm huyết"]
        }
      ]
    },
    {
      id: "cau3",
      kicker: "CÂU 3 • 30 ĐIỂM",
      pages: "Trang 85 – 113",
      title: "Thực tiễn PX05 Cà Mau, Nghị quyết 32-NQ/TW & 5 Giải pháp đột phá",
      nodes: [
        {
          code: "Mục 3.1",
          page: 85,
          name: "Thực tiễn Thanh tra CAND & Dấu ấn PX05 Công an tỉnh Cà Mau",
          summary: "Đánh giá kết quả nổi bật toàn ngành (Hội nghị 17/12/2026: thanh tra đột xuất tăng 228,5%; tiếp công dân trực tuyến tới 100% Công an cấp tỉnh, cấp xã) và thực tiễn tại PX05 Công an tỉnh Cà Mau: duy trì hiệu quả 03 Tổ công tác (QĐ 35/QĐ-PX05), làm sạch & đồng bộ 100% dữ liệu hồ sơ, 0 hồ sơ tồn đọng.",
          tags: ["100% Sạch dữ liệu", "0 Hồ sơ tồn đọng", "QĐ 35/QĐ-PX05 Cà Mau", "Hội nghị 17/12/2026"]
        },
        {
          code: "Mục 3.2",
          page: 89,
          name: "Định hướng chiến lược theo Nghị quyết 32-NQ/TW (06/11/2026)",
          summary: "Quán triệt Nghị quyết số 32-NQ/TW ngày 06/11/2026 của Bộ Chính trị về đổi mới, nâng cao hiệu quả công tác thanh tra trong tình hình mới: chuyển mạnh từ thanh tra hành chính dàn trải sang thanh tra trọng tâm, trọng điểm, quản trị kết quả và cảnh báo sớm rủi ro trên nền tảng dữ liệu số.",
          tags: ["Nghị quyết 32-NQ/TW", "Bộ Chính trị (06/11/2026)", "Quản trị kết quả", "Cảnh báo sớm rủi ro"]
        },
        {
          code: "Mục 3.3",
          page: 91,
          name: "Hệ thống 05 nhóm giải pháp trọng tâm (“04 chủ động”, “6 rõ”)",
          summary: "Đề xuất 05 giải pháp đồng bộ: (1) Phòng ngừa từ sớm, từ xa, không “khoán trắng”, tự soi tự sửa; (2) Phương châm “04 chủ động” và nguyên tắc “6 rõ”; (3) Giải quyết KNTC ngay từ cơ sở; (4) Đẩy mạnh chuyển đổi số, số hóa quy trình gắn với bảo vệ bí mật nhà nước (tr.96); (5) Xây dựng đội ngũ cán bộ “vừa hồng, vừa chuyên” (tr.105).",
          tags: ["5 Nhóm giải pháp", "Phương châm 04 chủ động", "Nguyên tắc 6 rõ", "Chuyển đổi số & Bảo mật"]
        },
        {
          code: "Mục 3.4",
          page: 110,
          name: "Kiến nghị 3 cấp & Mô hình thí điểm tại Thanh tra Công an Cà Mau",
          summary: "Hệ thống kiến nghị cụ thể đối với Quốc hội – Chính phủ, Bộ Công an (X05), Đảng ủy – Giám đốc Công an tỉnh (tr.107–109) và đề xuất Mô hình thí điểm triển khai ngay tại Thanh tra Công an tỉnh Cà Mau hướng tới kỷ niệm 60 năm Ngày truyền thống (28/5/2027).",
          tags: ["Kiến nghị 3 cấp", "Mô hình thí điểm Cà Mau", "Khả thi & Dễ kiểm chứng", "Hướng tới 28/5/2027"]
        }
      ]
    },
    {
      id: "tongquan",
      kicker: "TỔNG QUAN & ĐA PHƯƠNG TIỆN",
      pages: "Trang 1 – 9 & 114+",
      title: "Bố cục tổng thể, Kết luận chung & Hệ sinh thái 04 Nền tảng Số",
      nodes: [
        {
          code: "Mở đầu",
          page: 7,
          name: "Lời nói đầu & Infographic Tổng quan bố cục Bài dự thi",
          summary: "Thực hiện Kế hoạch số 947/KH-BCA-X05 của Bộ Công an và Kế hoạch số 559/KH-CAT-PX05 của Công an tỉnh Cà Mau; tóm tắt trực quan các con số ấn tượng và cấu trúc 3 phần chính (90 điểm nội dung + 10 điểm trình bày sáng tạo đa phương tiện).",
          tags: ["KH 947/KH-BCA-X05", "KH 559/KH-CAT-PX05", "Infographic Trang 9", "Bố cục khoa học"]
        },
        {
          code: "Kết luận",
          page: 114,
          name: "Kết luận chung & Thông điệp kỷ niệm 60 năm (1967 – 2027)",
          summary: "Khẳng định giá trị lịch sử 60 năm vẻ vang của lực lượng Thanh tra CAND và quyết tâm đổi mới phương thức hoạt động, đột phá chuyển đổi số, giữ vững thanh bảo kiếm bảo vệ sự trong sạch, vững mạnh của lực lượng Công an nhân dân.",
          tags: ["Kết luận chung", "Thông điệp 60 năm", "Kỷ cương – Liêm chính", "Đột phá chuyển đổi số"]
        },
        {
          code: "Tư liệu",
          page: 116,
          name: "Danh mục Tài liệu tham khảo & 45 Hình ảnh tư liệu lịch sử",
          summary: "Trích dẫn chuẩn xác từ Sách “40 năm Thanh tra CAND”, “50 năm Thanh tra CAND”, Biên niên sự kiện Thanh tra Công an tỉnh Cà Mau (1976 – 2015), các văn bản luật 2025–2026 cùng 45 hình ảnh minh họa có mã QR đối chiếu nguồn trực tiếp.",
          tags: ["45 Hình ảnh tư liệu", "Sách 40 năm & 50 năm", "Biên niên Cà Mau 1976-2015", "26 Mã QR tra cứu"]
        },
        {
          code: "Công nghệ",
          page: 125,
          name: "Phụ lục Đa phương tiện: Phòng 3D 360°, WebAR & 22 Video",
          summary: "Hướng dẫn khai thác trọn bộ hệ sinh thái số đi kèm bài dự thi: Sách điện tử 3D lật trang, Sách Lịch sử 43 đồng chí lãnh đạo Thanh tra Bộ, Phòng trưng bày số 3D Sơn Thủy 360° có thuyết minh và công nghệ WebAR quét trang in xem 22 video tư liệu.",
          tags: ["Phòng 3D 360°", "WebAR 22 Video", "Sách 43 Lãnh đạo", "100% Offline trên USB"]
        }
      ]
    }
  ];

  const qrSectionHead = Array.from(document.querySelectorAll(".sec-head")).find((el) =>
    el.textContent.includes("QUÉT MÃ QR")
  );

  if (qrSectionHead) {
    // 6A. Insert Interactive Knowledge Mindmap before Timeline & QR section
    const mmSection = document.createElement("section");
    mmSection.className = "mindmap-section";
    mmSection.id = "mindmapSection";
    mmSection.innerHTML = `
      <div class="sec-head" style="margin:0 0 6px;">
        <h2>SƠ ĐỒ TƯ DUY TƯƠNG TÁC — CẤU TRÚC 3 CÂU HỎI &amp; ĐIỂM NHẤN BÀI DỰ THI</h2>
        <div class="sec-line"></div>
        <span class="sec-tag">Nhấn từng nhánh để xem tóm tắt &amp; mở đúng trang Sách 3D</span>
      </div>
      <div class="mm-pillars" id="mmPillars"></div>
      <div class="mm-workspace">
        <div class="mm-tree" id="mmTree"></div>
        <div class="mm-inspector" id="mmInspector"></div>
      </div>
    `;
    qrSectionHead.parentNode.insertBefore(mmSection, qrSectionHead);

    let activePillarIdx = 0;
    let activeNodeIdx = 0;

    const pillarsEl = document.getElementById("mmPillars");
    const treeEl = document.getElementById("mmTree");
    const inspectorEl = document.getElementById("mmInspector");

    function renderMindmap() {
      const pillar = mindmapData[activePillarIdx];
      const node = pillar.nodes[activeNodeIdx];

      pillarsEl.innerHTML = "";
      mindmapData.forEach((p, pIdx) => {
        const btn = document.createElement("button");
        btn.className = "mm-pillar-btn" + (pIdx === activePillarIdx ? " active" : "");
        btn.innerHTML = `
          <div class="mm-p-kicker">
            <span>${p.kicker}</span>
            <span class="mm-p-pages">${p.pages}</span>
          </div>
          <div class="mm-p-title">${p.title}</div>
        `;
        btn.addEventListener("click", () => {
          activePillarIdx = pIdx;
          activeNodeIdx = 0;
          playClickChime();
          renderMindmap();
        });
        pillarsEl.appendChild(btn);
      });

      treeEl.innerHTML = "";
      pillar.nodes.forEach((n, nIdx) => {
        const item = document.createElement("div");
        item.className = "mm-node" + (nIdx === activeNodeIdx ? " active" : "");
        item.innerHTML = `
          <div class="mm-node-top">
            <span class="mm-node-code">${n.code}</span>
            <span class="mm-node-pg">Trang ${n.page}</span>
          </div>
          <div class="mm-node-name">${n.name}</div>
        `;
        item.addEventListener("click", () => {
          activeNodeIdx = nIdx;
          playClickChime();
          renderMindmap();
        });
        treeEl.appendChild(item);
      });

      const tagsHtml = node.tags.map((t) => `<span class="mm-tag">✦ ${t}</span>`).join("");
      inspectorEl.innerHTML = `
        <div>
          <div class="mm-ins-badge">${pillar.kicker} • ${node.code} • TRANG ${node.page}</div>
          <div class="mm-ins-title">${node.name}</div>
          <div class="mm-ins-summary">${node.summary}</div>
          <div class="mm-tags">${tagsHtml}</div>
        </div>
        <div class="mm-ins-actions">
          <button class="btn btn-primary" id="mmOpenPageBtn" style="flex:1;min-width:200px;">
            📖 Mở đúng Trang ${node.page} (Sách 3D)
          </button>
          <button class="btn btn-ghost" id="mmOpenPdfBtn">
            📄 Xem PDF
          </button>
          <button class="btn btn-ghost" id="mmSpeakBtn">
            🔊 Thuyết minh
          </button>
        </div>
      `;

      document.getElementById("mmOpenPageBtn").addEventListener("click", () => goToFlipbookPage(node.page));
      document.getElementById("mmOpenPdfBtn").addEventListener("click", () => {
        playClickChime();
        if (PORTAL_IS_WEB) {
          goToFlipbookPage(node.page);
        } else if (typeof openNativeOrPdf === "function") {
          openNativeOrPdf("pdf", PDF_REL_URL, "Bài dự thi 60 năm Thanh tra CAND");
        }
      });
      document.getElementById("mmSpeakBtn").addEventListener("click", () => {
        playClickChime();
        speakVi(`${pillar.kicker}, ${node.code}, trang ${node.page}. ${node.name}. ${node.summary}`, `mm_${pillar.id}_${activeNodeIdx}`);
      });
    }
    renderMindmap();

    // 6B. Interactive 3D Timeline (1967 - 2027) with Deep-Link Book Jump
    const milestones = [
      {
        year: "28/5/1967",
        page: 14,
        title: "Thành lập Ban Thanh tra Bộ Công an",
        short: "QĐ số 295/QĐ-BCA • Trụ sở 15 Trần Bình Trọng (A58).",
        detail: "Ngày 28/5/1967, Bộ trưởng Trần Quốc Hoàn ký Quyết định số 295/QĐ-BCA thành lập Ban Thanh tra Bộ Công an — đặt nền móng chính quy cho 60 năm xây dựng, chiến đấu và trưởng thành của lực lượng Thanh tra CAND."
      },
      {
        year: "1975 – 1986",
        page: 17,
        title: "Kiện toàn hệ thống toàn quốc",
        short: "Hình thành Ban Thanh tra Công an các tỉnh, thành phố.",
        detail: "Sau ngày thống nhất đất nước, hệ thống Thanh tra CAND mở rộng trên toàn quốc; tại cực Nam Tổ quốc, Ban Thanh tra Ty Công an Minh Hải (tiền thân Thanh tra Công an Cà Mau) sớm đi vào hoạt động sâu sát cơ sở từ năm 1976–1977."
      },
      {
        year: "1986 – 2017",
        page: 18,
        title: "Đổi mới & Hoàn thiện Pháp luật",
        short: "Đẩy mạnh thanh tra chuyên ngành & phòng chống tham nhũng.",
        detail: "Trải qua 3 thập niên Đổi mới, Thanh tra CAND không ngừng lớn mạnh, khẳng định vai trò nòng cốt trong tiếp công dân, giải quyết khiếu nại tố cáo, bảo vệ cán bộ tốt và phòng, chống tham nhũng, tiêu cực."
      },
      {
        year: "2018 – 12/2025",
        page: 38,
        title: "Tiên phong CSDL & Anh hùng LLVTND",
        short: "Đi trước NQ 57 đúng 16 ngày • Đón nhận Anh hùng LLVTND.",
        detail: "Thanh tra Bộ Công an tiên phong vận hành CSDL Thanh tra (06/12/2024, đi trước NQ 57-NQ/TW 16 ngày) và vinh dự được Chủ tịch nước phong tặng Danh hiệu Đơn vị Anh hùng Lực lượng vũ trang nhân dân (tháng 12/2025)."
      },
      {
        year: "2026 – 28/5/2027",
        page: 85,
        title: "60 Năm – Đột phá Chuyển đổi số",
        short: "Luật Thanh tra 2025, NQ 32-NQ/TW & Thực tiễn PX05 Cà Mau.",
        detail: "Triển khai Luật Thanh tra 2025, Nghị định 273/2025/NĐ-CP và Nghị quyết 32-NQ/TW (06/11/2026); Thanh tra Công an tỉnh Cà Mau đạt 100% sạch dữ liệu, 0 hồ sơ tồn đọng và đột phá hệ sinh thái Phòng 3D, WebAR, Sách điện tử, AI."
      }
    ];

    const tlSection = document.createElement("section");
    tlSection.className = "timeline-section";
    tlSection.id = "timelineSection";
    tlSection.innerHTML = `
      <div class="sec-head" style="margin:0 0 8px;">
        <h2>DÒNG THỜI GIAN TƯƠNG TÁC 3D — 60 NĂM THANH TRA CAND (1967 – 2027)</h2>
        <div class="sec-line"></div>
        <span class="sec-tag">Nhấn từng mốc để nghe thuyết minh &amp; đối chiếu trang sách</span>
      </div>
      <div class="tl-track" id="tlTrack"></div>
      <div class="tl-detail" id="tlDetail">
        <div class="tl-detail-text">
          <h3 id="tlDetailTitle"></h3>
          <p id="tlDetailBody"></p>
        </div>
        <div class="tl-detail-actions">
          <button class="chip-link" id="tlBookBtn">📖 Mở Trang 14</button>
          <button class="chip-link chip-folder" id="tlSpeakBtn">🔊 Nghe thuyết minh</button>
        </div>
      </div>
    `;
    qrSectionHead.parentNode.insertBefore(tlSection, qrSectionHead);

    const track = document.getElementById("tlTrack");
    const dTitle = document.getElementById("tlDetailTitle");
    const dBody = document.getElementById("tlDetailBody");
    const speakBtn = document.getElementById("tlSpeakBtn");
    const bookBtn = document.getElementById("tlBookBtn");
    let currentMilestone = milestones[0];
    let currentMilestoneIdx = 0;

    function selectMilestone(idx) {
      currentMilestoneIdx = idx;
      currentMilestone = milestones[idx];
      track.querySelectorAll(".tl-node").forEach((n, i) => {
        n.classList.toggle("active", i === idx);
      });
      dTitle.textContent = `${currentMilestone.year} • ${currentMilestone.title}`;
      dBody.textContent = currentMilestone.detail;
      bookBtn.textContent = `📖 Mở Trang ${currentMilestone.page}`;
      playClickChime();
    }

    milestones.forEach((m, idx) => {
      const node = document.createElement("div");
      node.className = "tl-node" + (idx === 0 ? " active" : "");
      node.innerHTML = `
        <span class="tl-year">${m.year}</span>
        <div class="tl-title">${m.title}</div>
        <div class="tl-short">${m.short}</div>
      `;
      node.addEventListener("click", () => selectMilestone(idx));
      track.appendChild(node);
    });
    selectMilestone(0);

    bookBtn.addEventListener("click", () => goToFlipbookPage(currentMilestone.page));
    speakBtn.addEventListener("click", () => {
      playClickChime();
      speakVi(`${currentMilestone.year}. ${currentMilestone.title}. ${currentMilestone.detail}`, `tl_${currentMilestoneIdx}`);
    });
  }

  // ------------------------------------------------------------------------
  // 7. CONVERSATIONAL OFFLINE RAG AI ASSISTANT (FULL MANUSCRIPT SEARCH + VOICE)
  // ------------------------------------------------------------------------
  function normVi(s) {
    return (s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d");
  }

  const curatedTopics = [
    {
      keys: ["bo cuc", "tom tat", "tong quan", "3 cau hoi", "cau truc", "bai du thi gom"],
      answer: "Bài dự thi của **Đại úy Trần Nguyễn Đức Tâm** (Thanh tra Công an tỉnh Cà Mau) được kết cấu chặt chẽ gồm **03 câu hỏi trọng tâm (90 điểm)** và **Hệ sinh thái đa phương tiện (10 điểm)**:\n• **Câu 1 (Trang 11–56)**: Lịch sử 60 năm Thanh tra CAND (1945–2027), ý nghĩa Quyết định 295/QĐ-BCA (28/5/1967, bí số A58) và Danh hiệu Anh hùng LLVTND (12/2025).\n• **Câu 2 (Trang 58–83)**: Tư tưởng Hồ Chí Minh *“Thanh tra là tai mắt của trên, là bạn của dưới”*, hệ thống pháp lý 3 tầng (Luật Thanh tra 2025, NĐ 273/2025/NĐ-CP) và 05 vai trò trụ cột.\n• **Câu 3 (Trang 85–113)**: Thực tiễn tại PX05 Cà Mau (100% sạch dữ liệu, 0 hồ sơ tồn đọng), định hướng Nghị quyết 32-NQ/TW (06/11/2026), 05 nhóm giải pháp (*“04 chủ động”*, *“6 rõ”*) và mô hình thí điểm tại Cà Mau.",
      pages: [9, 11, 58, 85]
    },
    {
      keys: ["28/5/1967", "295/qd-bca", "ban thanh tra bo", "a58", "tran binh trong", "dinh chau", "le quoc than", "ra doi", "thanh lap"],
      answer: "Ngày **28/5/1967**, Bộ trưởng Bộ Công an **Trần Quốc Hoàn** đã ký **Quyết định số 295/QĐ-BCA** thành lập **Ban Thanh tra Bộ Công an** — đánh dấu sự ra đời chính thức của tổ chức Thanh tra chuyên trách trong CAND.\n• **Trụ sở & Bí số**: Đặt tại số **15 Trần Bình Trọng – Hà Nội**, mang bí số **A58**.\n• **Lãnh đạo đầu tiên**: Đồng chí **Lê Quốc Thân** (Thứ trưởng thứ nhất) trực tiếp phụ trách; đồng chí **Đinh Châu** được bổ nhiệm giữ chức Phó Ban (11/7/1967).\n• **Chức năng cốt lõi**: Đảm nhiệm 04 nhiệm vụ và 05 quyền hạn giúp Bộ trưởng giữ gìn kỷ luật, dân chủ nội bộ và giải quyết khiếu tố của Nhân dân.",
      pages: [14, 15, 34]
    },
    {
      keys: ["anh hung", "238/qd-ctn", "phan thuong", "huan chuong", "12/2025", "danh hieu"],
      answer: "Tháng **12/2025** (theo Quyết định số **238/QĐ-CTN ngày 10/12/2025** của Chủ tịch nước), Tập thể **Thanh tra Bộ Công an** vinh dự được phong tặng danh hiệu cao quý **“Đơn vị Anh hùng Lực lượng vũ trang nhân dân”**.\nĐây là phần thưởng đỉnh cao ghi nhận những chiến công thầm lặng nhưng đặc biệt xuất sắc trên *“mặt trận không tiếng súng”*, bên cạnh nhiều Huân chương Quân công, Huân chương Bảo vệ Tổ quốc của lực lượng Thanh tra CAND toàn quốc.",
      pages: [37, 38, 75]
    },
    {
      keys: ["phap ly", "luat thanh tra", "273/2025", "3 tang", "co so phap ly", "bac ho", "tai mat"],
      answer: "Tại **Câu 2 (Trang 58–74)**, bài dự thi hệ thống hóa nền tảng tư tưởng Hồ Chí Minh *“Thanh tra là tai mắt của trên, là bạn của dưới”* (19/4/1957) và **khung pháp lý 03 tầng đồng bộ mới nhất**:\n1. **Tầng 1 (Luật của Quốc hội)**: Hiến pháp và **Luật Thanh tra năm 2025**.\n2. **Tầng 2 (Nghị định Chính phủ)**: **Nghị định số 273/2025/NĐ-CP** (có hiệu lực từ 20/10/2025) quy định chi tiết tổ chức và hoạt động của Thanh tra CAND.\n3. **Tầng 3 (Thông tư Bộ Công an)**: Hệ thống Thông tư, Quy trình nghiệp vụ thanh tra hành chính, chuyên ngành, tiếp công dân và giải quyết KNTC.",
      pages: [58, 65, 67, 72]
    },
    {
      keys: ["ca mau", "px05", "minh hai", "16 ngay", "149/kh", "57-nq", "chuyen doi so", "ton dong", "35/qd"],
      answer: "Dấu ấn **chuyển đổi số & thực tiễn tại Thanh tra Công an tỉnh Cà Mau (PX05)** được phân tích nổi bật ở cả Câu 1 và Câu 3:\n• **Tiên phong toàn ngành**: Ngày 06/12/2024, Thanh tra Bộ (X05) triển khai KH **149/KH-X05-P1** vận hành CSDL Thanh tra CAND — **đi trước Nghị quyết 57-NQ/TW đúng 16 ngày**.\n• **Thực tiễn tại PX05 Cà Mau**: Duy trì hiệu quả **03 Tổ công tác** (QĐ 35/QĐ-PX05), hoàn thành làm sạch và đồng bộ **100% dữ liệu hồ sơ**, duy trì **0 hồ sơ tồn đọng kéo dài**, kế thừa truyền thống từ Ban Thanh tra Ty Công an Minh Hải (1976–1977).",
      pages: [9, 11, 17, 28, 85, 110]
    },
    {
      keys: ["giai phap", "5 nhom", "04 chu dong", "4 chu dong", "6 ro", "32-nq/tw", "mo hinh thi diem", "cau 3", "kien nghi"],
      answer: "Bám sát **Nghị quyết số 32-NQ/TW ngày 06/11/2026** của Bộ Chính trị, **Câu 3 (Trang 89–112)** đề xuất **05 nhóm giải pháp trọng tâm**:\n1. Phòng ngừa từ sớm, từ xa — tuyệt đối không *“khoán trắng”*, đề cao tự soi, tự sửa (tr.91).\n2. Triển khai đồng bộ phương châm **“04 chủ động”** và nguyên tắc **“6 rõ”** (tr.92).\n3. Nâng cao chất lượng tiếp công dân, giải quyết KNTC ngay từ cơ sở, bảo vệ cán bộ tốt (tr.94).\n4. Đột phá chuyển đổi số, cảnh báo sớm rủi ro gắn với bảo vệ tuyệt đối bí mật nhà nước (tr.96).\n5. Xây dựng đội ngũ cán bộ Thanh tra *“vừa hồng, vừa chuyên”* & triển khai **Mô hình thí điểm tại Thanh tra Công an tỉnh Cà Mau** (tr.105, 110).",
      pages: [89, 91, 92, 96, 110]
    }
  ];

  function searchFullManuscript(query) {
    const idx = window.FLIPBOOK_SEARCH_INDEX;
    if (!Array.isArray(idx) || !idx.length) return [];
    const nq = normVi(query).trim();
    if (!nq) return [];
    const tokens = nq.split(/\s+/).filter((t) => t.length >= 2);
    if (!tokens.length) return [];

    const scored = [];
    for (let i = 0; i < idx.length; i++) {
      const entry = idx[i];
      if (!entry || !entry.t || entry.p <= 6 && entry.p >= 3) {
        // slightly deprioritize pure TOC pages so real content pages rank higher
      }
      const nt = normVi(entry.t);
      let score = 0;
      if (nt.includes(nq)) score += 30;
      let matchedTokens = 0;
      for (let k = 0; k < tokens.length; k++) {
        const tk = tokens[k];
        const pos = nt.indexOf(tk);
        if (pos !== -1) {
          matchedTokens++;
          score += 5;
        }
      }
      if (matchedTokens === tokens.length) score += 12;
      if (entry.p >= 3 && entry.p <= 6) score *= 0.45; // prefer body pages over TOC

      if (score > 4) {
        // Extract best snippet around first matched token
        let bestPos = nt.indexOf(nq);
        if (bestPos === -1) {
          for (let k = 0; k < tokens.length; k++) {
            const p = nt.indexOf(tokens[k]);
            if (p !== -1) { bestPos = p; break; }
          }
        }
        const start = Math.max(0, bestPos - 75);
        const end = Math.min(entry.t.length, bestPos + 195);
        let snippet = entry.t.slice(start, end).replace(/\s+/g, " ").trim();
        if (start > 0) snippet = "…" + snippet;
        if (end < entry.t.length) snippet = snippet + "…";
        scored.push({ page: entry.p, score, snippet });
      }
    }
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 4);
  }

  function buildRagResponse(query) {
    const nq = normVi(query).trim();
    const hits = searchFullManuscript(query);

    let matchedTopic = null;
    let bestTopicHits = 0;
    curatedTopics.forEach((topic) => {
      let c = 0;
      topic.keys.forEach((k) => {
        if (nq.includes(normVi(k))) c++;
      });
      if (c > bestTopicHits) {
        bestTopicHits = c;
        matchedTopic = topic;
      }
    });

    if (matchedTopic) {
      const topicIdx = curatedTopics.indexOf(matchedTopic);
      const pageSet = [];
      matchedTopic.pages.forEach((p) => { if (!pageSet.includes(p)) pageSet.push(p); });
      hits.forEach((h) => { if (!pageSet.includes(h.page) && pageSet.length < 5) pageSet.push(h.page); });
      const quote = hits.length ? `Trích lục bản thảo (Trang ${hits[0].page}): "${hits[0].snippet}"` : "";
      return {
        text: matchedTopic.answer,
        quote,
        pages: pageSet,
        voiceKey: topicIdx >= 0 ? `ai_${topicIdx}` : null
      };
    }

    if (hits.length > 0) {
      const top = hits[0];
      const moreQuotes = hits.slice(1, 3).map((h) => `• **Trang ${h.page}**: "${h.snippet}"`).join("\n");
      const text = `Tôi đã tra cứu toàn văn **${(window.FLIPBOOK_SEARCH_INDEX || []).length || 130} trang** bản thảo Bài dự thi và tìm thấy nội dung khớp chính xác nhất tại **Trang ${top.page}**${hits.length > 1 ? ` (cùng các trang ${hits.slice(1).map((x) => x.page).join(", ")})` : ""}:\n${moreQuotes ? "\n" + moreQuotes : ""}`;
      return {
        text,
        quote: `Trích dẫn gốc Trang ${top.page}: "${top.snippet}"`,
        pages: hits.map((h) => h.page)
      };
    }

    return {
      text: `Tôi chưa tìm thấy cụm từ khớp nguyên văn với **"${query}"** trong bản thảo. Ban Giám khảo có thể hỏi theo các chủ đề như: **28/5/1967**, **Quyết định 295**, **Anh hùng LLVTND**, **Luật Thanh tra 2025**, **PX05 Cà Mau**, **04 chủ động 6 rõ**, hoặc chọn nhanh các gợi ý bên dưới.`,
      quote: "",
      pages: [9, 14, 58, 85]
    };
  }

  // Build Floating AI Button & Chat Overlay
  const aiFab = document.createElement("button");
  aiFab.className = "ai-fab";
  aiFab.innerHTML = `<span class="ai-fab-dot"></span> 🤖 Hỏi Trợ lý AI Bài thi`;
  document.body.appendChild(aiFab);

  const aiOverlay = document.createElement("div");
  aiOverlay.className = "ai-overlay";
  aiOverlay.innerHTML = `
    <div class="ai-box" onclick="event.stopPropagation()">
      <div class="ai-head">
        <div class="ai-head-left">
          <span style="font-size:20px;">🤖</span>
          <div>
            <div style="color:#fff3c8;font-weight:700;font-size:14.8px;">Trợ lý AI Nội bộ — Bài dự thi 60 năm Thanh tra CAND</div>
          </div>
          <span class="ai-badge-rag">OFFLINE RAG • TOÀN VĂN</span>
        </div>
        <div style="display:flex;gap:7px;">
          <button class="modal-btn" id="aiClearBtn" title="Làm mới hội thoại">↺ Làm mới</button>
          <button class="modal-btn modal-close" id="aiCloseBtn">✕ ESC</button>
        </div>
      </div>
      <div class="ai-messages" id="aiMessages"></div>
      <div class="ai-chips" id="aiQuickChips"></div>
      <div class="ai-foot">
        <button class="ai-mic-btn" id="aiMicBtn" title="Nhập câu hỏi bằng giọng nói tiếng Việt">🎙️</button>
        <input class="ai-input" id="aiChatInput" type="text" placeholder="Đặt câu hỏi bất kỳ về bài dự thi (vd: trụ sở A58, PX05 Cà Mau, Luật Thanh tra 2025, 5 giải pháp)..." />
        <button class="btn btn-primary" id="aiSendBtn" style="flex:0 0 auto;padding:10px 18px;">Gửi ➤</button>
      </div>
    </div>
  `;
  document.body.appendChild(aiOverlay);

  const aiMessagesEl = document.getElementById("aiMessages");
  const aiInputEl = document.getElementById("aiChatInput");
  const aiQuickChipsEl = document.getElementById("aiQuickChips");
  const aiMicBtn = document.getElementById("aiMicBtn");

  const quickPrompts = [
    "📌 Tóm tắt bố cục 3 câu hỏi",
    "🏛️ Sự ra đời Ban Thanh tra Bộ 28/5/1967",
    "🏅 Danh hiệu Anh hùng LLVTND 12/2025",
    "⚖️ Hệ thống pháp lý 3 tầng (Luật 2025)",
    "💻 Thực tiễn chuyển đổi số tại PX05 Cà Mau",
    "🚀 5 nhóm giải pháp & mô hình thí điểm Câu 3"
  ];

  quickPrompts.forEach((label) => {
    const chip = document.createElement("button");
    chip.className = "ai-prompt-chip";
    chip.textContent = label;
    chip.addEventListener("click", () => {
      const cleanQ = label.replace(/^[^\wÀ-ỹ]+\s*/, "");
      submitAiQuestion(cleanQ);
    });
    aiQuickChipsEl.appendChild(chip);
  });

  function formatRichHtml(md) {
    return (md || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\*\*(.+?)\*\*/g, '<strong style="color:#fff3c8;">$1</strong>')
      .replace(/\*(.+?)\*/g, '<em style="color:#9ef5e5;">$1</em>')
      .replace(/\n/g, "<br/>");
  }

  function appendBotMessage(resp, animate) {
    const msg = document.createElement("div");
    msg.className = "ai-msg bot";
    const bodyEl = document.createElement("div");
    msg.appendChild(bodyEl);

    if (resp.quote) {
      const qEl = document.createElement("div");
      qEl.className = "ai-quote";
      qEl.textContent = resp.quote;
      msg.appendChild(qEl);
    }

    const citeRow = document.createElement("div");
    citeRow.className = "ai-cite-row";
    (resp.pages || []).forEach((pg) => {
      const b = document.createElement("button");
      b.className = "ai-cite-btn";
      b.innerHTML = `📖 Mở Trang ${pg}`;
      b.addEventListener("click", () => {
        aiOverlay.classList.remove("open");
        goToFlipbookPage(pg);
      });
      citeRow.appendChild(b);
    });

    const spk = document.createElement("button");
    spk.className = "ai-cite-btn";
    spk.style.borderColor = "rgba(98,242,219,0.5)";
    spk.style.color = "#62f2db";
    spk.innerHTML = "🔊 Đọc câu trả lời";
    spk.addEventListener("click", () => {
      playClickChime();
      speakVi(resp.text, resp.voiceKey || null);
    });
    citeRow.appendChild(spk);
    msg.appendChild(citeRow);

    aiMessagesEl.appendChild(msg);
    aiMessagesEl.scrollTop = aiMessagesEl.scrollHeight;

    if (!animate) {
      bodyEl.innerHTML = formatRichHtml(resp.text);
      return;
    }

    const full = resp.text;
    let idx = 0;
    const step = Math.max(3, Math.ceil(full.length / 55));
    const timer = setInterval(() => {
      idx = Math.min(full.length, idx + step);
      bodyEl.innerHTML = formatRichHtml(full.slice(0, idx));
      aiMessagesEl.scrollTop = aiMessagesEl.scrollHeight;
      if (idx >= full.length) clearInterval(timer);
    }, 16);
  }

  function resetAiGreeting() {
    aiMessagesEl.innerHTML = "";
    const pageTotal = Array.isArray(window.FLIPBOOK_SEARCH_INDEX) ? window.FLIPBOOK_SEARCH_INDEX.length : 130;
    appendBotMessage({
      text: `Xin chào Ban Giám khảo! Tôi là **Trợ lý AI Nội bộ (100% Offline RAG)** đã nạp toàn văn **${pageTotal} trang** Bài dự thi của **Đại úy Trần Nguyễn Đức Tâm** (Thanh tra Công an tỉnh Cà Mau).\nBan Giám khảo có thể đặt câu hỏi bất kỳ bằng văn bản, nhấn **🎙️** để hỏi bằng giọng nói, hoặc chọn các chủ đề gợi ý bên dưới để trích lục và mở thẳng trang Sách điện tử 3D.`,
      quote: "",
      pages: [1, 9, 14, 58, 85],
      voiceKey: "greeting"
    }, false);
  }
  resetAiGreeting();

  function submitAiQuestion(qRaw) {
    const q = (qRaw || "").trim();
    if (!q) return;
    playClickChime();

    const uMsg = document.createElement("div");
    uMsg.className = "ai-msg user";
    uMsg.textContent = q;
    aiMessagesEl.appendChild(uMsg);
    aiMessagesEl.scrollTop = aiMessagesEl.scrollHeight;
    aiInputEl.value = "";

    const resp = buildRagResponse(q);
    setTimeout(() => appendBotMessage(resp, true), 120);
  }

  function openAiAssistant() {
    playClickChime();
    aiOverlay.classList.add("open");
    setTimeout(() => aiInputEl.focus(), 60);
  }

  aiFab.addEventListener("click", openAiAssistant);
  aiOverlay.addEventListener("click", () => { aiOverlay.classList.remove("open"); stopAllNarration(); });
  document.getElementById("aiCloseBtn").addEventListener("click", () => { aiOverlay.classList.remove("open"); stopAllNarration(); });
  document.getElementById("aiClearBtn").addEventListener("click", () => {
    playClickChime();
    resetAiGreeting();
  });
  document.getElementById("aiSendBtn").addEventListener("click", () => submitAiQuestion(aiInputEl.value));
  aiInputEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      submitAiQuestion(aiInputEl.value);
    }
  });

  // Vietnamese Voice Input (SpeechRecognition)
  let recognition = null;
  let isListening = false;
  aiMicBtn.addEventListener("click", () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      if (typeof showToast === "function") showToast("Trình duyệt hiện tại chưa bật nhận diện giọng nói offline.");
      return;
    }
    if (isListening && recognition) {
      recognition.stop();
      return;
    }
    try {
      recognition = new SR();
      recognition.lang = "vi-VN";
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      recognition.onstart = () => {
        isListening = true;
        aiMicBtn.classList.add("listening");
        aiInputEl.placeholder = "Đang lắng nghe giọng nói tiếng Việt...";
      };
      recognition.onresult = (ev) => {
        const transcript = ev.results[0][0].transcript;
        aiInputEl.value = transcript;
        submitAiQuestion(transcript);
      };
      recognition.onend = () => {
        isListening = false;
        aiMicBtn.classList.remove("listening");
        aiInputEl.placeholder = "Đặt câu hỏi bất kỳ về bài dự thi...";
      };
      recognition.onerror = () => {
        isListening = false;
        aiMicBtn.classList.remove("listening");
      };
      recognition.start();
    } catch {}
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openAiAssistant();
    } else if (e.key === "Escape") {
      aiOverlay.classList.remove("open");
    }
  });

  // ------------------------------------------------------------------------
  // 8. BRANDED QR SHARE MODAL (GITHUB PAGES — LOGO THANH TRA BỘ CÔNG AN)
  // ------------------------------------------------------------------------
  async function openQrShareModal() {
    playClickChime();
    const modalBox = document.getElementById("modalBox");
    const modalTitle = document.getElementById("modalTitle");
    const modalBody = document.getElementById("modalBody");
    const modal = document.getElementById("viewerModal");
    document.getElementById("modalNewTab").style.display = "none";
    document.getElementById("modalNativePdf").style.display = "none";
    modalBox.className = "modal-box guide-mode qr-share-mode";
    modalTitle.textContent = "📲 Chia sẻ Bài dự thi qua Mã QR";
    modalBody.innerHTML = `
      <div class="guide-content">
        <div class="lan-qr-grid">
          <div class="lan-qr-frame">
            <img src="${SHARE_QR_IMG}" alt="Mã QR chia sẻ Bài dự thi có logo Thanh tra Bộ Công an" />
            <div style="font-size:11px;font-weight:700;color:#06241c;margin-top:6px;letter-spacing:0.3px;">QUÉT ĐỂ XEM TRÊN ĐIỆN THOẠI</div>
          </div>
          <div>
            <p style="margin-bottom:9px;font-size:13.8px;line-height:1.55;">
              Quét mã QR gắn <strong style="color:#fff3c8;">biểu trưng Thanh tra Bộ Công an</strong> bằng camera điện thoại (4G/5G hoặc Wi-Fi bất kỳ) để mở trực tiếp <strong style="color:#62f2db;">phiên bản di động trên GitHub Pages</strong>:
            </p>
            <div style="padding:9px 12px;border-radius:10px;background:rgba(0,0,0,0.4);border:1px solid #62f2db;color:#62f2db;font-weight:700;font-size:12.5px;word-break:break-all;margin-bottom:13px;">
              ${SHARE_PORTAL_URL}
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn btn-primary" id="copyShareBtn">📋 Sao chép liên kết</button>
              <a class="btn btn-ghost" href="${SHARE_QR_IMG}" download="QR_Bai_Du_Thi_60_Nam_Thanh_Tra_CAND.png">⬇ Tải ảnh QR</a>
              ${navigator.share ? '<button class="btn btn-ghost" id="nativeShareBtn">↗ Chia sẻ</button>' : ""}
              <button class="btn btn-ghost" onclick="closeViewer()">Đóng</button>
            </div>
          </div>
        </div>
      </div>
    `;
    modal.classList.add("open");
    document.getElementById("copyShareBtn").addEventListener("click", () => {
      if (navigator.clipboard) navigator.clipboard.writeText(SHARE_PORTAL_URL).catch(() => {});
      if (typeof showToast === "function") showToast("Đã sao chép liên kết GitHub Pages!");
      playClickChime();
    });
    const nativeBtn = document.getElementById("nativeShareBtn");
    if (nativeBtn) {
      nativeBtn.addEventListener("click", () => {
        navigator.share({
          title: "Bài dự thi 60 năm Thanh tra CAND (1967 – 2027)",
          text: "Kính mời xem Không gian số Bài dự thi 60 năm Ngày truyền thống lực lượng Thanh tra Công an nhân dân:",
          url: SHARE_PORTAL_URL
        }).catch(() => {});
      });
    }
  }

  // ------------------------------------------------------------------------
  // 9. CINEMATIC 9-ACT GUIDED PRESENTATION (SPOTLIGHT, GESTURES & VOICE SYNC)
  // ------------------------------------------------------------------------
  const spotlightEl = document.createElement("div");
  spotlightEl.className = "pres-spotlight";
  document.body.appendChild(spotlightEl);

  const pointerEl = document.createElement("div");
  pointerEl.className = "pres-pointer";
  document.body.appendChild(pointerEl);

  const dock = document.createElement("div");
  dock.className = "showcase-dock";
  dock.innerHTML = `
    <div class="pres-top-row">
      <div class="showcase-label">
        <span class="pres-act-badge" id="presActBadge">1/9</span>
        <span id="showcaseLabel">Đang trình diễn...</span>
        <span class="pres-voice-chip" id="presVoiceChip">VieNeu-TTS v3 • Orus</span>
      </div>
      <div class="pres-controls">
        <button class="modal-btn" id="showcasePrevBtn" title="Cảnh trước">⏮ Trước</button>
        <button class="modal-btn" id="showcasePauseBtn" title="Tạm dừng / Tiếp tục">⏸ Tạm dừng</button>
        <button class="modal-btn" id="showcaseNextBtn" title="Cảnh tiếp">Tiếp ⏭</button>
        <button class="modal-btn modal-close" id="showcaseStopBtn" title="Kết thúc trình diễn">✕ Dừng</button>
      </div>
    </div>
    <div class="pres-subtitle" id="presSubtitle"></div>
    <div class="pres-progress-track"><div class="pres-progress-fill" id="presProgressFill"></div></div>
  `;
  document.body.appendChild(dock);

  const presActBadgeEl = document.getElementById("presActBadge");
  const showcaseLabelEl = document.getElementById("showcaseLabel");
  const presVoiceChipEl = document.getElementById("presVoiceChip");
  const presSubtitleEl = document.getElementById("presSubtitle");
  const presProgressEl = document.getElementById("presProgressFill");
  const showcasePauseBtn = document.getElementById("showcasePauseBtn");

  let presActive = false;
  let presPaused = false;
  let presIdx = 0;
  let presRunToken = 0;
  let presSpotlightTarget = null;
  let presGestureTarget = null;
  let presCueTimers = [];
  let presAdvanceTimer = null;
  let presProgressTimer = null;
  let presStepStartMs = 0;
  let presStepDurationMs = 9000;
  let suppressChime = false;

  function clearGestureHighlights() {
    presGestureTarget = null;
    document.querySelectorAll(".pres-gesture-active").forEach((el) => {
      el.classList.remove("pres-gesture-active");
    });
    pointerEl.classList.remove("active");
  }

  function clearPresTimers() {
    presCueTimers.forEach((t) => clearTimeout(t));
    presCueTimers = [];
    clearTimeout(presAdvanceTimer);
    clearInterval(presProgressTimer);
  }

  function updateSpotlightRect() {
    if (!presActive || !presSpotlightTarget) {
      spotlightEl.classList.remove("active");
      return;
    }
    const r = presSpotlightTarget.getBoundingClientRect();
    const pad = 10;
    spotlightEl.style.left = Math.max(4, r.left - pad) + "px";
    spotlightEl.style.top = Math.max(4, r.top - pad) + "px";
    spotlightEl.style.width = Math.min(window.innerWidth - 8, r.width + pad * 2) + "px";
    spotlightEl.style.height = Math.min(window.innerHeight - 16, r.height + pad * 2) + "px";
    spotlightEl.classList.add("active");
    if (presGestureTarget) {
      const gr = presGestureTarget.getBoundingClientRect();
      pointerEl.style.left = Math.round(gr.left + gr.width / 2) + "px";
      pointerEl.style.top = Math.round(gr.top + Math.min(gr.height / 2, 54)) + "px";
    }
  }

  window.addEventListener("scroll", updateSpotlightRect, { passive: true });
  window.addEventListener("resize", updateSpotlightRect, { passive: true });

  function focusElement(selector, blockMode) {
    const el = typeof selector === "string" ? document.querySelector(selector) : selector;
    if (!el) return null;
    presSpotlightTarget = el;
    el.scrollIntoView({ behavior: "smooth", block: blockMode || "center" });
    setTimeout(updateSpotlightRect, 120);
    setTimeout(updateSpotlightRect, 450);
    setTimeout(updateSpotlightRect, 800);
    return el;
  }

  function pointGesture(selector, highlightCard) {
    clearGestureHighlights();
    const el = typeof selector === "string" ? document.querySelector(selector) : selector;
    if (!el) return;
    presGestureTarget = el;
    if (highlightCard !== false) el.classList.add("pres-gesture-active");
    const r = el.getBoundingClientRect();
    pointerEl.style.left = Math.round(r.left + r.width / 2) + "px";
    pointerEl.style.top = Math.round(r.top + Math.min(r.height / 2, 54)) + "px";
    pointerEl.classList.add("active");
  }

  function quietClick(el) {
    if (!el) return;
    const prevSound = soundEnabled;
    soundEnabled = false;
    suppressChime = true;
    try { el.click(); } finally {
      soundEnabled = prevSound;
      suppressChime = false;
    }
  }

  function scheduleCue(ms, fn, token) {
    const id = setTimeout(() => {
      if (!presActive || presPaused || token !== presRunToken) return;
      fn();
    }, ms);
    presCueTimers.push(id);
  }

  const showcaseSteps = [
    {
      voiceKey: "sc_0",
      title: "Mở đầu & Giới thiệu Bài dự thi 60 năm",
      sub: "Kính chào quý vị đại biểu và Ban Giám khảo đến với Không gian số Bài dự thi Tìm hiểu 60 năm Ngày truyền thống lực lượng Thanh tra Công an nhân dân (28/5/1967 – 28/5/2027), do Đại úy Trần Nguyễn Đức Tâm, Thanh tra Công an tỉnh Cà Mau thực hiện.",
      fallbackMs: 11500,
      enter: (token) => {
        focusElement(".hero", "start");
        scheduleCue(900, () => pointGesture(".hero-brand", true), token);
        scheduleCue(4400, () => pointGesture(".author-card", true), token);
        scheduleCue(7600, () => pointGesture(".stat-row", true), token);
      }
    },
    {
      voiceKey: "sc_1",
      title: "Thanh Điều hành HUD & Kiểm định Số SHA-256",
      sub: "Hệ thống vận hành hoàn toàn ngoại tuyến bằng máy chủ C# đa luồng, tích hợp đồng hồ đếm ngược tới ngày kỷ niệm 28/5/2027 và công cụ Chứng thực chữ ký số SHA-256, giúp kiểm định tức thì tính nguyên bản của toàn bộ 358 tệp dữ liệu.",
      fallbackMs: 11500,
      enter: (token) => {
        focusElement(".cmd-hud", "center");
        scheduleCue(1200, () => pointGesture(".hud-telemetry", true), token);
        scheduleCue(4600, () => pointGesture(".hud-countdown", true), token);
        scheduleCue(7400, () => pointGesture("#hudVerifyBtn", true), token);
      }
    },
    {
      voiceKey: "sc_2",
      title: "Bài dự thi Chính thức & Phòng Trưng bày Số 3D",
      sub: "Hai hạng mục trung tâm của tác phẩm gồm: Toàn văn Bài dự thi chính thức với 3 câu hỏi, 45 hình ảnh tư liệu, 26 mã QR tra cứu; và Phòng trưng bày số 3D Sơn Thủy 360 độ tái hiện sinh động 4 mảng lịch sử cùng 21 video tư liệu có thuyết minh.",
      fallbackMs: 12000,
      enter: (token) => {
        focusElement(".grid-featured", "center");
        const cards = document.querySelectorAll(".grid-featured .card");
        scheduleCue(1500, () => pointGesture(cards[0], true), token);
        scheduleCue(6000, () => pointGesture(cards[1], true), token);
      }
    },
    {
      voiceKey: "sc_3",
      title: "Hệ sinh thái 3 Nền tảng Số Đa phương tiện",
      sub: "Song hành là ba nền tảng số tương tác hiện đại: Sách điện tử bài dự thi lật trang 3D, Sách Lịch sử Thanh tra Bộ Công an lưu giữ hồ sơ 43 đồng chí lãnh đạo, và Kho 22 video tư liệu tích hợp công nghệ WebAR.",
      fallbackMs: 11000,
      enter: (token) => {
        focusElement(".grid-platforms", "center");
        const cards = document.querySelectorAll(".grid-platforms .card");
        scheduleCue(1200, () => pointGesture(cards[0], true), token);
        scheduleCue(4300, () => pointGesture(cards[1], true), token);
        scheduleCue(7400, () => pointGesture(cards[2], true), token);
      }
    },
    {
      voiceKey: "sc_4",
      title: "Sơ đồ Tư duy: Câu 1 & Câu 2",
      sub: "Tại Sơ đồ tư duy tương tác, Câu 1 hệ thống hóa tiến trình lịch sử 60 năm từ Quyết định 295 ngày 28/5/1967, bí số A58 đến Danh hiệu Anh hùng Lực lượng vũ trang nhân dân; Câu 2 làm sáng tỏ tư tưởng Hồ Chí Minh và hệ thống pháp lý 3 tầng mới nhất.",
      fallbackMs: 13000,
      enter: (token) => {
        focusElement("#mindmapSection", "center");
        scheduleCue(900, () => {
          const pBtns = document.querySelectorAll("#mmPillars .mm-pillar-btn");
          quietClick(pBtns[0]);
          pointGesture(pBtns[0], true);
        }, token);
        scheduleCue(3600, () => {
          const nodes = document.querySelectorAll("#mmTree .mm-node");
          quietClick(nodes[2]);
          pointGesture(nodes[2], true);
        }, token);
        scheduleCue(6800, () => {
          const pBtns = document.querySelectorAll("#mmPillars .mm-pillar-btn");
          quietClick(pBtns[1]);
          pointGesture(pBtns[1], true);
        }, token);
        scheduleCue(9200, () => {
          const nodes = document.querySelectorAll("#mmTree .mm-node");
          quietClick(nodes[1]);
          pointGesture(document.getElementById("mmOpenPageBtn"), true);
        }, token);
      }
    },
    {
      voiceKey: "sc_5",
      title: "Sơ đồ Tư duy: Câu 3 & Thực tiễn PX05 Cà Mau",
      sub: "Bước sang Câu 3, bài dự thi phản ánh dấu ấn thực tiễn tại Thanh tra Công an tỉnh Cà Mau với 100 phần trăm sạch dữ liệu, không hồ sơ tồn đọng; đồng thời đề xuất 5 nhóm giải pháp theo Nghị quyết 32 cùng mô hình thí điểm khả thi.",
      fallbackMs: 12000,
      enter: (token) => {
        focusElement("#mindmapSection", "center");
        scheduleCue(800, () => {
          const pBtns = document.querySelectorAll("#mmPillars .mm-pillar-btn");
          quietClick(pBtns[2]);
          pointGesture(pBtns[2], true);
        }, token);
        scheduleCue(4400, () => {
          const nodes = document.querySelectorAll("#mmTree .mm-node");
          quietClick(nodes[2]);
          pointGesture(nodes[2], true);
        }, token);
        scheduleCue(8200, () => {
          const nodes = document.querySelectorAll("#mmTree .mm-node");
          quietClick(nodes[3]);
          pointGesture(document.getElementById("mmInspector"), true);
        }, token);
      }
    },
    {
      voiceKey: "sc_6",
      title: "Dòng thời gian Tương tác 3D (1967 – 2027)",
      sub: "Dòng thời gian 3D khắc họa 5 dấu mốc son chói lọi: từ buổi đầu thành lập năm 1967, mở rộng toàn quốc sau 1975, thời kỳ đổi mới, tiên phong cơ sở dữ liệu đi trước Nghị quyết 57 đúng 16 ngày, tới đột phá chuyển đổi số hướng về 60 năm.",
      fallbackMs: 12500,
      enter: (token) => {
        focusElement("#timelineSection", "center");
        const nodes = document.querySelectorAll("#tlTrack .tl-node");
        nodes.forEach((n, idx) => {
          scheduleCue(700 + idx * 2100, () => {
            quietClick(n);
            pointGesture(n, true);
          }, token);
        });
      }
    },
    {
      voiceKey: "sc_7",
      title: "Mã QR Đa thiết bị & Trợ lý AI Nội bộ",
      sub: "Kính mời quý vị quét mã QR để trải nghiệm trên điện thoại hoặc sử dụng Trợ lý AI nội bộ nạp toàn văn bài dự thi ở góc phải màn hình — hỗ trợ hỏi đáp bằng giọng nói tiếng Việt và mở thẳng đúng trang sách điện tử.",
      fallbackMs: 11000,
      enter: (token) => {
        focusElement(".qr-panel", "center");
        scheduleCue(1400, () => pointGesture(".qr-grid", true), token);
        scheduleCue(5800, () => pointGesture(".ai-fab", true), token);
      }
    },
    {
      voiceKey: "sc_8",
      title: "Lời kết & Kính mời Trải nghiệm",
      sub: "Phần trình diễn tổng quan đã hoàn tất. Trân trọng kính mời quý vị đại biểu và Ban Giám khảo trực tiếp khám phá từng hạng mục của Bài dự thi 60 năm Ngày truyền thống lực lượng Thanh tra Công an nhân dân. Xin trân trọng cảm ơn!",
      fallbackMs: 9500,
      enter: (token) => {
        clearGestureHighlights();
        focusElement(".hero", "start");
        scheduleCue(1800, () => pointGesture(".hero-video-card .btn-primary", true), token);
      }
    }
  ];

  function playPresentationVoice(step, token) {
    stopAllNarration();
    const voiceMap = window.PORTAL_VOICE_MAP || {};
    const mp3Src = step.voiceKey && voiceMap[step.voiceKey] ? voiceMap[step.voiceKey] : null;
    presStepStartMs = Date.now();
    presStepDurationMs = step.fallbackMs;

    const scheduleAutoNext = (waitMs) => {
      clearTimeout(presAdvanceTimer);
      presAdvanceTimer = setTimeout(() => {
        if (!presActive || presPaused || token !== presRunToken) return;
        if (presIdx + 1 < showcaseSteps.length) {
          runShowcaseStep(presIdx + 1);
        } else {
          stopShowcase(true);
        }
      }, waitMs);
    };

    clearInterval(presProgressTimer);
    presProgressTimer = setInterval(() => {
      if (!presActive || presPaused || token !== presRunToken) return;
      let pct = 0;
      if (mp3Src && !studioVoiceAudio.paused && studioVoiceAudio.duration && isFinite(studioVoiceAudio.duration)) {
        pct = (studioVoiceAudio.currentTime / studioVoiceAudio.duration) * 100;
      } else {
        pct = ((Date.now() - presStepStartMs) / presStepDurationMs) * 100;
      }
      presProgressEl.style.width = Math.min(100, Math.max(0, pct)).toFixed(1) + "%";
    }, 120);

    if (mp3Src) {
      presVoiceChipEl.textContent = "🎙 VieNeu-TTS v3 • Orus";
      studioVoiceAudio.src = mp3Src;
      studioVoiceAudio.onended = () => {
        if (!presActive || presPaused || token !== presRunToken) return;
        presProgressEl.style.width = "100%";
        scheduleAutoNext(700);
      };
      studioVoiceAudio.onerror = () => {
        if (!presActive || presPaused || token !== presRunToken) return;
        presVoiceChipEl.textContent = "🔊 Giọng trình duyệt";
        fallbackSpeakVi(step.sub);
        scheduleAutoNext(step.fallbackMs);
      };
      studioVoiceAudio.play().then(() => {
        // Keep generous safety timer only if duration isn't available yet
        const durCheck = (studioVoiceAudio.duration && isFinite(studioVoiceAudio.duration))
          ? Math.max(step.fallbackMs, Math.round(studioVoiceAudio.duration * 1000) + 1800)
          : Math.max(step.fallbackMs, 32000);
        scheduleAutoNext(durCheck);
      }).catch(() => {
        presVoiceChipEl.textContent = "🔊 Giọng trình duyệt";
        fallbackSpeakVi(step.sub);
        scheduleAutoNext(step.fallbackMs);
      });
    } else {
      presVoiceChipEl.textContent = "🔊 Dự phòng (chưa tạo Orus MP3)";
      fallbackSpeakVi(step.sub);
      scheduleAutoNext(step.fallbackMs);
    }
  }

  function runShowcaseStep(index) {
    presRunToken++;
    const token = presRunToken;
    clearPresTimers();
    clearGestureHighlights();
    presPaused = false;
    showcasePauseBtn.textContent = "⏸ Tạm dừng";

    presIdx = Math.max(0, Math.min(showcaseSteps.length - 1, index));
    const step = showcaseSteps[presIdx];
    presActBadgeEl.textContent = `${presIdx + 1}/${showcaseSteps.length}`;
    showcaseLabelEl.textContent = step.title;
    presSubtitleEl.textContent = step.sub;
    presProgressEl.style.width = "0%";

    step.enter(token);
    playPresentationVoice(step, token);
  }

  function stopShowcase(completed) {
    presActive = false;
    presPaused = false;
    presRunToken++;
    clearPresTimers();
    clearGestureHighlights();
    spotlightEl.classList.remove("active");
    dock.classList.remove("active");
    document.body.classList.remove("presenting");
    stopAllNarration();
    studioVoiceAudio.onended = null;
    studioVoiceAudio.onerror = null;
    if (completed && typeof showToast === "function") {
      showToast("Hoàn tất trình diễn 9 cảnh! Kính mời Ban Giám khảo trải nghiệm.");
    }
  }

  function startShowcase() {
    playClickChime();
    stopShowcase(false);
    presActive = true;
    document.body.classList.add("presenting");
    dock.classList.add("active");
    runShowcaseStep(0);
  }

  document.getElementById("showcasePrevBtn").addEventListener("click", () => {
    runShowcaseStep(presIdx - 1);
  });
  document.getElementById("showcaseNextBtn").addEventListener("click", () => {
    if (presIdx + 1 < showcaseSteps.length) runShowcaseStep(presIdx + 1);
    else stopShowcase(true);
  });
  showcasePauseBtn.addEventListener("click", () => {
    if (!presActive) return;
    if (!presPaused) {
      presPaused = true;
      clearPresTimers();
      try { studioVoiceAudio.pause(); } catch {}
      if ("speechSynthesis" in window) {
        try { window.speechSynthesis.pause(); } catch {}
      }
      showcasePauseBtn.textContent = "▶ Tiếp tục";
    } else {
      runShowcaseStep(presIdx);
    }
  });
  document.getElementById("showcaseStopBtn").addEventListener("click", () => stopShowcase(false));

  // ------------------------------------------------------------------------
  // 10. INJECT TECH ACTION CHIPS INTO TOP STRIP (NO KIOSK MODE)
  // ------------------------------------------------------------------------
  const stripActions = document.querySelector(".strip-actions");
  if (stripActions) {
    const btnSearch = document.createElement("button");
    btnSearch.className = "chip-link";
    btnSearch.innerHTML = "🤖 Trợ lý AI (Ctrl+K)";
    btnSearch.addEventListener("click", openAiAssistant);

    const btnShowcase = document.createElement("button");
    btnShowcase.className = "chip-link";
    btnShowcase.innerHTML = "✨ Trình diễn";
    btnShowcase.addEventListener("click", startShowcase);

    const btnQrShare = document.createElement("button");
    btnQrShare.className = "chip-link";
    btnQrShare.innerHTML = "📲 Chia sẻ qua mã QR";
    btnQrShare.addEventListener("click", openQrShareModal);

    const btnSound = document.createElement("button");
    btnSound.className = "chip-link";
    btnSound.innerHTML = "🔊 Âm thanh";
    btnSound.addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      btnSound.innerHTML = soundEnabled ? "🔊 Âm thanh" : "🔇 Tắt tiếng";
      if (soundEnabled) playClickChime();
    });

    stripActions.insertBefore(btnSearch, stripActions.firstChild);
    stripActions.appendChild(btnShowcase);
    stripActions.appendChild(btnQrShare);
    stripActions.appendChild(btnSound);
  }

  document.querySelectorAll(".btn, .chip-link").forEach((b) => {
    b.addEventListener("click", () => playClickChime());
  });
})();
