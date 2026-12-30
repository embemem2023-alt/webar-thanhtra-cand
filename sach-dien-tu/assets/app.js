(function () {
  "use strict";

  const DATA = window.BOOK_DATA;
  if (!DATA) {
    document.body.innerHTML = "<p style='color:#111;padding:40px;font-family:sans-serif'>Không tìm thấy dữ liệu sách điện tử (assets/book_data.js).</p>";
    return;
  }

  const IMG_BASE = "assets/images/";
  const LOGO_CAND = IMG_BASE + "logo_cand.png";
  const LOGO_TT = IMG_BASE + "logo_thanhtra_bca.png";
  const COVER_IMG = IMG_BASE + "book_cover_dongson.jpg";
  const COVER_LOTUS = IMG_BASE + "cover_lotus.png";

  const STATE = {
    mode: "book",
    spreadIndex: 0,
    fontScale: 1,
    pages: [],
    spreads: [],
    tocEntries: [],
    gallery: [],
    galleryIdx: 0,
    searchIndex: [],
    isFlipping: false,
  };

  // ==================== HELPERS ====================
  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function nl2br(str) {
    return esc(str).replace(/\n/g, "<br>");
  }

  function renderTextWithLinks(text, links) {
    let html = esc(text);
    if (Array.isArray(links) && links.length) {
      links.forEach((lk) => {
        if (!lk || !lk.url) return;
        const label = esc(lk.text || lk.url);
        const url = esc(lk.url);
        const anchor = `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
        if (lk.text && html.includes(esc(lk.text))) {
          html = html.replace(esc(lk.text), anchor);
        } else {
          html += ` ${anchor}`;
        }
      });
    }
    return html.replace(/\n/g, "<br>");
  }

  function registerGallery(src, caption) {
    const idx = STATE.gallery.findIndex((g) => g.src === src && g.caption === caption);
    if (idx !== -1) return idx;
    STATE.gallery.push({ src, caption });
    return STATE.gallery.length - 1;
  }

  function imgTag(fname, caption, cls = "") {
    if (!fname) return "";
    const src = IMG_BASE + fname;
    const gIdx = registerGallery(src, caption || "");
    return `<img src="${esc(src)}" alt="${esc(caption || "")}" loading="lazy" class="${cls}" data-gallery="${gIdx}" />`;
  }

  // ==================== COMPONENT RENDERERS ====================
  function renderCoverInner() {
    return `
      <div class="cover-image-wrap">
        <img src="${COVER_IMG}" alt="Bìa sách — 60 năm Ngày truyền thống Thanh tra Công an nhân dân (28/5/1967 – 28/5/2027)" class="cover-exact-img" id="cover-exact-img" />
      </div>`;
  }

  function renderPartHero(kicker, title, subtitle, useCand = false) {
    const logo = useCand ? LOGO_CAND : LOGO_TT;
    return `
      <div class="part-hero">
        <img src="${logo}" alt="" class="part-hero-emblem" />
        <div>
          <div class="kicker">${esc(kicker)}</div>
          <h2>${esc(title)}</h2>
          ${subtitle ? `<p>${esc(subtitle)}</p>` : ""}
        </div>
      </div>`;
  }

  function renderTable(block, filterable = false, rowsOverride = null) {
    const headers = block.headers || [];
    const rows = rowsOverride || block.rows || [];
    const uid = "tbl-" + Math.random().toString(36).slice(2, 8);
    let html = "";
    if (filterable) {
      html += `<div class="table-tools">
        <input type="text" class="table-filter-input" data-table-target="${uid}" placeholder="Lọc nhanh theo họ tên, cấp bậc, giai đoạn..." />
      </div>`;
    }
    html += `<div class="table-wrap"><table class="data-table" id="${uid}"><thead><tr>`;
    headers.forEach((h, i) => {
      const cls = i === 0 && h.trim().toUpperCase() === "STT" ? "col-stt" : "";
      html += `<th class="${cls}">${nl2br(h)}</th>`;
    });
    html += `</tr></thead><tbody>`;
    rows.forEach((r) => {
      html += `<tr>`;
      r.forEach((cell, ci) => {
        const cls = ci === 0 && headers[0] && headers[0].trim().toUpperCase() === "STT" ? "col-stt" : "";
        html += `<td class="${cls}">${renderTextWithLinks(cell.text, cell.links)}</td>`;
      });
      html += `</tr>`;
    });
    html += `</tbody></table></div>`;
    return html;
  }

  function renderCallout(block) {
    const paras = block.paragraphs || [];
    if (!paras.length) return "";
    let html = `<div class="callout-box">`;
    html += `<div class="callout-title">${esc(paras[0])}</div>`;
    paras.slice(1).forEach((p) => {
      html += `<p>${renderTextWithLinks(p, block.links)}</p>`;
    });
    html += `</div>`;
    return html;
  }

  function renderQrGrid(block) {
    let html = `<div class="qr-grid">`;
    (block.items || []).forEach((it) => {
      const cap = [it.title, it.subtitle].filter(Boolean).join(" — ");
      html += `<div class="qr-card">`;
      if (it.qr_image) html += imgTag(it.qr_image, "Mã QR: " + cap);
      html += `<div class="qr-card-title">${esc(it.title)}</div>`;
      if (it.links && it.links.length) {
        html += `<a href="${esc(it.links[0].url)}" target="_blank" rel="noopener noreferrer">${esc(it.subtitle || "Mở liên kết nguồn")}</a>`;
      } else if (it.subtitle) {
        html += `<div style="font-size:10.5px;color:#4a524c">${esc(it.subtitle)}</div>`;
      }
      html += `</div>`;
    });
    html += `</div>`;
    return html;
  }

  function renderAwardCard(block) {
    const cap = (block.paragraphs || []).join(" ");
    return `<div class="award-card">
      ${imgTag(block.image, cap)}
      <div class="award-caption">${renderTextWithLinks(cap, block.links)}</div>
    </div>`;
  }

  function renderSloganCard(block) {
    const p = block.paragraphs || [];
    const kicker = p[0] || "";
    const quote = p[1] || "";
    const meta = p.slice(2).join(" ");
    return `<div class="slogan-card">
      <div class="slogan-text">
        <div class="slogan-kicker">${esc(kicker)}</div>
        <div class="slogan-quote">${esc(quote)}</div>
        <div class="slogan-meta">${renderTextWithLinks(meta, block.links)}</div>
      </div>
      ${block.qr_image ? `<div class="slogan-qr">${imgTag(block.qr_image, "Mã QR Khẩu hiệu hành động năm 2027")}</div>` : ""}
    </div>`;
  }

  function renderLeaderCard(card) {
    // ONLY show the ĐƯƠNG NHIỆM badge; all editorial draft badges are removed.
    const isCurrent = (card.status || "").toUpperCase().includes("ĐƯƠNG NHIỆM") || (card.badge || "").toUpperCase().includes("ĐƯƠNG NHIỆM");
    const cap = [card.name, card.role, card.time, card.note].filter(Boolean).join(" • ");
    const portrait = card.image
      ? imgTag(card.image, cap)
      : `<div class="portrait-placeholder"><span>👤</span>Ảnh tư liệu<br>đang cập nhật</div>`;
    return `<article class="leader-card">
      <div class="leader-portrait-wrap">${portrait}</div>
      ${isCurrent ? `<div class="leader-badge-current">★ ĐƯƠNG NHIỆM</div>` : ""}
      <div class="leader-name">${esc(card.name)}</div>
      ${card.role ? `<div class="leader-role">${esc(card.role)}</div>` : ""}
      ${card.time ? `<div class="leader-time">${esc(card.time)}</div>` : ""}
      ${card.note ? `<div class="leader-note">${esc(card.note)}</div>` : ""}
    </article>`;
  }

  function formatSourceShort(data) {
    let raw = (data.source_text || "").trim();
    // Shorten repetitive docx QR labels cleanly
    raw = raw.replace(/^MÃ QR\s*&\s*LINK TRỰC TIẾP NGUỒN TÀI LIỆU\s*[—–-]\s*[^:]+:\s*/i, "Nguồn: ");
    raw = raw.replace(/^MÃ QR\s*&\s*LINK TRỰC TIẾP NGUỒN TÀI LIỆU\s*[—–-]\s*/i, "");
    raw = raw.replace(/Link trực tiếp:\s*/i, "");
    const links = data.source_links || [];
    if (links.length && links[0].url) {
      const url = esc(links[0].url);
      let label = raw.replace(/https?:\/\/\S+/g, "").replace(/\s+/g, " ").trim();
      label = label.replace(/[.\s—–-]+$/, "");
      if (!label) label = "Xem tài liệu nguồn";
      return `${esc(label)} · <a href="${url}" target="_blank" rel="noopener noreferrer">Mở liên kết →</a>`;
    }
    return renderTextWithLinks(raw, links);
  }

  function renderPhotoCard(data, isSolo = false) {
    const fullCap = [data.label, data.date, data.caption].filter(Boolean).join(" | ");
    let sourceHtml = "";
    if (data.source_text || data.qr_image || (data.source_links && data.source_links.length)) {
      sourceHtml = `<div class="photo-source">`;
      if (data.qr_image) sourceHtml += imgTag(data.qr_image, "Mã QR nguồn: " + data.label);
      sourceHtml += `<div>${formatSourceShort(data)}</div></div>`;
    }
    const hasImg = Boolean(data.image);
    const frameHtml = hasImg ? `<div class="photo-frame">${imgTag(data.image, fullCap)}</div>` : "";
    let captionHtml = "";
    if (!hasImg && (data.caption || "").includes("•")) {
      const bullets = data.caption.split("•").map((x) => x.trim()).filter(Boolean);
      captionHtml = `<figcaption class="photo-caption-body is-milestone">${bullets.map((b) => `<p>• ${esc(b)}</p>`).join("")}</figcaption>`;
    } else {
      captionHtml = `<figcaption class="photo-caption-body">${esc(data.caption || "")}</figcaption>`;
    }
    const shortDate = (data.date || "").replace(/\(CHẶNG ĐƯỜNG 25 NĂM ĐẦU TIÊN\)/i, "· 25 năm đầu").trim();
    return `<figure class="photo-card ${isSolo ? "is-solo" : ""} ${hasImg ? "" : "is-text-only"}">
      <div class="photo-card-head">
        <span>${esc(data.label || "ẢNH TƯ LIỆU")}</span>
        ${shortDate ? `<span class="photo-card-date">${esc(shortDate)}</span>` : ""}
      </div>
      ${frameHtml}
      ${captionHtml}
      ${sourceHtml}
    </figure>`;
  }

  function renderAnyBlock(block) {
    if (!block) return "";
    switch (block.type) {
      case "paragraph":
        return `<p class="prose-p">${renderTextWithLinks(block.text, block.links)}</p>`;
      case "table":
        return renderTable(block, (block.rows || []).length > 8);
      case "callout":
        return renderCallout(block);
      case "qr_grid":
        return renderQrGrid(block);
      case "award_card":
        return renderAwardCard(block);
      case "slogan_card":
        return renderSloganCard(block);
      case "leader_row":
        return `<div class="leader-grid">${(block.cards || []).map(renderLeaderCard).join("")}</div>`;
      case "photo_card":
        return renderPhotoCard(block.data, false);
      default:
        return "";
    }
  }

  function plainTextFromHtml(html) {
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    return (tmp.textContent || "").replace(/\s+/g, " ").trim();
  }

  // ==================== BUILD BOOK PAGES ====================
  function buildBookPages() {
    const pages = [];
    const toc = [];

    function addPage(opts) {
      const idx = pages.length;
      pages.push({
        index: idx,
        pageNum: idx + 1,
        sectionTitle: opts.sectionTitle || "",
        runningLeft: opts.runningLeft || "60 NĂM TRUYỀN THỐNG THANH TRA CAND (1967 – 2027)",
        kind: opts.kind || "normal",
        html: opts.html || "",
        anchorId: opts.anchorId || null,
        searchText: opts.searchText !== undefined ? opts.searchText : plainTextFromHtml(opts.html || ""),
      });
      return idx;
    }

    // Page 1: Cover
    addPage({
      kind: "cover",
      sectionTitle: "Bìa sách",
      html: renderCoverInner(true),
      searchText: "Bìa sách Thanh tra Bộ Công an 1967 2026 Kỷ niệm 60 năm",
    });

    // Page 2: Overview & Stats
    const stats = DATA.stats || {};
    addPage({
      kind: "normal",
      sectionTitle: "Lời giới thiệu",
      anchorId: "gioi-thieu",
      html: `
        ${renderPartHero(
          "Ấn phẩm số hóa truyền thống",
          "Kỷ niệm 60 năm Ngày truyền thống lực lượng Thanh tra CAND",
          "Hồ sơ lãnh đạo, mốc son lịch sử, phần thưởng cao quý và tư liệu hoạt động (1967 – 2026).",
          true
        )}
        <div class="stats-grid">
          <div class="stat-box"><div class="stat-num">60</div><div class="stat-label">Năm truyền thống</div></div>
          <div class="stat-box"><div class="stat-num">${stats.leaders_chief || 10}</div><div class="stat-label">Trưởng ban / Chánh TT</div></div>
          <div class="stat-box"><div class="stat-num">${stats.leaders_deputy || 33}</div><div class="stat-label">Phó Chánh Thanh tra</div></div>
          <div class="stat-box"><div class="stat-num">${stats.archive_photos || 51}</div><div class="stat-label">Ảnh tư liệu hoạt động</div></div>
        </div>
        <div class="callout-box">
          <div class="callout-title">Hướng dẫn đọc sách điện tử</div>
          <p>• Nhấn phím <strong>← / →</strong> hoặc nút hai bên trang để trải nghiệm hiệu ứng <strong>cuộn góc giấy tự nhiên</strong> từ dưới lên.</p>
          <p>• Chọn <strong>Cuộn dọc</strong> ở thanh trên nếu muốn đọc liên tục hoặc in / lưu PDF.</p>
          <p>• Nhấn <strong>Tìm kiếm (Ctrl+K)</strong> để tra cứu nhanh tên lãnh đạo, số quyết định hoặc năm sự kiện.</p>
          <p>• Nhấn vào <strong>bất kỳ ảnh chân dung, bằng khen hoặc tư liệu nào</strong> để xem phóng to độ phân giải cao.</p>
        </div>`,
    });

    // Page 3 & Page 4: Split TOC gracefully into 2 balanced pages (Part I–III / Part IV–V)
    const tocPage1Idx = addPage({
      kind: "toc",
      sectionTitle: "Mục lục (1/2)",
      anchorId: "muc-luc",
      html: "",
    });
    const tocPage2Idx = addPage({
      kind: "toc",
      sectionTitle: "Mục lục (2/2)",
      html: "",
    });

    DATA.parts.forEach((part) => {
      const partShortMap = {
        "phan-i": "Phần I · Khái quát lịch sử",
        "phan-ii": "Phần II · Bảng tổng hợp lãnh đạo",
        "phan-iii": "Phần III · Chánh Thanh tra",
        "phan-iv": "Phần IV · Phó Chánh Thanh tra",
        "phan-v": "Phần V · Tư liệu ảnh hoạt động",
      };
      const partShort = partShortMap[part.id] || part.title.slice(0, 32);
      const partAnchor = part.id;

      if (part.id === "phan-i") {
        const s11 = part.sections[0];
        const pIdx = addPage({
          sectionTitle: partShort,
          anchorId: partAnchor,
          html: `
            ${renderPartHero("Chuyên đề mở đầu", part.title, part.subtitle, true)}
            ${part.blocks.map(renderAnyBlock).join("")}
            ${s11 ? `<h3 class="sec-heading" id="${esc(s11.id)}">${esc(s11.title)}</h3>
              ${s11.subtitle ? `<p class="sec-subtitle">${esc(s11.subtitle)}</p>` : ""}
              ${s11.blocks.map(renderAnyBlock).join("")}` : ""}`,
        });
        toc.push({ id: partAnchor, title: part.title, isPart: true, pageIndex: pIdx });
        if (s11) toc.push({ id: s11.id, title: s11.title, isPart: false, pageIndex: pIdx });

        const s12 = part.sections[1];
        if (s12) {
          const tableBlocks = s12.blocks.filter((b) => b.type !== "callout");
          const calloutBlocks = s12.blocks.filter((b) => b.type === "callout");
          const p12 = addPage({
            sectionTitle: "1.2 · Biên niên (1967 – 1992)",
            anchorId: s12.id,
            html: `<h3 class="sec-heading">${esc(s12.title)}</h3>
              ${s12.subtitle ? `<p class="sec-subtitle">${esc(s12.subtitle)}</p>` : ""}
              ${tableBlocks.map(renderAnyBlock).join("")}`,
          });
          toc.push({ id: s12.id, title: s12.title, isPart: false, pageIndex: p12 });
          if (calloutBlocks.length) {
            addPage({
              sectionTitle: "Quyết định 295/BCA & Bí số A58",
              html: `<h3 class="sec-heading">Tư liệu nền móng: Quyết định 295/BCA (28/5/1967)</h3>
                ${calloutBlocks.map(renderAnyBlock).join("")}`,
            });
          }
        }

        const s13 = part.sections[2];
        if (s13) {
          const tbl13 = s13.blocks.filter((b) => b.type !== "award_card");
          const awards = s13.blocks.filter((b) => b.type === "award_card");
          const p13 = addPage({
            sectionTitle: "1.3 · Phần thưởng cao quý",
            anchorId: s13.id,
            html: `<h3 class="sec-heading">${esc(s13.title)}</h3>
              ${s13.subtitle ? `<p class="sec-subtitle">${esc(s13.subtitle)}</p>` : ""}
              ${tbl13.map(renderAnyBlock).join("")}`,
          });
          toc.push({ id: s13.id, title: s13.title, isPart: false, pageIndex: p13 });
          if (awards.length) {
            addPage({
              sectionTitle: "Huân chương & Danh hiệu cao quý",
              html: `<h3 class="sec-heading">Hình ảnh Phần thưởng cao quý của Đảng, Nhà nước</h3>
                <div class="award-stack">${awards.map(renderAnyBlock).join("")}</div>`,
            });
          }
        }

        const s14 = part.sections[3];
        if (s14) {
          const p14 = addPage({
            sectionTitle: "1.4 · Tổng kết 2026 & Khẩu hiệu 2027",
            anchorId: s14.id,
            html: `<h3 class="sec-heading">${esc(s14.title)}</h3>
              ${s14.subtitle ? `<p class="sec-subtitle">${esc(s14.subtitle)}</p>` : ""}
              ${s14.blocks.map(renderAnyBlock).join("")}`,
          });
          toc.push({ id: s14.id, title: s14.title, isPart: false, pageIndex: p14 });
        }
        return;
      }

      if (part.id === "phan-ii") {
        let partFirstIdx = null;
        part.sections.forEach((sec, si) => {
          const tblBlock = sec.blocks.find((b) => b.type === "table");
          if (tblBlock && tblBlock.rows.length > 14) {
            const chunkSize = 14;
            for (let start = 0; start < tblBlock.rows.length; start += chunkSize) {
              const slice = tblBlock.rows.slice(start, start + chunkSize);
              const isFirst = start === 0;
              const pIdx = addPage({
                sectionTitle: sec.number + " · Danh sách lãnh đạo",
                anchorId: isFirst ? sec.id : null,
                html: `${isFirst ? `<h3 class="sec-heading">${esc(sec.title)}</h3>${sec.subtitle ? `<p class="sec-subtitle">${esc(sec.subtitle)}</p>` : ""}` : `<h3 class="sec-heading">${esc(sec.title)} (tiếp theo)</h3>`}
                  ${renderTable(tblBlock, false, slice)}`,
              });
              if (isFirst) {
                if (partFirstIdx === null) {
                  partFirstIdx = pIdx;
                  toc.push({ id: partAnchor, title: part.title, isPart: true, pageIndex: pIdx });
                }
                toc.push({ id: sec.id, title: sec.title, isPart: false, pageIndex: pIdx });
              }
            }
          } else {
            const hero = si === 0 ? renderPartHero("Hệ thống bảng biểu", part.title, part.subtitle, false) : "";
            const pIdx = addPage({
              sectionTitle: sec.number + " · Tổng hợp lãnh đạo",
              anchorId: sec.id,
              html: `${hero}<h3 class="sec-heading">${esc(sec.title)}</h3>
                ${sec.subtitle ? `<p class="sec-subtitle">${esc(sec.subtitle)}</p>` : ""}
                ${sec.blocks.map(renderAnyBlock).join("")}`,
            });
            if (partFirstIdx === null) {
              partFirstIdx = pIdx;
              toc.push({ id: partAnchor, title: part.title, isPart: true, pageIndex: pIdx });
            }
            toc.push({ id: sec.id, title: sec.title, isPart: false, pageIndex: pIdx });
          }
        });
        return;
      }

      if (part.id === "phan-iii") {
        const allCards = [];
        part.blocks.forEach((b) => { if (b.type === "leader_row") allCards.push(...b.cards); });
        const perPage = 4;
        for (let i = 0; i < allCards.length; i += perPage) {
          const batch = allCards.slice(i, i + perPage);
          const isFirst = i === 0;
          const pIdx = addPage({
            sectionTitle: "Phần III · Chánh Thanh tra",
            anchorId: isFirst ? partAnchor : null,
            html: `${isFirst ? renderPartHero("Chân dung lãnh đạo", part.title, part.subtitle, false) : `<h3 class="sec-heading">Chân dung Trưởng ban / Chánh Thanh tra (tiếp theo)</h3>`}
              <div class="leader-grid ${batch.length >= 3 ? "is-quad" : ""}">${batch.map(renderLeaderCard).join("")}</div>`,
          });
          if (isFirst) toc.push({ id: partAnchor, title: part.title, isPart: true, pageIndex: pIdx });
        }
        return;
      }

      if (part.id === "phan-iv") {
        let partFirstIdx = null;
        part.sections.forEach((sec, si) => {
          const allCards = [];
          sec.blocks.forEach((b) => { if (b.type === "leader_row") allCards.push(...b.cards); });
          const perPage = 4;
          for (let i = 0; i < allCards.length; i += perPage) {
            const batch = allCards.slice(i, i + perPage);
            const isFirst = i === 0;
            const hero = si === 0 && isFirst ? renderPartHero("Chân dung lãnh đạo", part.title, part.subtitle, true) : "";
            const pIdx = addPage({
              sectionTitle: "Phần IV · Phó Chánh TT (" + sec.number + ")",
              anchorId: isFirst ? sec.id : null,
              html: `${hero}${isFirst ? `<h3 class="sec-heading">${esc(sec.title)}</h3>${sec.subtitle ? `<p class="sec-subtitle">${esc(sec.subtitle)}</p>` : ""}` : `<h3 class="sec-heading">${esc(sec.title)} (tiếp theo)</h3>`}
                <div class="leader-grid ${batch.length >= 3 ? "is-quad" : ""}">${batch.map(renderLeaderCard).join("")}</div>`,
            });
            if (partFirstIdx === null) {
              partFirstIdx = pIdx;
              toc.push({ id: partAnchor, title: part.title, isPart: true, pageIndex: pIdx });
            }
            if (isFirst) toc.push({ id: sec.id, title: sec.title, isPart: false, pageIndex: pIdx });
          }
        });
        return;
      }

      if (part.id === "phan-v") {
        let partFirstIdx = null;
        part.sections.forEach((sec, si) => {
          const paras = sec.blocks.filter((b) => b.type === "paragraph");
          const photos = sec.blocks.filter((b) => b.type === "photo_card");
          // Smart pagination: first page of each section shows 1 hero card (leaves airy room for heading/intro/part hero!),
          // subsequent pages show 2 balanced cards with full captions & QR codes!
          let idx = 0;
          while (idx < photos.length) {
            const isFirst = idx === 0;
            const take = isFirst ? 1 : 2;
            const batch = photos.slice(idx, idx + take);
            const isSolo = batch.length === 1;
            const hero = si === 0 && isFirst ? renderPartHero("Tư liệu hình ảnh lịch sử", part.title, part.subtitle, false) : "";
            const intro = isFirst ? `${sec.subtitle ? `<p class="sec-subtitle">${esc(sec.subtitle)}</p>` : ""}${paras.map(renderAnyBlock).join("")}` : "";
            const pIdx = addPage({
              sectionTitle: "Phần V · Tư liệu ảnh (" + sec.number + ")",
              anchorId: isFirst ? sec.id : null,
              html: `${hero}<h3 class="sec-heading">${esc(sec.title)}${isFirst ? "" : " (tiếp theo)"}</h3>${intro}
                <div class="photo-stack">${batch.map((b) => renderPhotoCard(b.data, isSolo)).join("")}</div>`,
            });
            if (partFirstIdx === null) {
              partFirstIdx = pIdx;
              toc.push({ id: partAnchor, title: part.title, isPart: true, pageIndex: pIdx });
            }
            if (isFirst) toc.push({ id: sec.id, title: sec.title, isPart: false, pageIndex: pIdx });
            idx += take;
          }
        });
      }
    });

    // Back Cover
    addPage({
      kind: "back",
      sectionTitle: "Bìa sau",
      html: `
        <div class="back-cover">
          <img src="${COVER_LOTUS}" alt="" class="cover-lotus-bg" />
          <div class="cover-emblem-row" style="margin-bottom:6px">
            <img src="${LOGO_CAND}" alt="Logo Công an nhân dân" class="cover-logo-side" />
            <img src="${LOGO_TT}" alt="Logo Thanh tra Bộ Công an" class="cover-logo-side" />
          </div>
          <h3>Thanh tra Bộ Công an</h3>
          <div class="cover-years" style="font-size:18px;margin:4px 0 12px">1967 – 2027</div>
          <p>“Đổi mới phương thức, hoạt động thanh tra – Đột phá chuyển đổi số – Quản trị kết quả – Nâng cao hiệu lực quản lý”</p>
          <p style="margin-top:14px;font-size:11.5px;opacity:0.8">Sách điện tử được biên tập từ Hồ sơ tư liệu Phòng trưng bày truyền thống — Tháng 12 năm 2026.</p>
          <button class="btn-open-book" style="margin-top:18px" id="btn-back-to-start">↺ Quay về bìa đầu</button>
        </div>`,
      searchText: "Bìa sau Thanh tra Bộ Công an 1967 2027",
    });

    // Fill 2 balanced TOC pages (no overflow!)
    const splitAt = Math.ceil(toc.length / 2);
    const renderTocChunk = (items, label) => `
      <h3 class="sec-heading">${label}</h3>
      <p class="sec-subtitle">Nhấn vào từng mục để chuyển nhanh đến trang tương ứng.</p>
      <div class="book-toc-grid">
        ${items.map((t) => `
          <button class="book-toc-item ${t.isPart ? "is-part" : "is-sub"}" data-goto-page="${t.pageIndex}">
            <span>${esc(t.title)}</span>
            <span class="toc-pg">Tr. ${String(pages[t.pageIndex].pageNum).padStart(2, "0")}</span>
          </button>`).join("")}
      </div>`;
    const toc1Html = renderTocChunk(toc.slice(0, splitAt), "Mục lục tổng quan (1/2)");
    const toc2Html = renderTocChunk(toc.slice(splitAt), "Mục lục tổng quan (2/2)");
    pages[tocPage1Idx].html = toc1Html;
    pages[tocPage1Idx].searchText = plainTextFromHtml(toc1Html);
    pages[tocPage2Idx].html = toc2Html;
    pages[tocPage2Idx].searchText = plainTextFromHtml(toc2Html);

    STATE.pages = pages;
    STATE.tocEntries = toc;
    STATE.searchIndex = pages.map((p) => ({
      pageIndex: p.index,
      pageNum: p.pageNum,
      section: p.sectionTitle,
      text: p.searchText,
      textLower: p.searchText.toLowerCase(),
    }));
  }

  function buildSpreads() {
    const spreads = [];
    const pages = STATE.pages;
    if (!pages.length) return;
    const isSingle = window.innerWidth <= 980;
    if (isSingle) {
      pages.forEach((p, idx) => {
        spreads.push({ kind: p.kind === "cover" || p.kind === "back" ? "cover" : "single", pages: [p], key: idx });
      });
    } else {
      spreads.push({ kind: "cover", pages: [pages[0]] });
      let i = 1;
      while (i < pages.length - 1) {
        const left = pages[i];
        const right = i + 1 < pages.length - 1 ? pages[i + 1] : null;
        spreads.push({ kind: "double", pages: [left, right] });
        i += 2;
      }
      spreads.push({ kind: "cover", pages: [pages[pages.length - 1]] });
    }
    STATE.spreads = spreads;
  }

  function findSpreadForPage(pageIndex) {
    for (let s = 0; s < STATE.spreads.length; s++) {
      if (STATE.spreads[s].pages.some((p) => p && p.index === pageIndex)) return s;
    }
    return 0;
  }

  // ==================== RENDERING + 3D PAGE FLIP ====================
  // Auto-fit safeguard using clean font-size stepping (NEVER CSS zoom, so horizontal width is 100% locked with ZERO right-edge clipping!)
  function autoFitVisiblePages() {
    if (STATE.mode !== "book") return;
    document.querySelectorAll("#book-spread .page-content").forEach((pc) => {
      const inner = pc.querySelector(".page-fit-inner");
      if (!inner) return;
      inner.style.zoom = "";
      pc.style.fontSize = "";
      pc.scrollTop = 0;
      const basePx = 12 * STATE.fontScale;
      let curPx = basePx;
      let guard = 0;
      while (pc.scrollHeight > pc.clientHeight + 2 && curPx > 9.0 && guard < 16) {
        curPx = +(curPx - 0.35).toFixed(2);
        pc.style.fontSize = curPx + "px";
        guard++;
      }
    });
  }

  function renderSheet(page, sideClass) {
    if (!page) {
      return `<div class="page-sheet ${sideClass} blank"><img src="${LOGO_CAND}" alt="" /></div>`;
    }
    if (page.kind === "cover" || page.kind === "back") {
      return `<div class="page-sheet ${sideClass}" style="background:transparent;box-shadow:none">${page.html}</div>`;
    }
    const pStr = String(page.pageNum).padStart(2, "0");
    return `
      <div class="page-sheet ${sideClass}">
        <div class="page-dongson-top">
          <div class="page-shield-badge">
            <span class="psb-lbl">Trang</span>
            <span class="psb-num">${pStr}</span>
          </div>
          <span class="page-sec-tag">${esc(page.sectionTitle || "")}</span>
        </div>
        <div class="page-content"><div class="page-fit-inner">${page.html}</div></div>
        <div class="page-dongson-bottom">
          <span class="pdb-pill">Kỷ niệm 60 năm Ngày truyền thống Thanh tra CAND (1967 – 2027)</span>
        </div>
      </div>`;
  }

  function updateChrome() {
    const sp = STATE.spreads[STATE.spreadIndex];
    if (!sp) return;
    const firstPage = sp.pages.find(Boolean);
    const total = STATE.pages.length;
    const pageInput = document.getElementById("page-input");
    pageInput.max = total;
    pageInput.value = firstPage ? firstPage.pageNum : 1;
    document.getElementById("page-total").textContent = "/ " + total;
    document.getElementById("current-section-label").textContent = firstPage ? firstPage.sectionTitle : "";
    const pct = STATE.spreads.length > 1 ? (STATE.spreadIndex / (STATE.spreads.length - 1)) * 100 : 100;
    document.getElementById("progress-fill").style.width = pct + "%";

    const atStart = STATE.spreadIndex === 0;
    const atEnd = STATE.spreadIndex >= STATE.spreads.length - 1;
    document.getElementById("btn-prev").disabled = atStart;
    document.getElementById("btn-prev-sm").disabled = atStart;
    document.getElementById("btn-first").disabled = atStart;
    document.getElementById("btn-next").disabled = atEnd;
    document.getElementById("btn-next-sm").disabled = atEnd;
    document.getElementById("btn-last").disabled = atEnd;

    const spreadEl = document.getElementById("book-spread");
    const viewportEl = document.getElementById("book-viewport");
    let ctaBar = document.getElementById("cover-cta-bar");
    if (sp.kind === "cover" && sp.pages[0]?.kind === "cover") {
      if (!ctaBar) {
        ctaBar = document.createElement("div");
        ctaBar.id = "cover-cta-bar";
        ctaBar.className = "cover-cta-bar";
        ctaBar.innerHTML = `<button class="btn-open-book" id="btn-open-cover">Mở sách điện tử →</button>`;
        viewportEl.appendChild(ctaBar);
      }
      ctaBar.style.display = "flex";
    } else if (ctaBar) {
      ctaBar.style.display = "none";
    }
    const openBtn = document.getElementById("btn-open-cover");
    if (openBtn) openBtn.onclick = () => goToSpread(1, "next");
    const coverImg = spreadEl.querySelector("#cover-exact-img");
    if (coverImg) coverImg.onclick = () => goToSpread(1, "next");
    const backBtn = spreadEl.querySelector("#btn-back-to-start");
    if (backBtn) backBtn.onclick = () => goToSpread(0, "prev");
  }

  function renderSpreadInstant(useCoverAnim = false) {
    const spreadEl = document.getElementById("book-spread");
    const sp = STATE.spreads[STATE.spreadIndex];
    if (!sp) return;
    spreadEl.className = "book-spread";
    void spreadEl.offsetWidth;
    if (sp.kind === "cover") {
      spreadEl.classList.add("is-cover");
      if (useCoverAnim) spreadEl.classList.add("cover-enter");
      spreadEl.innerHTML = sp.pages[0].html;
    } else if (sp.kind === "single") {
      spreadEl.classList.add("is-double");
      spreadEl.innerHTML = renderSheet(sp.pages[0], "single");
    } else {
      spreadEl.classList.add("is-double");
      spreadEl.innerHTML = renderSheet(sp.pages[0], "left") + renderSheet(sp.pages[1], "right");
    }
    updateChrome();
    requestAnimationFrame(autoFitVisiblePages);
  }

  function renderSpreadInnerHtml(sp) {
    if (sp.kind === "single") return renderSheet(sp.pages[0], "single");
    return renderSheet(sp.pages[0], "left") + renderSheet(sp.pages[1], "right");
  }

  function goToSpread(targetIdx, dir = "") {
    const clamped = Math.max(0, Math.min(STATE.spreads.length - 1, targetIdx));
    if (STATE.flipTimer) {
      window.clearTimeout(STATE.flipTimer);
      STATE.flipTimer = null;
      STATE.isFlipping = false;
    }
    if (clamped === STATE.spreadIndex) {
      if (!dir) renderSpreadInstant();
      return;
    }

    const oldSp = STATE.spreads[STATE.spreadIndex];
    const newSp = STATE.spreads[clamped];
    const inferredDir = dir || (clamped > STATE.spreadIndex ? "next" : "prev");
    const canCurl = window.innerWidth > 980 && oldSp?.kind === "double" && newSp?.kind === "double";

    if (!canCurl) {
      STATE.spreadIndex = clamped;
      renderSpreadInstant(true);
      return;
    }

    // ULTRA-SMOOTH 60FPS GPU 3D CORNER-LIFT PAGE TURN
    STATE.isFlipping = true;
    const spreadEl = document.getElementById("book-spread");
    spreadEl.className = "book-spread is-double is-curling";

    if (inferredDir === "next") {
      // Base: old left + new right; Turning leaf: front = old right, back = new left
      spreadEl.innerHTML =
        renderSheet(oldSp.pages[0], "left") +
        renderSheet(newSp.pages[1], "right") +
        `<div class="page-cast-shadow shadow-next-right"></div>` +
        `<div class="page-cast-shadow shadow-next-left"></div>` +
        `<div class="gpu-leaf turn-next">
           <div class="gpu-face front">${renderSheet(oldSp.pages[1], "right")}<div class="gpu-sheen"></div></div>
           <div class="gpu-face back">${renderSheet(newSp.pages[0], "left")}<div class="gpu-sheen"></div></div>
         </div>`;
    } else {
      // Base: new left + old right; Turning leaf: front = old left, back = new right
      spreadEl.innerHTML =
        renderSheet(newSp.pages[0], "left") +
        renderSheet(oldSp.pages[1], "right") +
        `<div class="page-cast-shadow shadow-prev-left"></div>` +
        `<div class="page-cast-shadow shadow-prev-right"></div>` +
        `<div class="gpu-leaf turn-prev">
           <div class="gpu-face front">${renderSheet(oldSp.pages[0], "left")}<div class="gpu-sheen"></div></div>
           <div class="gpu-face back">${renderSheet(newSp.pages[1], "right")}<div class="gpu-sheen"></div></div>
         </div>`;
    }

    STATE.spreadIndex = clamped;
    updateChrome();
    // Run auto-fit right after paint setup so zero mid-frame layout thrash occurs
    autoFitVisiblePages();

    STATE.flipTimer = window.setTimeout(() => {
      STATE.isFlipping = false;
      STATE.flipTimer = null;
      renderSpreadInstant(false);
    }, 630);
  }

  function renderScrollMode() {
    const stage = document.getElementById("scroll-stage");
    let html = `<div class="scroll-cover">${renderCoverInner(false)}</div>`;
    DATA.parts.forEach((part, idx) => {
      html += `<section class="scroll-section" id="scroll-${esc(part.id)}">
        ${renderPartHero("Hồ sơ lưu trữ truyền thống", part.title, part.subtitle, idx % 2 === 0)}
        ${part.blocks.map(renderAnyBlock).join("")}`;
      part.sections.forEach((sec) => {
        html += `<div id="scroll-${esc(sec.id)}" style="margin-top:22px">
          <h3 class="sec-heading">${esc(sec.title)}</h3>
          ${sec.subtitle ? `<p class="sec-subtitle">${esc(sec.subtitle)}</p>` : ""}
          ${sec.blocks.map(renderAnyBlock).join("")}
        </div>`;
      });
      html += `</section>`;
    });
    stage.innerHTML = html;
  }

  function renderTocDrawer() {
    const stats = DATA.stats || {};
    document.getElementById("toc-stats").innerHTML = `
      <span>${STATE.pages.length} trang</span>
      <span>${(stats.leaders_chief || 10) + (stats.leaders_deputy || 33)} lãnh đạo</span>
      <span>${stats.archive_photos || 51} ảnh tư liệu</span>`;
    document.getElementById("toc-list").innerHTML = STATE.tocEntries.map((t) => `
      <button class="book-toc-item ${t.isPart ? "is-part" : "is-sub"}" data-goto-page="${t.pageIndex}" data-goto-scroll="scroll-${esc(t.id)}">
        <span>${esc(t.title)}</span>
        <span class="toc-pg">Tr. ${String(STATE.pages[t.pageIndex].pageNum).padStart(2, "0")}</span>
      </button>`).join("");
  }

  function goToPage(pageIndex) {
    if (STATE.mode === "scroll") {
      const tocMatch = STATE.tocEntries.find((t) => t.pageIndex === pageIndex);
      if (tocMatch) {
        const el = document.getElementById("scroll-" + tocMatch.id);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }
    const targetSpread = findSpreadForPage(pageIndex);
    goToSpread(targetSpread, targetSpread > STATE.spreadIndex ? "next" : "prev");
  }

  function setMode(mode) {
    STATE.mode = mode;
    document.body.classList.toggle("mode-book", mode === "book");
    document.body.classList.toggle("mode-scroll", mode === "scroll");
    document.getElementById("btn-mode-book").classList.toggle("active", mode === "book");
    document.getElementById("btn-mode-scroll").classList.toggle("active", mode === "scroll");
  }

  function toggleToc(open) {
    document.getElementById("toc-drawer").classList.toggle("open", open);
    document.getElementById("toc-backdrop").classList.toggle("open", open);
  }

  function toggleSearch(open) {
    const bd = document.getElementById("search-backdrop");
    bd.classList.toggle("open", open);
    if (open) setTimeout(() => document.getElementById("search-input").focus(), 40);
  }

  function runSearch(query) {
    const q = query.trim();
    const resEl = document.getElementById("search-results");
    const metaEl = document.getElementById("search-meta");
    if (!q) {
      metaEl.textContent = "Nhập từ khóa để tra cứu toàn văn trong hồ sơ trưng bày.";
      resEl.innerHTML = "";
      return;
    }
    const ql = q.toLowerCase();
    const hits = [];
    for (const item of STATE.searchIndex) {
      const pos = item.textLower.indexOf(ql);
      if (pos !== -1) {
        const start = Math.max(0, pos - 48);
        const end = Math.min(item.text.length, pos + q.length + 72);
        let snip = esc(item.text.slice(start, end));
        const re = new RegExp("(" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig");
        snip = snip.replace(re, "<mark>$1</mark>");
        hits.push({ ...item, snippet: (start > 0 ? "…" : "") + snip + (end < item.text.length ? "…" : "") });
      }
    }
    metaEl.textContent = `Tìm thấy ${hits.length} trang khớp với "${q}".`;
    resEl.innerHTML = hits.slice(0, 40).map((h) => `
      <button class="search-item" data-search-page="${h.pageIndex}">
        <div class="search-item-head">
          <span>${esc(h.section)}</span>
          <span>Trang ${h.pageNum}</span>
        </div>
        <div class="search-item-snippet">${h.snippet}</div>
      </button>`).join("");
  }

  // ==================== LIGHTBOX ====================
  function openLightbox(idx) {
    if (idx < 0 || idx >= STATE.gallery.length) return;
    STATE.galleryIdx = idx;
    const item = STATE.gallery[idx];
    document.getElementById("lb-img").src = item.src;
    document.getElementById("lb-img").alt = item.caption;
    document.getElementById("lb-caption").textContent = item.caption || "";
    document.getElementById("lb-counter").textContent = `Ảnh ${idx + 1} / ${STATE.gallery.length}`;
    document.getElementById("lb-stage").classList.remove("zoomed");
    document.getElementById("lb-zoom").textContent = "Phóng to";
    document.getElementById("lightbox").classList.add("open");
  }

  function closeLightbox() { document.getElementById("lightbox").classList.remove("open"); }
  function stepLightbox(delta) {
    const len = STATE.gallery.length;
    if (!len) return;
    openLightbox((STATE.galleryIdx + delta + len) % len);
  }

  // ==================== EVENTS ====================
  function bindEvents() {
    document.getElementById("btn-mode-book").addEventListener("click", () => setMode("book"));
    document.getElementById("btn-mode-scroll").addEventListener("click", () => setMode("scroll"));

    document.getElementById("btn-prev").addEventListener("click", () => goToSpread(STATE.spreadIndex - 1, "prev"));
    document.getElementById("btn-prev-sm").addEventListener("click", () => goToSpread(STATE.spreadIndex - 1, "prev"));
    document.getElementById("btn-next").addEventListener("click", () => goToSpread(STATE.spreadIndex + 1, "next"));
    document.getElementById("btn-next-sm").addEventListener("click", () => goToSpread(STATE.spreadIndex + 1, "next"));
    document.getElementById("btn-first").addEventListener("click", () => goToSpread(0, "prev"));
    document.getElementById("btn-last").addEventListener("click", () => goToSpread(STATE.spreads.length - 1, "next"));

    document.getElementById("page-input").addEventListener("change", (e) => {
      const p = parseInt(e.target.value, 10);
      if (!isNaN(p)) goToPage(Math.max(0, Math.min(STATE.pages.length - 1, p - 1)));
    });

    document.getElementById("progress-track").addEventListener("click", (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const targetSpread = Math.round(ratio * (STATE.spreads.length - 1));
      goToSpread(targetSpread, targetSpread > STATE.spreadIndex ? "next" : "prev");
    });

    document.getElementById("btn-toc").addEventListener("click", () => toggleToc(true));
    document.getElementById("btn-toc-close").addEventListener("click", () => toggleToc(false));
    document.getElementById("toc-backdrop").addEventListener("click", () => toggleToc(false));

    document.getElementById("btn-search").addEventListener("click", () => toggleSearch(true));
    document.getElementById("btn-search-close").addEventListener("click", () => toggleSearch(false));
    document.getElementById("search-backdrop").addEventListener("click", (e) => {
      if (e.target === e.currentTarget) toggleSearch(false);
    });
    document.getElementById("search-input").addEventListener("input", (e) => runSearch(e.target.value));

    document.getElementById("btn-font-dec").addEventListener("click", () => {
      STATE.fontScale = Math.max(0.84, +(STATE.fontScale - 0.08).toFixed(2));
      document.documentElement.style.setProperty("--scale", STATE.fontScale);
      requestAnimationFrame(autoFitVisiblePages);
    });
    document.getElementById("btn-font-inc").addEventListener("click", () => {
      STATE.fontScale = Math.min(1.32, +(STATE.fontScale + 0.08).toFixed(2));
      document.documentElement.style.setProperty("--scale", STATE.fontScale);
      requestAnimationFrame(autoFitVisiblePages);
    });

    document.getElementById("btn-fullscreen").addEventListener("click", () => {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
      else document.exitFullscreen?.();
    });
    document.getElementById("btn-print").addEventListener("click", () => window.print());

    document.getElementById("lb-close").addEventListener("click", closeLightbox);
    document.getElementById("lb-prev").addEventListener("click", () => stepLightbox(-1));
    document.getElementById("lb-next").addEventListener("click", () => stepLightbox(1));
    const toggleZoom = () => {
      const zoomed = document.getElementById("lb-stage").classList.toggle("zoomed");
      document.getElementById("lb-zoom").textContent = zoomed ? "Thu nhỏ" : "Phóng to";
    };
    document.getElementById("lb-zoom").addEventListener("click", toggleZoom);
    document.getElementById("lb-img").addEventListener("click", toggleZoom);

    document.body.addEventListener("click", (e) => {
      const gotoBtn = e.target.closest("[data-goto-page]");
      if (gotoBtn) {
        const pIdx = parseInt(gotoBtn.dataset.gotoPage, 10);
        const scrollId = gotoBtn.dataset.gotoScroll;
        toggleToc(false);
        if (STATE.mode === "scroll" && scrollId) {
          const el = document.getElementById(scrollId);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          goToPage(pIdx);
        }
        return;
      }
      const searchBtn = e.target.closest("[data-search-page]");
      if (searchBtn) {
        toggleSearch(false);
        goToPage(parseInt(searchBtn.dataset.searchPage, 10));
        return;
      }
      const gImg = e.target.closest("img[data-gallery]");
      if (gImg) openLightbox(parseInt(gImg.dataset.gallery, 10));
    });

    document.body.addEventListener("input", (e) => {
      const inp = e.target.closest(".table-filter-input");
      if (!inp) return;
      const tbl = document.getElementById(inp.dataset.tableTarget);
      if (!tbl) return;
      const q = inp.value.trim().toLowerCase();
      tbl.querySelectorAll("tbody tr").forEach((tr) => {
        tr.style.display = !q || tr.textContent.toLowerCase().includes(q) ? "" : "none";
      });
    });

    document.addEventListener("keydown", (e) => {
      const lbOpen = document.getElementById("lightbox").classList.contains("open");
      const searchOpen = document.getElementById("search-backdrop").classList.contains("open");
      const tocOpen = document.getElementById("toc-drawer").classList.contains("open");
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        toggleSearch(!searchOpen);
        return;
      }
      if (e.key === "Escape") {
        if (lbOpen) return closeLightbox();
        if (searchOpen) return toggleSearch(false);
        if (tocOpen) return toggleToc(false);
        return;
      }
      if (lbOpen) {
        if (e.key === "ArrowLeft") stepLightbox(-1);
        if (e.key === "ArrowRight") stepLightbox(1);
        return;
      }
      if (searchOpen || ["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) return;
      if (STATE.mode === "book") {
        if (e.key === "ArrowRight" || e.key === " ") {
          e.preventDefault();
          goToSpread(STATE.spreadIndex + 1, "next");
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          goToSpread(STATE.spreadIndex - 1, "prev");
        } else if (e.key === "Home") goToSpread(0, "prev");
        else if (e.key === "End") goToSpread(STATE.spreads.length - 1, "next");
        else if (e.key.toLowerCase() === "m") toggleToc(!tocOpen);
      }
    });

    let lastSingle = window.innerWidth <= 980;
    window.addEventListener("resize", () => {
      const nowSingle = window.innerWidth <= 980;
      if (nowSingle !== lastSingle) {
        const curPage = STATE.spreads[STATE.spreadIndex]?.pages?.find(Boolean)?.index || 0;
        lastSingle = nowSingle;
        buildSpreads();
        STATE.spreadIndex = findSpreadForPage(curPage);
        renderSpreadInstant(false);
      }
    });

    // Touch swipe navigation on mobile
    let touchStartX = 0, touchStartY = 0;
    const bookStage = document.getElementById("book-stage");
    bookStage.addEventListener("touchstart", (e) => {
      if (e.touches.length !== 1 || e.target.closest(".table-wrap")) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });
    bookStage.addEventListener("touchend", (e) => {
      if (!touchStartX || STATE.mode !== "book") return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      touchStartX = 0; touchStartY = 0;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0) goToSpread(STATE.spreadIndex + 1, "next");
        else goToSpread(STATE.spreadIndex - 1, "prev");
      }
    }, { passive: true });
  }

  // ==================== INIT ====================
  buildBookPages();
  buildSpreads();
  renderTocDrawer();
  renderScrollMode();
  bindEvents();
  renderSpreadInstant(false);
})();
