(function () {
  'use strict';

  window.Bai28 = window.Bai28 || {};

  const SCENARIOS = [
    { id: 'layers', label: '1. Xử lí lớp (Hình 28.1 & 28.2)' },
    { id: 'timing', label: '2. Thời gian, GIF & Blend (28.3–28.4)' },
    { id: 'waiting', label: '3. NV1 & NV2: Dựng Waiting.gif' },
    { id: 'bounce', label: '4. Vận dụng: Quả bóng nảy' }
  ];

  let activeScenario = 'layers';
  let playTimer = null;

  function stopPlayback() {
    if (playTimer) {
      clearTimeout(playTimer);
      playTimer = null;
    }
  }

  // ==================== SCENARIO 1: HÌNH 28.1 & 28.2 ====================
  function renderLayersScenario(root) {
    let layers = [
      { id: 1, name: 'FIG_11_5.jpg', visible: true, linked: false, lockPixels: false, lockPos: false, lockAlpha: false, color: '#0B7A75', x: 70, y: 50, w: 190, h: 120 },
      { id: 2, name: 'FIG_11_7.jpg #1', visible: false, linked: false, lockPixels: false, lockPos: false, lockAlpha: false, color: '#D97706', x: 180, y: 120, w: 180, h: 110 },
      { id: 3, name: 'FIG_11_7.jpg', visible: true, linked: true, lockPixels: false, lockPos: false, lockAlpha: false, color: '#2563EB', x: 150, y: 155, w: 230, h: 130 },
      { id: 4, name: 'layer 1', visible: false, linked: false, lockPixels: false, lockPos: false, lockAlpha: false, color: '#94A3B8', x: 40, y: 40, w: 380, h: 260 }
    ];
    let selectedId = 1;
    let statusMsg = 'Đang mô phỏng Hình 28.2. Thử chọn từng lớp rồi bấm "Merge Down", hoặc bật Khoá (Lock) / Dây xích (Gom cụm)!';

    function draw() {
      const canvas = document.getElementById('prac-layers-canvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#E2E8F0';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let i = layers.length - 1; i >= 0; i--) {
        const l = layers[i];
        if (!l.visible) continue;
        ctx.save();
        ctx.fillStyle = l.color;
        ctx.fillRect(l.x, l.y, l.w, l.h);
        ctx.strokeStyle = l.id === selectedId ? '#FEF08A' : '#FFFFFF';
        ctx.lineWidth = l.id === selectedId ? 4 : 2;
        ctx.strokeRect(l.x, l.y, l.w, l.h);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 14px "Be Vietnam Pro", sans-serif';
        ctx.fillText(l.name, l.x + 12, l.y + 26);
        if (l.mergedLabel) {
          ctx.font = '12px "Be Vietnam Pro", sans-serif';
          ctx.fillText(l.mergedLabel, l.x + 12, l.y + 46);
        }
        ctx.restore();
      }
    }

    function updateUI() {
      const sel = layers.find((l) => l.id === selectedId) || layers[0];
      const listEl = document.getElementById('prac-layers-list');
      const statusEl = document.getElementById('prac-layers-status');
      if (statusEl) statusEl.textContent = statusMsg;

      listEl.innerHTML = layers.map((l) => `
        <div class="layer-row-dark ${l.id === selectedId ? 'is-selected' : ''}" data-lid="${l.id}">
          <button type="button" class="icon-toggle-btn ${l.visible ? 'is-on' : ''}" data-eye="${l.id}" title="Hiện/Ẩn lớp">${l.visible ? '👁' : '—'}</button>
          <button type="button" class="icon-toggle-btn ${l.linked ? 'is-on' : ''}" data-link="${l.id}" title="Gom cụm (Dây xích)">🔗</button>
          <span style="flex:1; font-weight:600;">${l.name}</span>
          <span style="font-size:11px; color:#9DB0BA;">${l.lockPos ? '🔒Vị trí' : ''}${l.lockPixels ? ' 🔒Ảnh' : ''}</span>
        </div>
      `).join('');

      document.getElementById('lock-pixels-btn').classList.toggle('is-on', sel.lockPixels);
      document.getElementById('lock-pos-btn').classList.toggle('is-on', sel.lockPos);
      document.getElementById('lock-alpha-btn').classList.toggle('is-on', sel.lockAlpha);
      draw();
    }

    root.innerHTML = `
      <div class="practice-grid">
        <div class="practice-canvas-col">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <strong>Khung xem lớp ảnh (Mô phỏng Hình 28.1 &amp; 28.2)</strong>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <button type="button" class="studio-btn" id="move-left-btn">← Dịch trái</button>
              <button type="button" class="studio-btn" id="move-right-btn">Dịch phải →</button>
              <button type="button" class="studio-btn" id="reset-282-btn">↺ Khôi phục Hình 28.2</button>
            </div>
          </div>
          <canvas id="prac-layers-canvas" width="520" height="340" style="width:100%; max-width:520px; border-radius:8px; border:1px solid #4B5966;"></canvas>
          <div class="status-banner" id="prac-layers-status"></div>
        </div>
        <div class="practice-controls-col">
          <div class="studio-card">
            <h3>Lock (Hình 28.1) cho lớp đang chọn</h3>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <button type="button" class="icon-toggle-btn" id="lock-pixels-btn">🖌 Điểm ảnh</button>
              <button type="button" class="icon-toggle-btn" id="lock-pos-btn">✥ Vị trí &amp; kích thước</button>
              <button type="button" class="icon-toggle-btn" id="lock-alpha-btn">α Kênh Alpha</button>
            </div>
          </div>
          <div class="studio-card">
            <h3>Hộp thoại Layers (Thứ tự trên → dưới)</h3>
            <div id="prac-layers-list"></div>
            <button type="button" class="studio-btn is-primary" id="btn-merge-down" style="width:100%; justify-content:center; margin-top:6px;">
              ⬇ Thực hiện Merge Down
            </button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('prac-layers-list').addEventListener('click', (ev) => {
      const eye = ev.target.closest('[data-eye]');
      if (eye) {
        const l = layers.find((x) => x.id === Number(eye.dataset.eye));
        if (l) { l.visible = !l.visible; updateUI(); }
        return;
      }
      const link = ev.target.closest('[data-link]');
      if (link) {
        const l = layers.find((x) => x.id === Number(link.dataset.link));
        if (l) {
          l.linked = !l.linked;
          statusMsg = l.linked ? `Đã gắn dây xích gom cụm cho "${l.name}". Thử bấm Dịch trái/phải!` : `Đã bỏ gom cụm khỏi "${l.name}".`;
          updateUI();
        }
        return;
      }
      const row = ev.target.closest('[data-lid]');
      if (row) {
        selectedId = Number(row.dataset.lid);
        updateUI();
      }
    });

    document.getElementById('lock-pixels-btn').addEventListener('click', () => {
      const sel = layers.find((l) => l.id === selectedId);
      if (sel) { sel.lockPixels = !sel.lockPixels; statusMsg = `Khoá điểm ảnh của "${sel.name}": ${sel.lockPixels ? 'BẬT' : 'TẮT'}.`; updateUI(); }
    });
    document.getElementById('lock-pos-btn').addEventListener('click', () => {
      const sel = layers.find((l) => l.id === selectedId);
      if (sel) { sel.lockPos = !sel.lockPos; statusMsg = `Khoá vị trí & kích thước của "${sel.name}": ${sel.lockPos ? 'BẬT' : 'TẮT'}.`; updateUI(); }
    });
    document.getElementById('lock-alpha-btn').addEventListener('click', () => {
      const sel = layers.find((l) => l.id === selectedId);
      if (sel) { sel.lockAlpha = !sel.lockAlpha; statusMsg = `Khoá kênh Alpha của "${sel.name}": ${sel.lockAlpha ? 'BẬT' : 'TẮT'}.`; updateUI(); }
    });

    function moveSelected(dx) {
      const sel = layers.find((l) => l.id === selectedId);
      if (!sel) return;
      const targets = sel.linked ? layers.filter((l) => l.linked) : [sel];
      const blocked = targets.filter((t) => t.lockPos);
      if (blocked.length) {
        statusMsg = `Không thể di chuyển "${blocked.map((b) => b.name).join(', ')}" vì đang bật Khoá Vị trí & kích thước!`;
        updateUI();
        return;
      }
      targets.forEach((t) => { t.x = Math.max(10, Math.min(280, t.x + dx)); });
      statusMsg = targets.length > 1
        ? `Đã dịch chuyển cùng lúc ${targets.length} lớp được gom cụm (dây xích)!`
        : `Đã dịch chuyển lớp "${sel.name}".`;
      updateUI();
    }

    document.getElementById('move-left-btn').addEventListener('click', () => moveSelected(-25));
    document.getElementById('move-right-btn').addEventListener('click', () => moveSelected(25));

    document.getElementById('btn-merge-down').addEventListener('click', () => {
      const idx = layers.findIndex((l) => l.id === selectedId);
      if (idx < 0) return;
      const sel = layers[idx];
      if (!sel.visible) {
        statusMsg = `Không thể Merge Down "${sel.name}" vì lớp này đang bị ẩn (tắt mắt)!`;
        updateUI();
        return;
      }
      // Tìm lớp hiển thị ngay bên dưới
      let targetIdx = -1;
      for (let i = idx + 1; i < layers.length; i++) {
        if (layers[i].visible) { targetIdx = i; break; }
      }
      if (targetIdx === -1) {
        statusMsg = `Không thể Merge Down "${sel.name}" vì không có lớp đang hiển thị nào nằm ở bên dưới!`;
        updateUI();
        return;
      }
      // Trong Hình 28.2 gốc (nếu giữa sel và targetIdx có lớp ẩn như lớp 2, trong GIMP lớp hiển thị gần nhất dưới lớp 1 là lớp 3)
      const below = layers[targetIdx];
      below.mergedLabel = `(Đã gộp cùng ${sel.name})`;
      layers.splice(idx, 1);
      selectedId = below.id;
      statusMsg = `Thành công! Đã gộp "${sel.name}" xuống lớp hiển thị "${below.name}".`;
      window.Bai28.markPracticeDone('layers');
      updateUI();
    });

    document.getElementById('reset-282-btn').addEventListener('click', () => renderLayersScenario(root));
    updateUI();
  }

  // ==================== SCENARIO 2: TIMING & BLEND (HÌNH 28.3 & 28.4) ====================
  function renderTimingScenario(root) {
    const frames = [
      { id: 6, label: 'Frame 6', color: '#E11D48', size: 62 },
      { id: 5, label: 'Frame 5 (10000ms)', color: '#D97706', size: 54 },
      { id: 4, label: 'Frame 4', color: '#059669', size: 46 },
      { id: 3, label: 'Frame 3 (500ms)', color: '#0284C7', size: 38 },
      { id: 2, label: 'Frame 2 (1000ms)', color: '#7C3AED', size: 30 },
      { id: 1, label: 'Frame 1', color: '#DB2777', size: 22 }
    ];
    let defaultDelay = 2000;
    let loopForever = true;
    let useAllDelay = false;
    let playing = false;
    let curOrderIdx = 0; // 0 = Frame 1 (bottom) .. 5 = Frame 6 (top)

    function parseDuration(name) {
      if (useAllDelay) return defaultDelay;
      const m = name.match(/\((\d+)\s*ms\)/i);
      return m ? Number(m[1]) : defaultDelay;
    }

    function drawFrame(orderIdx) {
      const f = frames[frames.length - 1 - orderIdx];
      const canvas = document.getElementById('prac-timing-canvas');
      if (!canvas || !f) return;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#FFFBEB';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Bông hoa nở dần theo khung hình
      const cx = canvas.width / 2, cy = canvas.height / 2;
      for (let p = 0; p < 8; p++) {
        const ang = (p * Math.PI) / 4 + orderIdx * 0.15;
        ctx.fillStyle = f.color;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(ang) * f.size, cy + Math.sin(ang) * f.size, 22, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#FACC15';
      ctx.beginPath(); ctx.arc(cx, cy, 26, 0, Math.PI * 2); ctx.fill();

      const dur = parseDuration(f.label);
      ctx.fillStyle = 'rgba(16,32,39,0.82)';
      ctx.fillRect(14, 14, 290, 52);
      ctx.fillStyle = '#FEF3C7';
      ctx.font = 'bold 14px "Be Vietnam Pro", sans-serif';
      ctx.fillText(`Đang phát: ${f.label}`, 24, 34);
      ctx.font = '13px "JetBrains Mono", monospace';
      ctx.fillText(`Thời lượng khung: ${dur} ms`, 24, 54);
    }

    function scheduleNext() {
      if (!playing) return;
      drawFrame(curOrderIdx);
      const f = frames[frames.length - 1 - curOrderIdx];
      const ms = Math.max(150, Math.min(4000, parseDuration(f.label))); // cap preview at 4s if 10000ms for smooth UX
      const info = document.getElementById('timing-play-note');
      if (info) {
        const realMs = parseDuration(f.label);
        info.textContent = `Đang trình chiếu ${f.label} (${realMs} ms)${realMs > 4000 ? ' — tua nhanh mô phỏng sau 4 giây' : ''}`;
      }
      playTimer = setTimeout(() => {
        curOrderIdx++;
        if (curOrderIdx >= frames.length) {
          if (loopForever) {
            curOrderIdx = 0;
          } else {
            playing = false;
            document.getElementById('btn-timing-play').textContent = '▶ Playback';
            if (info) info.textContent = 'Đã phát xong 1 lượt rồi dừng (vì tắt Loop forever).';
            return;
          }
        }
        scheduleNext();
      }, ms);
    }

    function updateBlendCalc() {
      const n = Number(document.getElementById('blend-layers-num').value);
      const k = Number(document.getElementById('blend-inter-num').value);
      const looped = document.getElementById('blend-looped-chk').checked;
      const contentLayers = Math.max(2, n - 1);
      const transitions = looped ? contentLayers : (contentLayers - 1);
      const totalInter = transitions * k;
      document.getElementById('blend-result-box').innerHTML = `
        Số lớp nội dung (trừ lớp nền): <strong>${contentLayers}</strong> • Số khoảng chuyển: <strong>${transitions}</strong><br/>
        Tổng số khung hình trung gian tạo ra: <strong style="color:#FEF08A; font-size:15px;">${totalInter} khung</strong>
      `;
    }

    root.innerHTML = `
      <div class="practice-grid">
        <div class="practice-canvas-col">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <strong>Xem trước Playback &amp; Thời gian khung hình (Hình 28.4)</strong>
            <button type="button" class="studio-btn is-primary" id="btn-timing-play">▶ Playback</button>
          </div>
          <canvas id="prac-timing-canvas" width="520" height="310" style="width:100%; max-width:520px; border-radius:8px; border:1px solid #4B5966;"></canvas>
          <div class="status-banner" id="timing-play-note">Nháy "▶ Playback" để xem thứ tự phát từ Frame 1 (dưới) lên Frame 6 (trên).</div>
        </div>
        <div class="practice-controls-col">
          <div class="studio-card">
            <h3>Cấu hình Export Image as GIF (Hình 28.3)</h3>
            <label style="display:flex; gap:8px; align-items:center; font-size:13px; margin-bottom:6px;">
              <input type="checkbox" id="chk-loop-forever" checked /> Loop forever (Lặp vô hạn)
            </label>
            <label style="display:flex; gap:8px; align-items:center; font-size:13px; margin-bottom:8px;">
              <input type="checkbox" id="chk-use-all-delay" /> Use delay entered above for all frames
            </label>
            <label style="font-size:12.5px; color:#9DB0BA;">Delay between frames where unspecified (ms):</label>
            <input type="number" id="inp-default-delay" value="2000" min="100" max="10000" step="100" style="width:100%; margin-top:4px; padding:5px 8px; background:#14191D; color:#fff; border:1px solid #36414B; border-radius:5px;" />
          </div>

          <div class="studio-card">
            <h3>Máy tính hiệu ứng Blend (Luyện tập 2)</h3>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:8px;">
              <div>
                <label style="font-size:12px; color:#9DB0BA;">Tổng số lớp (≥3)</label>
                <input type="number" id="blend-layers-num" value="5" min="3" max="10" style="width:100%; padding:5px; background:#14191D; color:#fff; border:1px solid #36414B; border-radius:5px;" />
              </div>
              <div>
                <label style="font-size:12px; color:#9DB0BA;">Intermediate frames</label>
                <input type="number" id="blend-inter-num" value="5" min="1" max="15" style="width:100%; padding:5px; background:#14191D; color:#fff; border:1px solid #36414B; border-radius:5px;" />
              </div>
            </div>
            <label style="display:flex; gap:8px; align-items:center; font-size:13px; margin-bottom:8px;">
              <input type="checkbox" id="blend-looped-chk" /> Tích chọn Looped
            </label>
            <div id="blend-result-box" style="font-size:12.5px; background:#14191D; padding:8px 10px; border-radius:6px; border:1px solid #354654;"></div>
          </div>
        </div>
      </div>
    `;

    document.getElementById('btn-timing-play').addEventListener('click', () => {
      playing = !playing;
      document.getElementById('btn-timing-play').textContent = playing ? '⏸ Dừng Playback' : '▶ Playback';
      if (playing) {
        curOrderIdx = 0;
        window.Bai28.markPracticeDone('timing');
        scheduleNext();
      } else {
        stopPlayback();
      }
    });

    document.getElementById('chk-loop-forever').addEventListener('change', (e) => { loopForever = e.target.checked; });
    document.getElementById('chk-use-all-delay').addEventListener('change', (e) => { useAllDelay = e.target.checked; drawFrame(curOrderIdx); });
    document.getElementById('inp-default-delay').addEventListener('input', (e) => {
      defaultDelay = Math.max(100, Number(e.target.value) || 2000);
      drawFrame(curOrderIdx);
    });

    ['blend-layers-num', 'blend-inter-num', 'blend-looped-chk'].forEach((id) => {
      document.getElementById(id).addEventListener('input', updateBlendCalc);
    });

    drawFrame(0);
    updateBlendCalc();
  }

  // ==================== SCENARIO 3: NV1 & NV2 WAITING.GIF ====================
  function renderWaitingScenario(root) {
    let nv1Stage = 0; // 0: blank -> 1: 12h dash -> 2: Flip Vert (2 dashes) -> 3: Rotate 45 (4 dashes) -> 4: Rotate 90 (8 dashes)
    const filledFrames = new Array(8).fill(false); // 8 dashes clockwise for NV2
    let layer1Deleted = false;
    let playing = false;
    let playIdx = 0;

    function drawSpinnerOnCanvas(canvas, activeDashIdx, stage) {
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2, cy = canvas.height / 2;
      let dashes = [];
      if (stage === 1) dashes = [0];
      else if (stage === 2) dashes = [0, 4];
      else if (stage === 3) dashes = [0, 1, 4, 5];
      else if (stage >= 4) dashes = [0, 1, 2, 3, 4, 5, 6, 7];

      dashes.forEach((idx) => {
        const ang = -Math.PI / 2 + idx * (Math.PI / 4);
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(ang + Math.PI / 2);
        ctx.fillStyle = (idx === activeDashIdx) ? '#7f7f7f' : '#dcdcdc';
        ctx.beginPath();
        ctx.roundRect(-10, -108, 20, 56, 10);
        ctx.fill();
        ctx.restore();
      });

      if (stage === 0) {
        ctx.fillStyle = '#64748B';
        ctx.font = 'bold 15px "Be Vietnam Pro", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Bấm từng bước NV1 bên phải để vẽ 8 nét (500×500)', cx, cy);
      }
    }

    function renderFilmstrip() {
      const strip = document.getElementById('nv2-filmstrip');
      if (!strip) return;
      strip.innerHTML = filledFrames.map((done, i) => `
        <div class="film-frame-card ${playing && playIdx === i ? 'is-active' : ''}">
          <div>Khung ${i + 1}</div>
          <div style="color:${done ? '#15803D' : '#94A3B8'};">${done ? '✓ Đã tô nét ' + (i + 1) : 'Chờ tô...'}</div>
        </div>
      `).join('');
    }

    function runWaitingPlay() {
      if (!playing) return;
      const canvas = document.getElementById('prac-waiting-canvas');
      if (canvas) drawSpinnerOnCanvas(canvas, playIdx, 4);
      renderFilmstrip();
      playTimer = setTimeout(() => {
        playIdx = (playIdx + 1) % 8;
        runWaitingPlay();
      }, 150);
    }

    function updateStatus(msg) {
      const el = document.getElementById('waiting-status');
      if (el) el.textContent = msg;
    }

    root.innerHTML = `
      <div class="practice-grid">
        <div class="practice-canvas-col">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <strong>Mô phỏng NV1 &amp; NV2: Biểu tượng chờ Waiting.gif</strong>
            <div style="display:flex; gap:6px;">
              <button type="button" class="studio-btn is-primary" id="btn-wait-play" disabled>▶ Playback Waiting.gif</button>
              <button type="button" class="studio-btn" id="btn-wait-reset">↺ Làm lại</button>
            </div>
          </div>
          <canvas id="prac-waiting-canvas" width="460" height="290" style="width:100%; max-width:460px; border-radius:8px; border:1px solid #4B5966;"></canvas>
          <div class="filmstrip-grid" id="nv2-filmstrip"></div>
          <div class="status-banner" id="waiting-status">Bắt đầu Nhiệm vụ 1: Tạo nét bo góc Radius 30 ở vị trí 12 giờ.</div>
        </div>
        <div class="practice-controls-col">
          <div class="studio-card">
            <h3>Phần A — Nhiệm vụ 1 (Hình 28.6)</h3>
            <div style="display:flex; flex-direction:column; gap:6px;">
              <button type="button" class="studio-btn" id="nv1-step-1">1. Vẽ nét 12h (Radius 30, 235,0, 30×90, Shift+B)</button>
              <button type="button" class="studio-btn" id="nv1-step-2" disabled>2. Duplicate + Flip Vertical + Merge Down</button>
              <button type="button" class="studio-btn" id="nv1-step-3" disabled>3. Duplicate + Unified Transform (Shift+T) 45° + Merge</button>
              <button type="button" class="studio-btn" id="nv1-step-4" disabled>4. Duplicate + Xoay 90° + Merge → Đủ 8 nét</button>
            </div>
          </div>
          <div class="studio-card">
            <h3>Phần B — Nhiệm vụ 2 (Hình 28.7)</h3>
            <p style="font-size:12px; color:#9DB0BA; margin:0 0 8px;">Sau khi đủ 8 nét, bấm nút bên dưới để lần lượt dùng Fuzzy Select (U) + Shift+B tô từng nét theo chiều kim đồng hồ:</p>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <button type="button" class="studio-btn is-amber" id="nv2-fill-next" disabled>Tô nét tiếp theo (U + Shift+B)</button>
              <button type="button" class="studio-btn" id="nv2-del-layer1" disabled>Xoá Layer 1 gốc</button>
            </div>
          </div>
        </div>
      </div>
    `;

    const canvas = document.getElementById('prac-waiting-canvas');
    const b1 = document.getElementById('nv1-step-1');
    const b2 = document.getElementById('nv1-step-2');
    const b3 = document.getElementById('nv1-step-3');
    const b4 = document.getElementById('nv1-step-4');
    const bFill = document.getElementById('nv2-fill-next');
    const bDel = document.getElementById('nv2-del-layer1');
    const bPlay = document.getElementById('btn-wait-play');

    b1.addEventListener('click', () => { nv1Stage = 1; b1.disabled = true; b2.disabled = false; drawSpinnerOnCanvas(canvas, -1, 1); updateStatus('Đã vẽ nét 12 giờ (#dcdcdc). Tiếp theo: Duplicate + Flip Vertical!'); });
    b2.addEventListener('click', () => { nv1Stage = 2; b2.disabled = true; b3.disabled = false; drawSpinnerOnCanvas(canvas, -1, 2); updateStatus('Đã có 2 nét đối xứng 12h & 6h. Tiếp theo: Xoay 45°!'); });
    b3.addEventListener('click', () => { nv1Stage = 3; b3.disabled = true; b4.disabled = false; drawSpinnerOnCanvas(canvas, -1, 3); updateStatus('Đã có 4 nét. Tiếp theo: Xoay 90° để hoàn thành 8 nét!'); });
    b4.addEventListener('click', () => { nv1Stage = 4; b4.disabled = true; bFill.disabled = false; drawSpinnerOnCanvas(canvas, -1, 4); updateStatus('Xong Nhiệm vụ 1 (đủ 8 nét)! Sang Nhiệm vụ 2: tô đậm lần lượt 8 nét cho 8 lớp.'); });

    bFill.addEventListener('click', () => {
      const nextIdx = filledFrames.findIndex((x) => !x);
      if (nextIdx === -1) return;
      filledFrames[nextIdx] = true;
      drawSpinnerOnCanvas(canvas, nextIdx, 4);
      renderFilmstrip();
      updateStatus(`Đã tô màu nền #7f7f7f cho nét thứ ${nextIdx + 1}/8 trên lớp riêng.`);
      if (filledFrames.every(Boolean)) {
        bFill.disabled = true;
        bDel.disabled = false;
        updateStatus('Đã đủ 8 lớp ảnh động! Hãy bấm "Xoá Layer 1 gốc" trước khi phát thử.');
      }
    });

    bDel.addEventListener('click', () => {
      layer1Deleted = true;
      bDel.disabled = true;
      bPlay.disabled = false;
      window.Bai28.markPracticeDone('waiting');
      updateStatus('Đã xoá Layer 1! Bấm "▶ Playback Waiting.gif" để chiêm ngưỡng ảnh động!');
    });

    bPlay.addEventListener('click', () => {
      if (!layer1Deleted) return;
      playing = !playing;
      bPlay.textContent = playing ? '⏸ Dừng' : '▶ Playback Waiting.gif';
      if (playing) runWaitingPlay();
      else stopPlayback();
    });

    document.getElementById('btn-wait-reset').addEventListener('click', () => {
      stopPlayback();
      renderWaitingScenario(root);
    });

    drawSpinnerOnCanvas(canvas, -1, 0);
    renderFilmstrip();
  }

  // ==================== SCENARIO 4: VẬN DỤNG QUẢ BÓNG NẢY ====================
  function renderBounceScenario(root) {
    const ballFrames = [
      { name: 'Frame 1 (120ms)', y: 65, squash: 1.0 },
      { name: 'Frame 2 (100ms)', y: 120, squash: 0.96 },
      { name: 'Frame 3 (90ms)', y: 205, squash: 0.92 },
      { name: 'Frame 4 (80ms)', y: 258, squash: 1.28 }, // chạm đất dẹt nhẹ
      { name: 'Frame 5 (90ms)', y: 195, squash: 0.93 },
      { name: 'Frame 6 (100ms)', y: 125, squash: 0.97 },
      { name: 'Frame 7 (130ms)', y: 72, squash: 1.0 },
      { name: 'Frame 8 (110ms)', y: 95, squash: 1.0 }
    ];
    let selectedIdx = 0;
    let onionSkin = true;
    let ballColor = '#D97706';
    let playing = false;

    function drawBallScene() {
      const canvas = document.getElementById('prac-bounce-canvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#E6F4F3';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Mặt đất
      ctx.fillStyle = '#075955';
      ctx.fillRect(0, 280, canvas.width, 40);

      // Onion skin
      if (onionSkin && !playing) {
        ballFrames.forEach((f, i) => {
          if (i === selectedIdx) return;
          ctx.save();
          ctx.globalAlpha = 0.22;
          ctx.fillStyle = ballColor;
          ctx.beginPath();
          ctx.ellipse(90 + i * 52, f.y, 24 * f.squash, 24 / f.squash, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
      }

      const cur = ballFrames[selectedIdx];
      const bx = playing ? 260 : (90 + selectedIdx * 52);
      // Bóng đổ trên mặt đất
      const shadowW = Math.max(12, 30 - (260 - cur.y) * 0.08);
      ctx.fillStyle = 'rgba(16,32,39,0.22)';
      ctx.beginPath();
      ctx.ellipse(bx, 280, shadowW, 6, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = ballColor;
      ctx.strokeStyle = '#78350F';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(bx, cur.y, 26 * cur.squash, 26 / cur.squash, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#102027';
      ctx.font = 'bold 14px "Be Vietnam Pro", sans-serif';
      ctx.fillText(`Đang xem: ${cur.name}`, 16, 26);
    }

    function playLoop() {
      if (!playing) return;
      drawBallScene();
      const ms = Number((ballFrames[selectedIdx].name.match(/\((\d+)ms\)/) || [0, 110])[1]);
      playTimer = setTimeout(() => {
        selectedIdx = (selectedIdx + 1) % ballFrames.length;
        playLoop();
      }, ms);
    }

    root.innerHTML = `
      <div class="practice-grid">
        <div class="practice-canvas-col">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <strong>Vận dụng: Tạo ảnh động quả bóng nảy trên mặt đất</strong>
            <button type="button" class="studio-btn is-primary" id="btn-bounce-play">▶ Playback Quả bóng nảy</button>
          </div>
          <canvas id="prac-bounce-canvas" width="520" height="320" style="width:100%; max-width:520px; border-radius:8px; border:1px solid #4B5966;"></canvas>
          <div class="status-banner">Chọn từng khung bên phải để chỉnh độ cao (Y) hoặc bật Onion Skin để căn quỹ đạo rơi nảy tự nhiên.</div>
        </div>
        <div class="practice-controls-col">
          <div class="studio-card">
            <h3>Tuỳ chỉnh khung đang chọn</h3>
            <label style="display:flex; gap:8px; align-items:center; font-size:13px; margin-bottom:8px;">
              <input type="checkbox" id="chk-onion" checked /> Bật Onion Skin (xem mờ các lớp khác)
            </label>
            <label style="font-size:12px; color:#9DB0BA;">Độ cao quả bóng (Y): <strong id="bounce-y-val">65</strong></label>
            <input type="range" id="bounce-y-slider" min="45" max="262" value="65" style="width:100%; margin-bottom:8px;" />
            <label style="font-size:12px; color:#9DB0BA;">Màu quả bóng:</label>
            <input type="color" id="bounce-color" value="#D97706" style="width:100%; height:30px; border:0; background:transparent;" />
          </div>
          <div class="studio-card">
            <h3>8 Lớp khung hình (Dưới → Trên)</h3>
            <div id="bounce-frames-list" style="max-height:200px; overflow-y:auto;"></div>
          </div>
        </div>
      </div>
    `;

    function renderList() {
      const el = document.getElementById('bounce-frames-list');
      el.innerHTML = ballFrames.map((f, i) => `
        <div class="layer-row-dark ${i === selectedIdx ? 'is-selected' : ''}" data-bf="${i}">
          <span style="flex:1;">${f.name}</span>
          <span style="font-size:11px; color:#9DB0BA;">y:${f.y}</span>
        </div>
      `).join('');
      document.getElementById('bounce-y-slider').value = ballFrames[selectedIdx].y;
      document.getElementById('bounce-y-val').textContent = ballFrames[selectedIdx].y;
      drawBallScene();
    }

    document.getElementById('bounce-frames-list').addEventListener('click', (ev) => {
      const row = ev.target.closest('[data-bf]');
      if (row) {
        selectedIdx = Number(row.dataset.bf);
        renderList();
      }
    });

    document.getElementById('bounce-y-slider').addEventListener('input', (e) => {
      const y = Number(e.target.value);
      ballFrames[selectedIdx].y = y;
      ballFrames[selectedIdx].squash = y > 248 ? 1.25 : 1.0;
      renderList();
    });

    document.getElementById('chk-onion').addEventListener('change', (e) => {
      onionSkin = e.target.checked;
      drawBallScene();
    });
    document.getElementById('bounce-color').addEventListener('input', (e) => {
      ballColor = e.target.value;
      drawBallScene();
    });

    document.getElementById('btn-bounce-play').addEventListener('click', () => {
      playing = !playing;
      document.getElementById('btn-bounce-play').textContent = playing ? '⏸ Dừng' : '▶ Playback Quả bóng nảy';
      if (playing) {
        window.Bai28.markPracticeDone('bounce');
        playLoop();
      } else {
        stopPlayback();
        drawBallScene();
      }
    });

    renderList();
  }

  function loadScenario(id) {
    stopPlayback();
    activeScenario = id;
    document.querySelectorAll('#practice-scenarios-bar .scenario-btn').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.scenario === id);
    });
    const body = document.getElementById('practice-scenario-body');
    if (!body) return;
    if (id === 'layers') renderLayersScenario(body);
    else if (id === 'timing') renderTimingScenario(body);
    else if (id === 'waiting') renderWaitingScenario(body);
    else if (id === 'bounce') renderBounceScenario(body);
  }

  window.Bai28.initPractice = function () {
    const root = document.getElementById('practice-root');
    if (!root) return;
    root.innerHTML = `
      <div class="practice-shell">
        <div class="practice-topbar">
          <div class="scenario-pills" id="practice-scenarios-bar">
            ${SCENARIOS.map((s) => `<button type="button" class="scenario-btn ${s.id === activeScenario ? 'is-active' : ''}" data-scenario="${s.id}">${s.label}</button>`).join('')}
          </div>
        </div>
        <div id="practice-scenario-body"></div>
      </div>
    `;
    document.getElementById('practice-scenarios-bar').addEventListener('click', (ev) => {
      const btn = ev.target.closest('[data-scenario]');
      if (btn) loadScenario(btn.dataset.scenario);
    });
    loadScenario(activeScenario);
  };

  window.Bai28.onPracticeTabShown = function (requestedScenario) {
    if (requestedScenario && SCENARIOS.some((s) => s.id === requestedScenario)) {
      loadScenario(requestedScenario);
    }
  };
})();
