(function () {
  'use strict';

  window.Bai28 = window.Bai28 || {};

  function buildTheoryHtml() {
    return `
      <section id="sec-goals" class="theory-section hero-banner" data-sec="sec-goals">
        <span class="section-kicker">Tin học 11 • Kết nối tri thức với cuộc sống • Trang 133–136</span>
        <h2>Bài 28: Tạo ảnh động</h2>
        <p>Từ mô hình nhiều lớp ảnh (Layer) trong GIMP, em có thể ghép các khung hình tĩnh nối tiếp nhau, đặt thời gian xuất hiện từng khung và xuất thành tệp ảnh động GIF sinh động.</p>
        <div class="goals-box">
          <h3 style="margin:0 0 6px; font-size:14px; color:#FEF3C7;">Mục tiêu bài học</h3>
          <ul style="margin:0; padding-left:20px;">
            <li>Thực hiện được đầy đủ các thao tác tạo và tinh chỉnh ảnh động từ mô hình lớp ảnh trong GIMP.</li>
          </ul>
        </div>
        <div style="margin-top:14px; background:rgba(255,255,255,0.14); border-radius:10px; padding:12px 15px;">
          <strong>Câu hỏi mở đầu:</strong> Em đã từng bắt gặp những hình ảnh chuyển động nhưng không phải đoạn phim video ở đâu? (Gợi ý: biểu tượng chờ tải trên web/điện thoại, sticker động, ảnh GIF minh hoạ...)
        </div>
      </section>

      <!-- MỤC 1 -->
      <section id="sec-layer-ops" class="theory-section" data-sec="sec-layer-ops">
        <div class="section-title-bar">
          <span class="section-num">1</span>
          <h2>Các thao tác xử lí trên lớp ảnh</h2>
          <span class="page-ref">Trang 133</span>
        </div>

        <p>GIMP hỗ trợ xuất tệp ảnh động <span class="code-chip">.gif</span> trực tiếp từ danh sách các lớp ảnh. Khi phát, từng lớp lần lượt hiện ra <strong>theo thứ tự từ dưới lên trên</strong> — mỗi lớp ảnh tương ứng với một khung hình.</p>

        <div class="tools-table-wrap">
          <table class="tools-table">
            <thead>
              <tr>
                <th>Thao tác</th>
                <th>Cách thực hiện trong GIMP</th>
                <th>Công dụng chính</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Mở nhiều tệp làm lớp ảnh</strong></td>
                <td><span class="code-chip">File → Open as Layers</span> (hoặc kéo thả các ảnh từ thư mục vào vùng làm việc)</td>
                <td>Nạp nhiều bức ảnh thành từng lớp xếp chồng sẵn sàng cho ảnh động.</td>
              </tr>
              <tr>
                <td><strong>Khoá lớp (Hình 28.1)</strong></td>
                <td>Chọn lớp → nháy biểu tượng thuộc tính trong mục <strong>Lock</strong></td>
                <td>Bảo vệ lớp đã sửa xong: khoá <em>Điểm ảnh</em> (cọ vẽ), <em>Vị trí và kích thước</em>, hoặc <em>Kênh Alpha</em>.</td>
              </tr>
              <tr>
                <td><strong>Gom cụm (Link)</strong></td>
                <td>Nháy vào ô vuông thứ hai (biểu tượng <strong>sợi dây xích</strong>) bên trái các lớp cần nhóm</td>
                <td>Thực hiện cùng lúc một thao tác (như di chuyển, xoay) trên nhiều lớp được liên kết.</td>
              </tr>
              <tr>
                <td><strong>Gộp lớp (Merge Down)</strong></td>
                <td>Nháy chuột phải vào tên lớp → chọn <span class="code-chip">Merge Down</span></td>
                <td>Hợp nhất lớp đang chọn xuống lớp hiển thị nằm ngay phía dưới để giảm số lượng lớp thừa.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="quick-check-box">
          <strong>Câu hỏi Hình 28.2 (Trang 133):</strong> Với 4 lớp xếp từ trên xuống: (1) <code>FIG_11_5.jpg</code> (đang hiện), (2) <code>FIG_11_7.jpg #1</code> (đang ẩn), (3) <code>FIG_11_7.jpg</code> (đang hiện), (4) <code>layer 1</code> (đang ẩn). Lớp nào thực hiện được lệnh <strong>Merge Down</strong>? Vì sao các lớp còn lại không làm được?
          <div style="margin-top:8px; display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn btn-sm btn-teal" data-toggle-target="ans-282">Xem giải thích</button>
            <button type="button" class="btn btn-sm btn-outline" data-jump-tab="practice" data-scenario="layers">Thử trực tiếp ở Tình huống 1</button>
          </div>
          <div id="ans-282" class="reveal-answer" hidden>
            Chỉ duy nhất lớp <strong>(1) FIG_11_5.jpg</strong> thực hiện được <code>Merge Down</code> (gộp xuống lớp hiển thị ngay dưới nó là lớp (3) <code>FIG_11_7.jpg</code>). Các lớp (2) và (4) đang bị <strong>ẩn (tắt mắt)</strong> nên không gộp được; còn lớp (3) tuy đang hiện nhưng bên dưới nó là lớp (4) đang bị ẩn nên cũng không thể gộp xuống.
          </div>
        </div>
      </section>

      <!-- MỤC 2 -->
      <section id="sec-gif-setup" class="theory-section" data-sec="sec-gif-setup">
        <div class="section-title-bar">
          <span class="section-num">2</span>
          <h2>Thiết lập ảnh động từ lớp ảnh</h2>
          <span class="page-ref">Trang 134–135</span>
        </div>

        <div class="activity-box">
          <div style="margin-bottom:6px;"><span class="activity-badge">Hoạt động 1</span> <strong>Ảnh và video (Biểu tượng chờ cài đặt)</strong></div>
          <p style="margin:0;">Các biểu tượng vòng tròn quay, đồng hồ cát hay thanh tiến trình tăng dần thực chất là tập hợp nhiều ảnh tĩnh nối tiếp nhau (chẳng hạn ảnh vòng tròn có nhiều khung với vị trí nét đậm dịch chuyển dần, hay thanh tải có chiều dài phần màu tăng dần).</p>
        </div>

        <ul>
          <li><strong>Xem trước chuyển động:</strong> chọn <span class="code-chip">Filters → Animation → Playback</span> rồi bấm nút Play (tam giác) để xem ảnh chạy từ lớp dưới lên lớp trên.</li>
          <li><strong>Đặt thời gian từng khung hình:</strong> thêm cụm <span class="code-chip">(Xms)</span> vào cuối tên lớp với <code>X</code> là số mili-giây (1000ms = 1 giây). Ví dụ: <code>Frame 2 (1000ms)</code>.</li>
          <li><strong>Xuất tệp ảnh động (Hình 28.3):</strong> chọn <span class="code-chip">File → Export As</span>, đặt tên đuôi <span class="code-chip">.gif</span> (Select File Type: <em>By Extension</em>) → Export. Trong hộp thoại hiện ra, cần chú ý 3 thiết lập:
            <ol style="margin-top:6px;">
              <li>Tích <strong>As animation</strong> để tạo ảnh động (nếu không tích sẽ chỉ xuất ảnh tĩnh).</li>
              <li>Tích <strong>Loop forever</strong> nếu muốn lặp vô tận (bỏ tích → chạy 1 lượt rồi dừng).</li>
              <li>Nhập số mili-giây vào ô <strong>Delay between frames where unspecified</strong> cho các khung chưa ghi thời gian riêng.</li>
            </ol>
          </li>
          <li><strong>Xử lí lớp vượt khung:</strong> Nếu GIMP báo <em>"extend beyond the actual borders of the image"</em>, hãy bấm nút <strong>Crop</strong> để cắt gọn các lớp vừa khung hình.</li>
          <li><strong>Hiệu ứng chuyển mờ dần (<span class="code-chip">Filters → Animation → Blend</span>):</strong> Cần tối thiểu <strong>3 lớp</strong> (lớp dưới cùng làm nền). GIMP tạo thêm số khung trung gian theo giá trị <strong>Intermediate frames</strong> để hình ảnh hoà trộn mượt giữa hai khung liền kề.</li>
        </ul>

        <div class="quick-check-box">
          <strong>Câu hỏi Hình 28.4 (Trang 135):</strong> Với 6 lớp xếp từ dưới lên: <code>Frame 1</code>, <code>Frame 2 (1000ms)</code>, <code>Frame 3 (500ms)</code>, <code>Frame 4</code>, <code>Frame 5 (10000ms)</code>, <code>Frame 6</code>. Nếu đặt <em>Delay between frames where unspecified</em> = <strong>2000</strong> thì mỗi khung hình hiện trong bao lâu?
          <div style="margin-top:8px; display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn btn-sm btn-teal" data-toggle-target="ans-284">Xem bảng thời gian</button>
            <button type="button" class="btn btn-sm btn-outline" data-jump-tab="practice" data-scenario="timing">Chạy thử Playback ở Tình huống 2</button>
          </div>
          <div id="ans-284" class="reveal-answer" hidden>
            <strong>Frame 1:</strong> 2000ms • <strong>Frame 2:</strong> 1000ms • <strong>Frame 3:</strong> 500ms • <strong>Frame 4:</strong> 2000ms • <strong>Frame 5:</strong> 10000ms • <strong>Frame 6:</strong> 2000ms (Tổng 1 chu kì: 17,5 giây).
          </div>
        </div>
      </section>

      <!-- MỤC 3 -->
      <section id="sec-practice-guide" class="theory-section" data-sec="sec-practice-guide">
        <div class="section-title-bar">
          <span class="section-num">3</span>
          <h2>Hướng dẫn Thực hành (NV1 &amp; NV2)</h2>
          <span class="page-ref">Trang 135–136</span>
        </div>

        <div class="exercise-card">
          <h3>Nhiệm vụ 1: Tạo hình tròn gồm 8 nét đều nhau (Hình 28.5 &amp; 28.6)</h3>
          <ol>
            <li><strong>Bước 1–2:</strong> <span class="code-chip">File → New</span> kích thước <strong>500 × 500</strong>, tô màu nổi trắng (<span class="kbd">Shift+B</span>).</li>
            <li><strong>Bước 3–4:</strong> Tạo lớp mới tên <code>Layer 1</code>; đặt màu nổi xám nhạt (<span class="code-chip">dcdcdc</span>) và màu nền xám đậm (<span class="code-chip">7f7f7f</span>).</li>
            <li><strong>Bước 5–6:</strong> Chọn <span class="code-chip">Rectangle Select Tool</span>, tích <strong>Rounded corners</strong> đặt <strong>Radius = 30</strong>, <strong>Position: 235, 0</strong>, <strong>Size: 30, 90</strong> → nhấn <span class="kbd">Shift+B</span> tô nét 12 giờ.</li>
            <li><strong>Bước 7–9:</strong> <span class="code-chip">Duplicate layer</span> → dùng công cụ <span class="code-chip">Flip</span> (hướng <strong>Vertical</strong>) lật xuống tạo nét 6 giờ → <span class="code-chip">Merge Down</span>.</li>
            <li><strong>Bước 10–13:</strong> <span class="code-chip">Duplicate layer</span> → nhấn <span class="kbd">Shift+T</span> (<span class="code-chip">Unified Transform Tool</span>) quay góc <strong>45°</strong> → <em>Transform</em> → <span class="code-chip">Merge Down</span> (được 4 nét). Lặp lại thao tác tương tự với góc quay <strong>90°</strong> để thu đủ 8 nét.</li>
          </ol>
        </div>

        <div class="exercise-card">
          <h3>Nhiệm vụ 2: Tạo ảnh động biểu tượng chờ Waiting.gif (Hình 28.7)</h3>
          <ol>
            <li>Nhân bản <code>Layer 1</code>, dùng <span class="code-chip">Fuzzy Select Tool</span> (phím <span class="kbd">U</span>) chọn nét ở vị trí 12 giờ, nhấn <span class="kbd">Shift+B</span> và chọn <strong>BG color fill</strong> để tô đậm bằng màu nền xám đậm.</li>
            <li>Lặp lại 7 lần: <span class="code-chip">Duplicate layer</span> từ <code>Layer 1</code> → kéo lên trên cùng → dùng <span class="kbd">U</span> chọn nét tiếp theo theo chiều kim đồng hồ (1 giờ, 3 giờ, 4–5 giờ, 6 giờ, 7–8 giờ, 9 giờ, 10–11 giờ) → tô màu nền.</li>
            <li>Xoá lớp <code>Layer 1</code> gốc rồi vào <span class="code-chip">File → Export As</span> lưu thành <code>Waiting.gif</code> (nhớ tích <em>As animation</em> &amp; <em>Loop forever</em>), kiểm tra lại bằng <span class="code-chip">Filters → Animation → Playback</span>.</li>
          </ol>
          <button type="button" class="btn btn-sm btn-teal" data-jump-tab="practice" data-scenario="waiting">Mở mô phỏng NV1 &amp; NV2 ở Tab 3</button>
        </div>
      </section>

      <!-- LUYỆN TẬP & VẬN DỤNG -->
      <section id="sec-exercises" class="theory-section" data-sec="sec-exercises">
        <div class="section-title-bar">
          <span class="section-num">4</span>
          <h2>Luyện tập &amp; Vận dụng</h2>
          <span class="page-ref">Trang 136</span>
        </div>

        <div class="exercise-card">
          <h3>Luyện tập 1: Thay đổi thời gian xuất hiện của khung hình</h3>
          <p>Để thay đổi thời gian xuất hiện của khung hình trong tệp ảnh động, em thực hiện thế nào?</p>
          <button type="button" class="btn btn-sm btn-outline" data-toggle-target="ans-28-lt1">Xem đáp án</button>
          <div id="ans-28-lt1" class="reveal-answer" hidden>
            Có 2 cách: (1) Đổi tên lớp bằng cách sửa hoặc thêm cụm <code>(Xms)</code> ở cuối tên lớp (ví dụ <code>(500ms)</code>); hoặc (2) Khi chọn <code>File → Export As</code> ra GIF, chỉnh lại ô <strong>Delay between frames where unspecified</strong> (có thể tích <em>Use delay entered above for all frames</em> nếu muốn áp dụng đồng loạt).
          </div>
        </div>

        <div class="exercise-card">
          <h3>Luyện tập 2: Tính số khung trung gian của hiệu ứng Blend</h3>
          <p>Một tệp ảnh mở trong GIMP có <strong>5 lớp ảnh</strong>. Nếu dùng hiệu ứng <strong>Blend</strong> với số khung hình trung gian là <strong>5</strong> thì số lượng khung hình do GIMP tạo ra để làm trung gian là bao nhiêu?</p>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn btn-sm btn-outline" data-toggle-target="ans-28-lt2">Xem đáp án chi tiết</button>
            <button type="button" class="btn btn-sm btn-teal" data-jump-tab="practice" data-scenario="timing">Kiểm chứng bằng Máy tính Blend</button>
          </div>
          <div id="ans-28-lt2" class="reveal-answer" hidden>
            Trong 5 lớp có <strong>1 lớp dưới cùng làm nền</strong> và <strong>4 lớp nội dung</strong>, tạo thành <strong>3 cặp chuyển tiếp</strong> (1→2, 2→3, 3→4). Với 5 khung hình trung gian cho mỗi cặp, GIMP tạo ra <code>3 × 5 = 15</code> khung hình trung gian. <em>(Lưu ý: nếu tích thêm tuỳ chọn <strong>Looped</strong> để chuyển mượt từ lớp cuối quay về lớp đầu thì có 4 cặp chuyển → <code>4 × 5 = 20</code> khung hình trung gian.)</em>
          </div>
        </div>

        <div class="exercise-card">
          <h3>Vận dụng: Vẽ và tạo ảnh động quả bóng đang nảy trên mặt đất</h3>
          <p>Hãy thiết kế chuỗi lớp ảnh mô tả quả bóng rơi chạm đất, hơi dẹt lại rồi bật nảy lên và xuất thành ảnh động.</p>
          <button type="button" class="btn btn-sm btn-teal" data-jump-tab="practice" data-scenario="bounce">Thực hành Quả bóng nảy ngay</button>
        </div>
      </section>
    `;
  }

  function setupScrollTracking() {
    const tocLinks = Array.from(document.querySelectorAll('#theory-toc-list a'));
    const sections = Array.from(document.querySelectorAll('.theory-section[data-sec]'));
    if (!sections.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.dataset.sec;
          window.Bai28.markTheorySection(id);
          tocLinks.forEach((a) => {
            a.classList.toggle('is-current', a.getAttribute('href') === '#' + id);
          });
        }
      });
    }, { rootMargin: '-20% 0px -55% 0px' });

    sections.forEach((sec) => observer.observe(sec));
  }

  window.Bai28.initTheory = function () {
    const article = document.getElementById('theory-article');
    if (!article) return;
    article.innerHTML = buildTheoryHtml();

    article.addEventListener('click', (ev) => {
      const btn = ev.target.closest('[data-toggle-target]');
      if (!btn) return;
      const target = document.getElementById(btn.dataset.toggleTarget);
      if (target) target.hidden = !target.hidden;
    });

    setupScrollTracking();
    window.Bai28.markTheorySection('sec-goals');
  };
})();
