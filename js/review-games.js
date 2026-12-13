(function () {
  'use strict';

  window.Bai28 = window.Bai28 || {};

  const GAME_MODES = [
    { id: 'quiz', label: '1. Trắc nghiệm tình huống (12 câu)' },
    { id: 'scenarios', label: '2. Tình huống tự luận & tính toán (5 bài)' },
    { id: 'matching', label: '3. Nối ô ghép cặp (2 vòng)' },
    { id: 'crossword', label: '4. Ô chữ Tin học (ANHDONG)' },
    { id: 'memory', label: '5. Lật hình trí nhớ (8 cặp)' }
  ];

  const QUIZ_QUESTIONS = [
    {
      q: 'Trong GIMP, khi tạo ảnh động GIF từ danh sách nhiều lớp ảnh, các khung hình được phát theo thứ tự nào?',
      options: [
        'Từ lớp trên cùng xuống lớp dưới cùng.',
        'Lần lượt từ lớp dưới cùng lên lớp trên cùng, mỗi lớp ứng với một khung hình.',
        'Ngẫu nhiên theo kích thước tệp.',
        'Chỉ phát duy nhất lớp đang được chọn.'
      ],
      ans: 1,
      explain: 'Trong GIMP, ảnh động hiển thị lần lượt từng lớp từ dưới lên trên; mỗi lớp ảnh đóng vai trò một khung hình.'
    },
    {
      q: 'Lệnh nào giúp mở cùng lúc nhiều tệp ảnh từ thư mục thành các lớp ảnh xếp chồng trong GIMP?',
      options: [
        'File → Export As',
        'File → Open as Layers',
        'Filters → Animation → Playback',
        'Edit → Clear'
      ],
      ans: 1,
      explain: 'File → Open as Layers cho phép chọn nhiều tệp ảnh và nạp thành các lớp ảnh mới.'
    },
    {
      q: 'Trong Hình 28.1, công cụ Lock gồm 3 biểu tượng dùng để khoá những thuộc tính nào của lớp ảnh?',
      options: [
        'Điểm ảnh (cọ vẽ), Vị trí và kích thước lớp, Kênh Alpha.',
        'Tên lớp, Màu nền, Độ sáng tối.',
        'Thời gian khung hình, Chế độ lặp, Định dạng GIF.',
        'Vùng chọn tự do, Bút vẽ, Độ tương phản.'
      ],
      ans: 0,
      explain: 'Ba thuộc tính khoá ở Hình 28.1 lần lượt là: Khoá điểm ảnh, Khoá vị trí và kích thước lớp, và Khoá kênh Alpha.'
    },
    {
      q: 'Để thực hiện cùng một thao tác (như di chuyển, xoay) đồng thời trên nhiều lớp ảnh, em nháy vào biểu tượng nào ở bên trái tên lớp?',
      options: [
        'Biểu tượng con mắt.',
        'Biểu tượng sợi dây xích ở ô vuông thứ hai.',
        'Biểu tượng thùng sơn.',
        'Biểu tượng dấu cộng (+).'
      ],
      ans: 1,
      explain: 'Ô vuông thứ hai bên trái tên lớp là biểu tượng sợi dây xích dùng để gom cụm (liên kết) nhiều lớp.'
    },
    {
      q: 'Quan sát Hình 28.2 (Lớp 1: FIG_11_5.jpg bật mắt; Lớp 2: FIG_11_7.jpg #1 tắt mắt; Lớp 3: FIG_11_7.jpg bật mắt; Lớp 4: layer 1 tắt mắt). Lớp nào thực hiện được lệnh Merge Down?',
      options: [
        'Chỉ lớp 1 (FIG_11_5.jpg).',
        'Cả lớp 1 và lớp 3.',
        'Chỉ lớp 2 và lớp 4.',
        'Không lớp nào thực hiện được.'
      ],
      ans: 0,
      explain: 'Merge Down gộp lớp đang hiện xuống lớp đang hiện bên dưới. Chỉ lớp 1 đáp ứng điều kiện này (lớp 2 và 4 bị ẩn; dưới lớp 3 là lớp 4 bị ẩn).'
    },
    {
      q: 'Muốn khung hình tên "Frame 2" xuất hiện trong 1 giây rồi mới chuyển sang khung tiếp theo, em đặt tên lớp như thế nào?',
      options: [
        'Frame 2 (1s)',
        'Frame 2 (1000ms)',
        'Frame 2 [100]',
        'Frame 2 - Loop'
      ],
      ans: 1,
      explain: 'GIMP quy định thời gian khung hình theo đơn vị mili-giây đặt trong ngoặc đơn: (1000ms) tương ứng 1 giây.'
    },
    {
      q: 'Khi xuất tệp GIF (Hình 28.3), nếu bạn An quên không tích chọn ô "Loop forever" thì tệp GIF thu được sẽ hoạt động ra sao?',
      options: [
        'Báo lỗi không cho xuất tệp.',
        'Trở thành ảnh tĩnh không chuyển động.',
        'Chỉ chạy một lượt từ đầu đến cuối rồi dừng lại.',
        'Tự động chạy ngược từ trên xuống dưới.'
      ],
      ans: 2,
      explain: 'Tích Loop forever để lặp lại liên tục; nếu bỏ chọn, ảnh động chỉ chạy hết một lượt rồi dừng.'
    },
    {
      q: 'Khi xuất ảnh động GIF, GIMP hiện cảnh báo "The image you are trying to export as a GIF contains layers which extend beyond the actual borders of the image". Em cần bấm nút nào?',
      options: [
        'Cancel',
        'Crop',
        'Merge Down',
        'Remove Alpha'
      ],
      ans: 1,
      explain: 'Nút Crop giúp cắt bỏ phần kích thước lớp bị tràn ra ngoài biên khung ảnh để xuất GIF hợp lệ.'
    },
    {
      q: 'Với các lớp trong Hình 28.4 (Frame 1; Frame 2 (1000ms); Frame 3 (500ms); Frame 4; Frame 5 (10000ms); Frame 6), nếu đặt Delay mặc định là 2000 thì tổng thời gian 1 chu kì phát là bao nhiêu?',
      options: [
        '11,5 giây',
        '15,5 giây',
        '17,5 giây',
        '12 giây'
      ],
      ans: 2,
      explain: 'Frame 1, 4, 6 dùng 2000ms (3 × 2s = 6s); Frame 2 = 1s; Frame 3 = 0,5s; Frame 5 = 10s. Tổng = 6 + 1 + 0,5 + 10 = 17,5 giây.'
    },
    {
      q: 'Trong Nhiệm vụ 1 (vẽ hình tròn 8 nét), để tạo góc bo tròn cho vùng chọn hình chữ nhật, em thiết lập mục nào ở Rectangle Select Tool?',
      options: [
        'Tích chọn Rounded corners và đặt Radius = 30.',
        'Nhấn phím U chọn Fuzzy Select.',
        'Bật Feather edges = 300.',
        'Chọn Fixed Aspect Ratio.'
      ],
      ans: 0,
      explain: 'Bước 5 NV1 tích chọn Rounded corners, đặt Radius = 30, Position 235, 0 và Size 30, 90.'
    },
    {
      q: 'Trong Nhiệm vụ 2 (tạo ảnh động Waiting.gif), sau khi đã tô đậm lần lượt đủ 8 nét trên 8 lớp ảnh mới, bước 9 yêu cầu làm gì trước khi xuất GIF?',
      options: [
        'Gộp tất cả 8 lớp lại thành 1 lớp bằng Merge Down.',
        'Xoá lớp Layer 1 gốc ban đầu.',
        'Đổi màu nền sang màu đen.',
        'Khoá kênh Alpha cả 8 lớp.'
      ],
      ans: 1,
      explain: 'Layer 1 chỉ là lớp khuôn mẫu ban đầu chưa tô nét đậm nào nên cần xoá bỏ trước khi xuất Waiting.gif.'
    },
    {
      q: 'Luyện tập 2: Một tệp ảnh có 5 lớp (gồm 1 lớp nền dưới cùng và 4 lớp nội dung). Dùng hiệu ứng Blend với số khung trung gian là 5 (không lặp) thì GIMP tạo ra bao nhiêu khung hình trung gian?',
      options: [
        '10 khung hình.',
        '15 khung hình.',
        '20 khung hình.',
        '25 khung hình.'
      ],
      ans: 1,
      explain: '4 lớp nội dung tạo 3 cặp chuyển tiếp; mỗi cặp có 5 khung trung gian → 3 × 5 = 15 khung (nếu bật Looped sẽ là 20).'
    }
  ];

  const SCENARIO_PROBLEMS = [
    {
      title: 'Tình huống 1: Vì sao ảnh GIF chỉ chạy 1 lần rồi đứng im?',
      prompt: 'Bạn Minh xuất xong tệp ChaoMung.gif từ 6 lớp ảnh. Khi mở bằng trình duyệt, ảnh chuyển động đúng 1 lượt từ Frame 1 đến Frame 6 rồi dừng hẳn không chạy nữa. Em hãy chỉ ra 2 nguyên nhân/cách khắc phục trong hộp thoại Export Image as GIF.',
      placeholder: 'Ghi câu trả lời ngắn của em...',
      solution: 'Khi xuất tệp GIF (Hình 28.3), bạn Minh đã tích ô <strong>As animation</strong> nhưng <strong>chưa tích ô Loop forever</strong>. Cần xuất lại và tích chọn <strong>Loop forever</strong> để ảnh lặp lại liên tục.'
    },
    {
      title: 'Tình huống 2: Xử lí thông báo kích thước lớp vượt khung',
      prompt: 'Khi dùng File → Open as Layers nạp nhiều ảnh khác kích thước vào một tệp, lúc Export GIF GIMP hiện hộp thoại cảnh báo "layers which extend beyond the actual borders of the image". Em cần xử lí thế nào?',
      placeholder: 'Nhập tên nút hoặc thao tác cần bấm...',
      solution: 'Nháy nút <strong>Crop</strong> ngay trên hộp thoại cảnh báo để GIMP tự động cắt gọn các phần lớp ảnh vượt quá biên khung hình.'
    },
    {
      title: 'Tình huống 3: Tính thời gian từng khung hình (Hình 28.4)',
      prompt: 'Cho danh sách lớp từ dưới lên: Frame 1 | Frame 2 (1000ms) | Frame 3 (500ms) | Frame 4 | Frame 5 (10000ms) | Frame 6. Nếu đặt Delay between frames where unspecified = 2000 thì Frame 3, Frame 4 và Frame 5 hiển thị trong mấy giây?',
      placeholder: 'Ví dụ: Frame 3 = ...s, Frame 4 = ...s, Frame 5 = ...s',
      solution: '<strong>Frame 3:</strong> 0,5 giây (500ms); <strong>Frame 4:</strong> 2 giây (dùng giá trị mặc định 2000ms); <strong>Frame 5:</strong> 10 giây (10000ms).'
    },
    {
      title: 'Tình huống 4: Điều kiện dùng lệnh Merge Down (Hình 28.2)',
      prompt: 'Trong Hình 28.2 có 4 lớp từ trên xuống: (1) FIG_11_5.jpg (hiện), (2) FIG_11_7.jpg #1 (ẩn), (3) FIG_11_7.jpg (hiện), (4) layer 1 (ẩn). Vì sao lớp (3) đang bật mắt mà vẫn KHÔNG thực hiện được Merge Down?',
      placeholder: 'Giải thích lí do đối với lớp (3)...',
      solution: 'Vì lệnh <strong>Merge Down</strong> gộp lớp đang chọn xuống lớp <strong>hiển thị</strong> ngay phía dưới. Dưới lớp (3) chỉ có lớp (4) <code>layer 1</code> đang bị <strong>ẩn (tắt mắt)</strong> nên không thể gộp xuống.'
    },
    {
      title: 'Tình huống 5: Tính số khung trung gian của Blend (Luyện tập 2)',
      prompt: 'Tệp ảnh có 5 lớp (1 lớp nền dưới cùng + 4 lớp nội dung). Dùng Filters → Animation → Blend với Intermediate frames = 5. Hỏi số khung trung gian sinh ra trong cả 2 trường hợp: không tích Looped và có tích Looped?',
      placeholder: 'Nhập đáp án 2 trường hợp...',
      solution: '• <strong>Không tích Looped:</strong> 4 lớp nội dung có 3 khoảng chuyển → <code>3 × 5 = 15</code> khung trung gian.<br/>• <strong>Có tích Looped:</strong> thêm 1 khoảng chuyển quay từ lớp cuối về lớp đầu (4 khoảng chuyển) → <code>4 × 5 = 20</code> khung trung gian.'
    }
  ];

  const MATCH_ROUNDS = [
    {
      title: 'Vòng 1: Nối lệnh / phím tắt Bài 28 với chức năng tương ứng',
      pairs: [
        { id: 'r1', left: 'File → Open as Layers', right: 'Mở nhiều tệp ảnh làm các lớp xếp chồng' },
        { id: 'r2', left: 'Filters → Animation → Playback', right: 'Xem trước chuyển động ảnh động ngay trong GIMP' },
        { id: 'r3', left: 'Biểu tượng sợi dây xích', right: 'Gom cụm nhiều lớp để thao tác cùng lúc' },
        { id: 'r4', left: 'Merge Down', right: 'Gộp lớp đang chọn xuống lớp hiển thị ngay bên dưới' },
        { id: 'r5', left: 'Shift + T (Unified Transform)', right: 'Xoay nét vẽ góc 45° và 90° ở Nhiệm vụ 1' },
        { id: 'r6', left: 'Phím U (Fuzzy Select) + Shift+B', right: 'Chọn từng nét liền mạch và tô đậm ở Nhiệm vụ 2' }
      ]
    },
    {
      title: 'Vòng 2: Nối tuỳ chọn khi xuất GIF / Blend với tác dụng thực tế',
      pairs: [
        { id: 'g1', left: 'As animation', right: 'Bắt buộc tích chọn để xuất thành tệp ảnh động GIF' },
        { id: 'g2', left: 'Loop forever', right: 'Cho phép ảnh động phát lặp lại vô tận' },
        { id: 'g3', left: 'Delay where unspecified', right: 'Quy định số mili-giây cho các lớp chưa ghi (Xms)' },
        { id: 'g4', left: 'Nút Crop (khi cảnh báo)', right: 'Cắt phần lớp ảnh tràn ra ngoài kích thước khung' },
        { id: 'g5', left: 'Filters → Animation → Blend', right: 'Tạo các khung hình trung gian chuyển mờ dần (cần ≥3 lớp)' },
        { id: 'g6', left: 'Cụm (1000ms) ở tên lớp', right: 'Quy định riêng khung hình đó hiển thị đúng 1 giây' }
      ]
    }
  ];

  // Verified ANHDONG at col 5 (totalCols = 13)
  const CW_KEY_COL = 5;
  const CW_TOTAL_COLS = 13;
  const CW_ROWS = [
    { word: 'PLAYBACK', startCol: 3, clue: 'Lệnh trong Filters → Animation → … dùng để xem trước ảnh động.' },
    { word: 'BLEND', startCol: 2, clue: 'Hiệu ứng tạo các khung trung gian chuyển động mờ dần giữa các lớp.' },
    { word: 'ALPHA', startCol: 2, clue: 'Một trong 3 thuộc tính khoá lớp ở Hình 28.1 (Khoá kênh …).' },
    { word: 'DELAY', startCol: 5, clue: 'Ô nhập thời gian mặc định tính bằng mili-giây khi xuất GIF (Hình 28.3).' },
    { word: 'LOOP', startCol: 4, clue: 'Từ khoá trong "… forever" giúp ảnh động lặp lại vô tận.' },
    { word: 'ANIMATION', startCol: 4, clue: 'Ô "As …" bắt buộc phải tích chọn để tạo ảnh động GIF.' },
    { word: 'MERGE', startCol: 2, clue: 'Từ đầu tiên trong lệnh "… Down" dùng để gộp lớp xuống lớp dưới.' }
  ];

  const MEMORY_PAIRS = [
    { id: 'open', term: 'Open as Layers', desc: 'Mở nhiều ảnh thành các lớp ảnh mới' },
    { id: 'lock', term: 'Lock (Hình 28.1)', desc: 'Khoá điểm ảnh, vị trí kích thước, kênh Alpha' },
    { id: 'chain', term: 'Sợi dây xích', desc: 'Gom cụm để thao tác cùng lúc nhiều lớp' },
    { id: 'merge', term: 'Merge Down', desc: 'Gộp lớp xuống lớp hiển thị ngay bên dưới' },
    { id: 'xms', term: 'Tên lớp + (Xms)', desc: 'Thiết lập thời gian hiển thị riêng cho khung' },
    { id: 'loop', term: 'Loop forever', desc: 'Lặp lại ảnh động vô hạn sau khi phát hết' },
    { id: 'blend', term: 'Blend (≥ 3 lớp)', desc: 'Tạo khung trung gian chuyển mờ dần' },
    { id: 'crop', term: 'Nút Crop', desc: 'Cắt các lớp vượt quá biên khung ảnh GIF' }
  ];

  let activeMode = 'quiz';

  function updateModeButtons() {
    const prog = window.Bai28.getProgress();
    document.querySelectorAll('#games-subnav .game-mode-btn').forEach((btn) => {
      const id = btn.dataset.mode;
      btn.classList.toggle('is-active', id === activeMode);
      const badge = btn.querySelector('.game-badge-done');
      if (badge) badge.hidden = !prog.games[id];
    });
  }

  let quizIdx = 0, quizScore = 0, quizAnswered = false;
  function renderQuiz(stage) {
    if (quizIdx >= QUIZ_QUESTIONS.length) {
      window.Bai28.markGameDone('quiz');
      updateModeButtons();
      stage.innerHTML = `
        <div style="text-align:center; padding:20px;">
          <h2 style="margin-top:0; color:var(--teal-dark);">Hoàn thành 12 câu Trắc nghiệm Bài 28!</h2>
          <p style="font-size:20px; font-weight:800;">Điểm của em: ${quizScore} / ${QUIZ_QUESTIONS.length}</p>
          <button type="button" class="btn btn-teal" id="quiz-restart-btn">Làm lại từ đầu</button>
        </div>
      `;
      document.getElementById('quiz-restart-btn').addEventListener('click', () => {
        quizIdx = 0; quizScore = 0; quizAnswered = false; renderQuiz(stage);
      });
      return;
    }

    const q = QUIZ_QUESTIONS[quizIdx];
    const pct = Math.round((quizIdx / QUIZ_QUESTIONS.length) * 100);
    stage.innerHTML = `
      <div style="display:flex; justify-content:space-between; margin-bottom:10px;">
        <strong>Câu ${quizIdx + 1} / ${QUIZ_QUESTIONS.length}</strong>
        <span style="color:var(--teal-dark); font-weight:700;">Đúng: ${quizScore}</span>
      </div>
      <div class="progress-track" style="margin-bottom:16px;"><div class="progress-fill" style="width:${pct}%"></div></div>
      <h3 style="margin:0 0 12px; font-size:18px;">${q.q}</h3>
      <div class="quiz-options" id="quiz-options-list">
        ${q.options.map((opt, i) => `<button type="button" class="quiz-option" data-opt="${i}"><strong>${String.fromCharCode(65 + i)}.</strong><span>${opt}</span></button>`).join('')}
      </div>
      <div id="quiz-feedback" class="reveal-answer" hidden></div>
      <div style="margin-top:14px; text-align:right;">
        <button type="button" class="btn btn-teal" id="quiz-next-btn" hidden>Câu tiếp theo →</button>
      </div>
    `;

    quizAnswered = false;
    const list = document.getElementById('quiz-options-list');
    const fb = document.getElementById('quiz-feedback');
    const nextBtn = document.getElementById('quiz-next-btn');

    list.addEventListener('click', (ev) => {
      if (quizAnswered) return;
      const btn = ev.target.closest('[data-opt]');
      if (!btn) return;
      quizAnswered = true;
      const chosen = Number(btn.dataset.opt);
      const isRight = chosen === q.ans;
      if (isRight) quizScore++;
      Array.from(list.children).forEach((b, idx) => {
        b.disabled = true;
        if (idx === q.ans) b.classList.add('is-correct');
        else if (idx === chosen && !isRight) b.classList.add('is-wrong');
      });
      fb.hidden = false;
      fb.innerHTML = `<strong>${isRight ? 'Chính xác!' : 'Chưa đúng.'}</strong> ${q.explain}`;
      nextBtn.hidden = false;
    });

    nextBtn.addEventListener('click', () => { quizIdx++; renderQuiz(stage); });
  }

  function renderScenarios(stage) {
    stage.innerHTML = `
      <h3 style="margin-top:0;">5 Tình huống Tự luận &amp; Tính toán thực tế</h3>
      <p style="color:var(--ink-muted); font-size:14px;">Em hãy tự nhập câu trả lời trước khi bấm xem lời giải chuẩn để khắc sâu kiến thức.</p>
      <div style="display:flex; flex-direction:column; gap:14px;">
        ${SCENARIO_PROBLEMS.map((p, idx) => `
          <div class="exercise-card">
            <h3>${p.title}</h3>
            <p style="margin-bottom:10px;">${p.prompt}</p>
            <textarea rows="2" placeholder="${p.placeholder}" style="width:100%; padding:8px 10px; border:1px solid var(--border); border-radius:6px; font-family:inherit; margin-bottom:8px;"></textarea>
            <button type="button" class="btn btn-sm btn-teal" data-sol-btn="${idx}">Xem đáp án &amp; giải thích</button>
            <div id="scen-sol-${idx}" class="reveal-answer" hidden>${p.solution}</div>
          </div>
        `).join('')}
      </div>
    `;
    stage.addEventListener('click', (ev) => {
      const btn = ev.target.closest('[data-sol-btn]');
      if (!btn) return;
      const box = document.getElementById('scen-sol-' + btn.dataset.solBtn);
      if (box) {
        box.hidden = !box.hidden;
        window.Bai28.markGameDone('scenarios');
        updateModeButtons();
      }
    });
  }

  let matchRoundIdx = 0;
  function renderMatching(stage) {
    const round = MATCH_ROUNDS[matchRoundIdx];
    const leftItems = round.pairs.map((p) => ({ id: p.id, text: p.left }));
    const rightItems = round.pairs.map((p) => ({ id: p.id, text: p.right }));
    for (let i = rightItems.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [rightItems[i], rightItems[j]] = [rightItems[j], rightItems[i]];
    }
    let selectedLeft = null;
    const paired = new Map();

    stage.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
        <h3 style="margin:0;">${round.title}</h3>
        <div style="display:flex; gap:8px;">
          <button type="button" class="btn btn-sm ${matchRoundIdx === 0 ? 'btn-teal' : ''}" data-round="0">Vòng 1</button>
          <button type="button" class="btn btn-sm ${matchRoundIdx === 1 ? 'btn-teal' : ''}" data-round="1">Vòng 2</button>
        </div>
      </div>
      <div class="match-board" id="match-board">
        <div class="match-col">${leftItems.map((it) => `<button type="button" class="match-card" data-left="${it.id}">${it.text}</button>`).join('')}</div>
        <svg class="match-svg" id="match-svg"></svg>
        <div class="match-col">${rightItems.map((it) => `<button type="button" class="match-card" data-right="${it.id}">${it.text}</button>`).join('')}</div>
      </div>
      <div id="match-msg" class="reveal-answer" hidden style="margin-top:14px;"></div>
    `;

    stage.querySelectorAll('[data-round]').forEach((b) => {
      b.addEventListener('click', () => { matchRoundIdx = Number(b.dataset.round); renderMatching(stage); });
    });

    const board = document.getElementById('match-board');
    const svg = document.getElementById('match-svg');
    const msgEl = document.getElementById('match-msg');

    function drawLines() {
      const svgRect = svg.getBoundingClientRect();
      if (!svgRect.width) return;
      let lines = '';
      paired.forEach((rid, lid) => {
        const lBtn = board.querySelector(`[data-left="${lid}"]`);
        const rBtn = board.querySelector(`[data-right="${rid}"]`);
        if (!lBtn || !rBtn) return;
        const lr = lBtn.getBoundingClientRect();
        const rr = rBtn.getBoundingClientRect();
        const y1 = lr.top + lr.height / 2 - svgRect.top;
        const y2 = rr.top + rr.height / 2 - svgRect.top;
        lines += `<path d="M 0 ${y1} C ${svgRect.width * 0.5} ${y1}, ${svgRect.width * 0.5} ${y2}, ${svgRect.width} ${y2}" fill="none" stroke="#0B7A75" stroke-width="2.5" />`;
      });
      svg.innerHTML = lines;
    }

    board.addEventListener('click', (ev) => {
      const lBtn = ev.target.closest('[data-left]');
      if (lBtn) {
        const lid = lBtn.dataset.left;
        if (paired.has(lid)) return;
        selectedLeft = lid;
        board.querySelectorAll('[data-left]').forEach((b) => b.classList.toggle('is-selected', b.dataset.left === lid));
        return;
      }
      const rBtn = ev.target.closest('[data-right]');
      if (rBtn && selectedLeft) {
        if (selectedLeft === rBtn.dataset.right) {
          paired.set(selectedLeft, rBtn.dataset.right);
          board.querySelector(`[data-left="${selectedLeft}"]`).classList.remove('is-selected');
          board.querySelector(`[data-left="${selectedLeft}"]`).classList.add('is-paired');
          rBtn.classList.add('is-paired');
          selectedLeft = null;
          drawLines();
          msgEl.hidden = true;
          if (paired.size === round.pairs.length) {
            msgEl.hidden = false;
            msgEl.innerHTML = '<strong>Chính xác hoàn toàn!</strong> Em đã ghép đúng đủ 6 cặp.';
            window.Bai28.markGameDone('matching');
            updateModeButtons();
          }
        } else {
          msgEl.hidden = false;
          msgEl.textContent = 'Cặp này chưa khớp — hãy đọc kĩ mô tả và thử lại nhé!';
          selectedLeft = null;
          board.querySelectorAll('[data-left]').forEach((b) => b.classList.remove('is-selected'));
        }
      }
    });
  }

  function renderCrossword(stage) {
    let gridHtml = `<div class="cw-grid" style="grid-template-columns: repeat(${CW_TOTAL_COLS}, 34px);">`;
    for (let r = 0; r < CW_ROWS.length; r++) {
      const row = CW_ROWS[r];
      for (let c = 0; c < CW_TOTAL_COLS; c++) {
        const li = c - row.startCol;
        if (li < 0 || li >= row.word.length) {
          gridHtml += `<div class="cw-cell"></div>`;
        } else {
          gridHtml += `
            <div class="cw-cell ${c === CW_KEY_COL ? 'is-key-col' : ''}">
              ${li === 0 ? `<span class="cw-row-num">${r + 1}</span>` : ''}
              <input class="cw-input" maxlength="1" data-r="${r}" data-c="${c}" aria-label="Hàng ${r + 1} ô ${li + 1}" />
            </div>
          `;
        }
      }
    }
    gridHtml += `</div>`;

    stage.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
        <div>
          <h3 style="margin:0;">Ô chữ Tin học (7 hàng ngang &amp; từ khoá dọc)</h3>
          <p style="margin:4px 0 0; color:var(--ink-muted); font-size:14px;">Nhập thuật ngữ tiếng Anh không dấu. Cột vàng dọc ghép thành từ khoá 7 chữ cái.</p>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="btn btn-sm btn-teal" id="cw-check-btn">Kiểm tra</button>
          <button type="button" class="btn btn-sm" id="cw-hint-btn">Gợi ý 1 chữ</button>
          <button type="button" class="btn btn-sm btn-outline" id="cw-solve-btn">Xem đáp án</button>
        </div>
      </div>
      <div class="crossword-layout">
        <div>${gridHtml}</div>
        <div>
          <h4 style="margin:0 0 10px;">Gợi ý 7 hàng ngang:</h4>
          <ol style="margin:0; padding-left:20px; display:flex; flex-direction:column; gap:8px; font-size:14px;">
            ${CW_ROWS.map((row, idx) => `<li><strong>Hàng ${idx + 1} (${row.word.length} chữ):</strong> ${row.clue}</li>`).join('')}
          </ol>
          <div id="cw-status-msg" class="reveal-answer" hidden style="margin-top:12px;"></div>
        </div>
      </div>
    `;

    const inputs = Array.from(stage.querySelectorAll('.cw-input'));
    const statusEl = document.getElementById('cw-status-msg');

    inputs.forEach((inp, idx) => {
      inp.addEventListener('input', () => {
        inp.value = inp.value.toUpperCase().replace(/[^A-Z]/g, '');
        inp.parentElement.classList.remove('is-correct', 'is-wrong');
        if (inp.value && idx + 1 < inputs.length && inputs[idx + 1].dataset.r === inp.dataset.r) inputs[idx + 1].focus();
      });
    });

    document.getElementById('cw-check-btn').addEventListener('click', () => {
      let okRows = 0;
      CW_ROWS.forEach((row, r) => {
        const ri = inputs.filter((x) => Number(x.dataset.r) === r);
        const val = ri.map((x) => x.value || ' ').join('');
        if (val === row.word) okRows++;
        ri.forEach((x, i) => {
          x.parentElement.classList.remove('is-correct', 'is-wrong');
          if (x.value) x.parentElement.classList.add(x.value === row.word[i] ? 'is-correct' : 'is-wrong');
        });
      });
      statusEl.hidden = false;
      if (okRows === CW_ROWS.length) {
        statusEl.innerHTML = '<strong>Xuất sắc!</strong> Từ khoá hàng dọc là <strong>ANHDONG (Ảnh động)</strong>!';
        window.Bai28.markGameDone('crossword');
        updateModeButtons();
      } else {
        statusEl.textContent = `Đã đúng ${okRows}/${CW_ROWS.length} hàng.`;
      }
    });

    document.getElementById('cw-hint-btn').addEventListener('click', () => {
      const rem = inputs.filter((x) => x.value !== CW_ROWS[Number(x.dataset.r)].word[Number(x.dataset.c) - CW_ROWS[Number(x.dataset.r)].startCol]);
      if (!rem.length) return;
      const pick = rem[Math.floor(Math.random() * rem.length)];
      pick.value = CW_ROWS[Number(pick.dataset.r)].word[Number(pick.dataset.c) - CW_ROWS[Number(pick.dataset.r)].startCol];
      pick.parentElement.classList.add('is-correct');
    });

    document.getElementById('cw-solve-btn').addEventListener('click', () => {
      inputs.forEach((x) => {
        x.value = CW_ROWS[Number(x.dataset.r)].word[Number(x.dataset.c) - CW_ROWS[Number(x.dataset.r)].startCol];
        x.parentElement.classList.remove('is-wrong');
        x.parentElement.classList.add('is-correct');
      });
      statusEl.hidden = false;
      statusEl.innerHTML = 'Từ khoá hàng dọc: <strong>ANHDONG (Ảnh động)</strong>.';
    });
  }

  function renderMemory(stage) {
    const cards = [];
    MEMORY_PAIRS.forEach((p) => {
      cards.push({ pairId: p.id, kind: 'term', text: p.term });
      cards.push({ pairId: p.id, kind: 'desc', text: p.desc });
    });
    for (let i = cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    const mem = { cards, flipped: [], matched: new Set(), moves: 0, locked: false };

    stage.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
        <h3 style="margin:0;">Lật hình trí nhớ Bài 28 (8 cặp)</h3>
        <div style="display:flex; gap:10px; align-items:center;">
          <span id="mem-stats" style="font-weight:700; color:var(--teal-dark);">Lượt lật: 0 • Đã ghép: 0/8</span>
          <button type="button" class="btn btn-sm" id="mem-reset-btn">Trộn lại</button>
        </div>
      </div>
      <div class="memory-grid" id="memory-grid">
        ${cards.map((c, idx) => `
          <button type="button" class="memory-card" data-idx="${idx}">
            <div class="memory-card-inner">
              <div class="memory-face memory-front">${c.kind === 'term' ? 'Lệnh / Thuộc tính' : 'Ý nghĩa'}</div>
              <div class="memory-face memory-back"><strong>${c.text}</strong></div>
            </div>
          </button>
        `).join('')}
      </div>
      <div id="mem-win-msg" class="callout-remember" hidden></div>
    `;

    const grid = document.getElementById('memory-grid');
    const stats = document.getElementById('mem-stats');
    const winMsg = document.getElementById('mem-win-msg');
    document.getElementById('mem-reset-btn').addEventListener('click', () => renderMemory(stage));

    grid.addEventListener('click', (ev) => {
      const cardEl = ev.target.closest('.memory-card');
      if (!cardEl || mem.locked) return;
      const idx = Number(cardEl.dataset.idx);
      if (mem.flipped.includes(idx) || mem.matched.has(mem.cards[idx].pairId)) return;

      cardEl.classList.add('is-flipped');
      mem.flipped.push(idx);
      if (mem.flipped.length === 2) {
        mem.moves++;
        const [a, b] = mem.flipped;
        if (mem.cards[a].pairId === mem.cards[b].pairId) {
          mem.matched.add(mem.cards[a].pairId);
          grid.children[a].classList.add('is-matched');
          grid.children[b].classList.add('is-matched');
          mem.flipped = [];
          if (mem.matched.size === MEMORY_PAIRS.length) {
            winMsg.hidden = false;
            winMsg.textContent = `Hoàn thành ghép đủ 8 cặp trong ${mem.moves} lượt!`;
            window.Bai28.markGameDone('memory');
            updateModeButtons();
          }
        } else {
          mem.locked = true;
          setTimeout(() => {
            grid.children[a].classList.remove('is-flipped');
            grid.children[b].classList.remove('is-flipped');
            mem.flipped = [];
            mem.locked = false;
          }, 700);
        }
        stats.textContent = `Lượt lật: ${mem.moves} • Đã ghép: ${mem.matched.size}/8`;
      }
    });
  }

  function renderActiveGame() {
    const stage = document.getElementById('games-stage');
    if (!stage) return;
    updateModeButtons();
    if (activeMode === 'quiz') renderQuiz(stage);
    else if (activeMode === 'scenarios') renderScenarios(stage);
    else if (activeMode === 'matching') renderMatching(stage);
    else if (activeMode === 'crossword') renderCrossword(stage);
    else if (activeMode === 'memory') renderMemory(stage);
  }

  window.Bai28.initGames = function () {
    const root = document.getElementById('games-root');
    if (!root) return;
    root.innerHTML = `
      <div class="games-shell">
        <div class="games-subnav" id="games-subnav">
          ${GAME_MODES.map((m) => `
            <button type="button" class="game-mode-btn ${m.id === activeMode ? 'is-active' : ''}" data-mode="${m.id}">
              <span>${m.label}</span>
              <span class="game-badge-done" hidden>✓</span>
            </button>
          `).join('')}
        </div>
        <div class="game-stage" id="games-stage"></div>
      </div>
    `;
    document.getElementById('games-subnav').addEventListener('click', (ev) => {
      const btn = ev.target.closest('[data-mode]');
      if (!btn) return;
      activeMode = btn.dataset.mode;
      renderActiveGame();
    });
    renderActiveGame();
  };

  window.Bai28.onGamesTabShown = function () {
    updateModeButtons();
  };
})();
