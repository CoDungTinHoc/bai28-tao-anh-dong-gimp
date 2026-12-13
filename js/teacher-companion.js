(function () {
  'use strict';

  window.Bai28 = window.Bai28 || {};

  const CHAPTER_COACH = {
    ch1: {
      mood: 'explaining',
      comment: 'Ở chương mở đầu, em hãy quan sát biểu tượng vòng tròn xoay và thanh tiến trình: tất cả đều được ghép từ nhiều khung hình tĩnh thay đổi liên tiếp.',
      question: 'Mục tiêu chính của Bài 28 là gì?',
      options: [
        'Thực hiện được các thao tác tạo ảnh động từ mô hình lớp ảnh',
        'Chỉnh màu và tẩy vết xước trên ảnh chân dung',
        'Cài đặt hệ điều hành mới cho máy tính'
      ],
      ans: 0,
      praise: 'Chính xác! Trong GIMP, mỗi lớp ảnh tương ứng với một khung hình của ảnh động GIF.'
    },
    ch2: {
      mood: 'explaining',
      comment: 'Nhớ quy tắc Merge Down trong GIMP: chỉ lớp đang hiển thị mà ngay dưới nó có một lớp cũng đang hiển thị thì mới gộp xuống được!',
      question: 'Trong Hình 28.2 (Lớp 1 và 3 bật mắt, lớp 2 và 4 tắt mắt), lớp nào dùng được Merge Down?',
      options: [
        'Lớp 1 (FIG_11_5.jpg)',
        'Lớp 2 (FIG_11_7.jpg #1)',
        'Lớp 3 (FIG_11_7.jpg)'
      ],
      ans: 0,
      praise: 'Chuẩn xác! Chỉ lớp 1 đang hiện và ngay bên dưới (lớp 3) là lớp hiện khác có thể tiếp nhận gộp lớp.',
      jumpScenario: 'layers',
      jumpLabel: 'Thử ngay ở Tình huống 1'
    },
    ch3: {
      mood: 'thinking',
      comment: 'Khi xuất GIF, nhớ tích chọn As animation để thành ảnh động, Loop forever để lặp vô hạn, và nhấn Crop nếu lớp ảnh vượt quá khung hình.',
      question: 'Trong Hình 28.4, nếu đặt Delay mặc định là 2000 thì Frame 1 (chưa ghi thời gian) hiện trong bao lâu?',
      options: [
        '500 mili-giây (0,5 giây)',
        '1000 mili-giây (1 giây)',
        '2000 mili-giây (2 giây)'
      ],
      ans: 2,
      praise: 'Đúng rồi! Các khung hình chưa ghi (Xms) sẽ dùng chung giá trị Delay = 2000 ms (2 giây).',
      jumpScenario: 'timing',
      jumpLabel: 'Thử nghiệm Timing & Blend'
    },
    ch4: {
      mood: 'explaining',
      comment: 'Ở Nhiệm vụ 1, chỉ cần vẽ 1 nét bo góc Radius 30 rồi kết hợp Duplicate, Flip Vertical, Merge Down và xoay 45°, 90° là có đủ 8 nét.',
      question: 'Phím tắt mở công cụ Unified Transform để xoay lớp 45° và 90° trong NV1 là gì?',
      options: [
        'Shift + B',
        'Shift + T',
        'Phím U'
      ],
      ans: 1,
      praise: 'Tuyệt vời! Shift + T là Unified Transform, còn Shift + B để tô màu và U là Fuzzy Select.',
      jumpScenario: 'waiting',
      jumpLabel: 'Thực hành NV1 & NV2'
    },
    ch5: {
      mood: 'celebrating',
      comment: 'Ở Nhiệm vụ 2, em hãy tô lần lượt từng nét theo chiều kim đồng hồ trên 8 lớp từ dưới lên, và đừng quên xoá lớp Layer 1 gốc trước khi xuất Waiting.gif nhé.',
      question: 'Để tạo 8 khung hình trong NV2, thao tác tô đậm từng nét bằng màu nền xám đậm là gì?',
      options: [
        'Chọn Fuzzy Select (U) → Shift + B → BG color fill',
        'Dùng công cụ Gradient kéo dọc',
        'Khoá kênh Alpha trên tất cả các lớp'
      ],
      ans: 0,
      praise: 'Chính xác! Sau khi tô xong cả 8 lớp theo chiều kim đồng hồ, ta xoá Layer 1 và xuất thành Waiting.gif.',
      jumpScenario: 'waiting',
      jumpLabel: 'Dựng thử Waiting.gif'
    },
    ch6: {
      mood: 'celebrating',
      comment: 'Nhớ công thức Luyện tập 2: 5 lớp gồm 1 lớp nền và 4 lớp nội dung tạo ra 3 cặp chuyển tiếp, nhân 5 khung trung gian được 15 khung hoặc 20 khung khi lặp!',
      question: 'Theo Luyện tập 2, với 5 lớp và Intermediate frames = 5 (không lặp), GIMP tạo ra bao nhiêu khung trung gian?',
      options: [
        '10 khung hình trung gian',
        '15 khung hình trung gian',
        '25 khung hình trung gian'
      ],
      ans: 1,
      praise: 'Xuất sắc! 4 lớp nội dung tạo 3 khoảng chuyển × 5 khung = 15 khung trung gian (20 nếu bật Looped).',
      jumpScenario: 'bounce',
      jumpLabel: 'Thử Vận dụng Quả bóng nảy'
    }
  };

  const QUICK_FAQS = [
    {
      label: 'Thứ tự phát GIF?',
      answer: 'GIMP phát ảnh động GIF theo thứ tự từ lớp dưới cùng lên lớp trên cùng, mỗi lớp tương ứng với một khung hình.'
    },
    {
      label: 'Merge Down Hình 28.2?',
      answer: 'Trong Hình 28.2, chỉ có lớp trên cùng FIG_11_5.jpg là dùng được Merge Down vì lớp này đang hiện và ngay bên dưới nó có lớp FIG_11_7.jpg cũng đang hiện.'
    },
    {
      label: 'Đặt thời gian (Xms)?',
      answer: 'Để đặt thời gian cho khung hình, em thêm cụm (Xms) vào cuối tên lớp (ví dụ (1000ms) cho 1 giây) hoặc nhập giá trị Delay khi xuất tệp GIF.'
    },
    {
      label: 'Lỗi ảnh GIF vượt khung?',
      answer: 'Khi gặp cảnh báo kích thước lớp vượt khung hình ảnh động, em chỉ cần nhấn nút Crop để GIMP tự cắt các lớp cho vừa khung.'
    },
    {
      label: 'Công thức Blend LT2?',
      answer: 'Trong Luyện tập 2, 5 lớp gồm 1 lớp nền và 4 lớp nội dung sẽ có 3 cặp chuyển, mỗi cặp 5 khung trung gian nên tạo ra 15 khung; nếu bật chế độ lặp thì thêm 1 cặp quay về đầu thành 20 khung.'
    },
    {
      label: 'Phím tắt NV1 & NV2?',
      answer: 'Ba phím tắt vàng trong Bài 28: Shift + B để tô màu, Shift + T để mở Unified Transform xoay lớp, và phím U để chọn Fuzzy Select.'
    }
  ];

  function renderTeacherSvg(mood, isSpeaking) {
    const m = mood || 'idle';
    const speakCls = isSpeaking ? ' is-speaking' : '';
    const moodCls = ' mood-' + m;

    let mouthMarkup = '';
    if (isSpeaking) {
      mouthMarkup = `
        <ellipse class="teacher-mouth-talk" cx="60" cy="69" rx="5.5" ry="3.8" fill="#B91C1C"/>
        <path class="teacher-mouth-smile" d="M53 68 Q60 73 67 68" fill="none" stroke="#991B1B" stroke-width="2" stroke-linecap="round"/>
      `;
    } else if (m === 'celebrating') {
      mouthMarkup = `<path d="M52 67 Q60 76 68 67 Z" fill="#DC2626" stroke="#991B1B" stroke-width="1.5"/>`;
    } else if (m === 'thinking') {
      mouthMarkup = `<path d="M55 69 Q60 67.5 65 69" fill="none" stroke="#991B1B" stroke-width="2.2" stroke-linecap="round"/>`;
    } else {
      mouthMarkup = `<path d="M53 68 Q60 73.5 67 68" fill="none" stroke="#991B1B" stroke-width="2.2" stroke-linecap="round"/>`;
    }

    let moodBadge = '';
    if (m === 'celebrating') {
      moodBadge = `<path d="M98 24 L100 30 L106 32 L100 34 L98 40 L96 34 L90 32 L96 30 Z" fill="#F59E0B"/><circle cx="20" cy="30" r="3.5" fill="#FBBF24"/>`;
    } else if (m === 'thinking') {
      moodBadge = `<circle cx="98" cy="36" r="3" fill="#0B7A75" opacity="0.7"/><circle cx="105" cy="27" r="4.5" fill="#0B7A75" opacity="0.85"/>`;
    } else if (m === 'explaining') {
      moodBadge = `<rect x="93" y="72" width="16" height="5" rx="2.5" transform="rotate(-28 93 72)" fill="#FDE0CE" stroke="#D97706" stroke-width="1"/><circle cx="107" cy="64" r="3" fill="#F59E0B"/>`;
    }

    return `
      <svg class="teacher-svg${moodCls}${speakCls}" viewBox="0 0 120 120" width="100%" height="100%" aria-hidden="true">
        <defs>
          <linearGradient id="co-bg-28" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#E6F4F3"/>
            <stop offset="100%" stop-color="#CCFBF1"/>
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="56" fill="url(#co-bg-28)" stroke="#0B7A75" stroke-width="2.5"/>
        <path d="M30 56 C28 30 42 18 60 18 C78 18 92 30 90 56 L92 86 C86 92 34 92 28 86 Z" fill="#291D19"/>
        <path d="M24 108 C27 86 42 82 60 82 C78 82 93 86 96 108 Z" fill="#0B7A75"/>
        <path d="M52 82 L60 96 L68 82 Z" fill="#FFFFFF"/>
        <circle cx="75" cy="96" r="3" fill="#F59E0B"/>
        <rect x="52" y="74" width="16" height="12" rx="6" fill="#F5C9AE"/>
        <ellipse cx="60" cy="54" rx="23" ry="25" fill="#FDE0CE"/>
        <ellipse cx="45" cy="60" rx="4.5" ry="2.5" fill="#FCA5A5" opacity="0.65"/>
        <ellipse cx="75" cy="60" rx="4.5" ry="2.5" fill="#FCA5A5" opacity="0.65"/>
        <path d="M36 48 C38 30 52 24 66 26 C78 27 84 36 84 48 C78 39 68 35 58 37 C48 39 42 43 36 48 Z" fill="#291D19"/>
        <path d="M44 46 Q50 43.5 55 46" fill="none" stroke="#291D19" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M65 46 Q70 43.5 76 46" fill="none" stroke="#291D19" stroke-width="1.8" stroke-linecap="round"/>
        <g class="teacher-eyes">
          <ellipse cx="50" cy="53" rx="3.2" ry="3.6" fill="#1E293B"/>
          <ellipse cx="70" cy="53" rx="3.2" ry="3.6" fill="#1E293B"/>
          <circle cx="51" cy="51.8" r="1.1" fill="#FFFFFF"/>
          <circle cx="71" cy="51.8" r="1.1" fill="#FFFFFF"/>
        </g>
        <rect x="42" y="48" width="16" height="11" rx="3.5" fill="none" stroke="#075955" stroke-width="1.7"/>
        <rect x="62" y="48" width="16" height="11" rx="3.5" fill="none" stroke="#075955" stroke-width="1.7"/>
        <line x1="58" y1="53" x2="62" y2="53" stroke="#075955" stroke-width="1.7"/>
        ${mouthMarkup}
        ${moodBadge}
      </svg>
    `;
  }

  let dockState = {
    collapsed: false,
    mood: 'explaining',
    speaking: false,
    clipKey: 'welcome',
    message: 'Chào em! Cô là Dung, sẽ đồng hành cùng em học Bài 28: Tạo ảnh động môn Tin học 11. Hãy xem video hoặc hỏi cô bất kì lúc nào nhé!'
  };

  let currentAudio = null;
  let currentAudioCb = null;

  function stopTeacherSpeech() {
    if (currentAudio) {
      try {
        currentAudio.pause();
        currentAudio.currentTime = 0;
      } catch (e) {}
      currentAudio = null;
    }
    if (currentAudioCb) {
      try { currentAudioCb(false); } catch (e) {}
      currentAudioCb = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  function speakVietnamese(text, onStateChange, clipKey) {
    stopTeacherSpeech();
    if (!clipKey) {
      if (onStateChange) onStateChange(false);
      return;
    }
    const audio = new Audio('assets/voice/' + clipKey + '.mp3');
    currentAudio = audio;
    currentAudioCb = onStateChange || null;
    const finish = () => {
      if (currentAudio === audio) {
        currentAudio = null;
        currentAudioCb = null;
      }
      if (onStateChange) onStateChange(false);
    };
    audio.addEventListener('play', () => { if (onStateChange) onStateChange(true); });
    audio.addEventListener('ended', finish);
    audio.addEventListener('pause', () => { if (!audio.ended && currentAudio === audio) finish(); });
    audio.addEventListener('error', finish);
    audio.play().catch(finish);
  }

  function renderDock() {
    const dock = document.getElementById('teacher-dock');
    if (!dock) return;
    const avatarBox = dock.querySelector('#teacher-dock-avatar');
    const msgEl = dock.querySelector('#teacher-dock-msg');
    const bodyEl = dock.querySelector('#teacher-dock-body');
    const toggleBtn = dock.querySelector('#teacher-dock-toggle');

    if (avatarBox) avatarBox.innerHTML = renderTeacherSvg(dockState.mood, dockState.speaking);
    if (msgEl) msgEl.textContent = dockState.message;
    if (bodyEl) bodyEl.hidden = dockState.collapsed;
    if (toggleBtn) {
      toggleBtn.textContent = dockState.collapsed ? 'Mở Cô Dung' : 'Thu gọn';
      toggleBtn.setAttribute('aria-expanded', String(!dockState.collapsed));
    }
    dock.classList.toggle('is-collapsed', dockState.collapsed);
  }

  function mountDock() {
    if (document.getElementById('teacher-dock')) return;
    const dock = document.createElement('aside');
    dock.id = 'teacher-dock';
    dock.className = 'teacher-dock';
    dock.hidden = true;
    dock.setAttribute('aria-label', 'Cô Dung đồng hành học tập');
    dock.innerHTML = `
      <div class="teacher-dock-header">
        <div class="teacher-dock-id">
          <div id="teacher-dock-avatar" class="teacher-dock-avatar"></div>
          <div>
            <div class="teacher-dock-name">Cô Dung</div>
            <div class="teacher-dock-role">GV Tin học 11 • Đồng hành</div>
          </div>
        </div>
        <button type="button" class="btn btn-sm" id="teacher-dock-toggle" aria-expanded="true">Thu gọn</button>
      </div>
      <div class="teacher-dock-body" id="teacher-dock-body">
        <div class="teacher-bubble" id="teacher-dock-msg"></div>
        <div class="teacher-dock-actions">
          <button type="button" class="btn btn-sm btn-teal" id="teacher-dock-speak">🔊 Nghe cô nói</button>
        </div>
        <div class="teacher-faq-label">Hỏi cô nhanh:</div>
        <div class="teacher-faq-chips" id="teacher-faq-chips">
          ${QUICK_FAQS.map((f, idx) => `<button type="button" class="faq-chip" data-faq="${idx}">${f.label}</button>`).join('')}
        </div>
      </div>
    `;
    document.body.appendChild(dock);

    dock.querySelector('#teacher-dock-toggle').addEventListener('click', () => {
      dockState.collapsed = !dockState.collapsed;
      renderDock();
    });

    dock.querySelector('#teacher-dock-speak').addEventListener('click', () => {
      speakVietnamese(dockState.message, (isTalking) => {
        dockState.speaking = isTalking;
        renderDock();
      }, dockState.clipKey);
    });

    dock.querySelector('#teacher-faq-chips').addEventListener('click', (ev) => {
      const chip = ev.target.closest('[data-faq]');
      if (!chip) return;
      const idx = Number(chip.dataset.faq);
      const faq = QUICK_FAQS[idx];
      if (!faq) return;
      dockState.mood = 'explaining';
      dockState.clipKey = 'faq_' + idx;
      dockState.message = faq.answer;
      renderDock();
    });

    renderDock();
  }

  function handleTeacherNotify(event, payload) {
    const p = payload || {};
    const dock = document.getElementById('teacher-dock');
    if (event === 'tab_change') {
      if (dock) dock.hidden = p.tab === 'video';
      if (p.tab === 'theory') {
        dockState.mood = 'explaining';
        dockState.clipKey = 'tip_theory';
        dockState.message = 'Ở mục Lý thuyết, em hãy thử bấm vào các câu hỏi tương tác ở Hình 28.2 và nhập thử Delay cho Hình 28.4 nhé!';
      } else if (p.tab === 'practice') {
        dockState.mood = 'thinking';
        dockState.clipKey = 'tip_practice';
        dockState.message = 'Chào mừng em tới 4 tình huống thực hành! Em có thể thử Merge Down, chạy Playback và tự dựng Waiting.gif ngay tại đây.';
      } else if (p.tab === 'games') {
        dockState.mood = 'celebrating';
        dockState.clipKey = 'tip_games';
        dockState.message = 'Cùng ôn tập kiến thức Bài 28 qua 5 thử thách: Trắc nghiệm, Tự luận tình huống, Nối ô, Ô chữ ANHDONG và Lật hình trí nhớ!';
      }
      renderDock();
    }
  }

  window.Bai28.CHAPTER_COACH = CHAPTER_COACH;
  window.Bai28.renderTeacherSvg = renderTeacherSvg;
  window.Bai28.speakVietnamese = speakVietnamese;
  window.Bai28.stopTeacherSpeech = stopTeacherSpeech;
  window.Bai28.teacherNotify = handleTeacherNotify;
  window.Bai28.initTeacher = mountDock;
})();
