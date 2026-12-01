// RemoteDyy landing page: language toggle (EN/VI), latest Mac download, screenshot strip, hero video sound.
(() => {
  const VI = {
    "nav.features": "Tính năng", "nav.how": "Cách dùng", "nav.support": "Hỗ trợ",
    "hero.kicker": "Miễn phí cho iPhone · kèm app cho Mac",
    "hero.title": "Nhạc trên Mac,<br><em>trong tầm tay.</em>",
    "hero.lead": "Phát, dừng, chuyển bài, chỉnh âm lượng và duyệt thư viện từ sofa, từ bếp hay ở tận đầu kia thành phố. Hỗ trợ Apple Music, Spotify, YouTube và nhiều hơn nữa.",
    "hero.mac": "Tải app cho Mac", "hero.macmeta": "Miễn phí · macOS 14 trở lên",
    "hero.t1": "Mã hoá đầu‑cuối", "hero.t2": "Không cần tài khoản", "hero.t3": "Không qua máy chủ trung gian",
    "players.title": "Hoạt động với các trình phát trên Mac", "players.yt": "YouTube trên Chrome, Safari, Arc, Brave, Edge", "players.keys": "Mọi app qua phím media",
    "features.title": "Mọi thứ bạn cần,<br><em>không phải đứng dậy.</em>",
    "f.play.t": "Phát, chuyển bài, lặp", "f.play.d": "Nút điều khiển lớn, nhạy, kèm ảnh bìa và bài đang phát, cập nhật tức thì từ Mac.",
    "f.lib.t": "Thư viện Apple Music", "f.lib.d": "Duyệt và tìm bài hát, playlist, phát cả playlist, tạo và sửa playlist ngay trên điện thoại.",
    "f.vol.t": "Âm lượng Mac", "f.vol.d": "Thanh trượt âm lượng mượt mà, hoặc dùng nút âm lượng của điện thoại khi bật đồng bộ.",
    "f.timer.t": "Hẹn giờ tắt nhạc", "f.timer.d": "Ngủ cùng âm nhạc: âm lượng nhỏ dần, nhạc dừng rồi âm lượng được trả lại. Chạy trên Mac nên vẫn hoạt động khi điện thoại khoá.",
    "f.net.t": "Wi‑Fi, Bluetooth hoặc Internet", "f.net.d": "Ở nhà dùng Wi‑Fi hay Bluetooth, ra ngoài dùng 4G chỉ với một công tắc trên Mac. Tự chọn đường tốt nhất và chuyển mà không ngắt.",
    "f.lock.t": "Màn hình khoá & Control Center", "f.lock.d": "Live Activity với nút phát/dừng và chuyển bài trên màn hình khoá, Dynamic Island, cùng các nút trong Control Center.",
    "f.macl.t": "Khoá Mac", "f.macl.d": "Quên khoá máy? Khoá Mac, hoặc khoá và tắt màn hình, ngay từ điện thoại. Nhạc vẫn phát.",
    "f.sec.t": "Riêng tư từ thiết kế", "f.sec.d": "Điện thoại nói chuyện thẳng với Mac, mã hoá đầu‑cuối (X25519 + ChaCha20‑Poly1305). Không tài khoản, không theo dõi.",
    "how.title": "Cài đặt<br><em>chưa tới một phút.</em>",
    "how.1t": "Cài app Mac miễn phí", "how.1d": "Tải <a class=\"dmg-link\" href=\"https://github.com/taipham1803/macremote-releases/releases/latest\">Mac Remote</a> (macOS 14 trở lên), mở file DMG và kéo vào Applications. Đã được Apple ký và notarize, tự cập nhật.",
    "how.2t": "Cấp các quyền cần thiết", "how.2d": "Hướng dẫn thiết lập giải thích từng quyền (Mạng cục bộ, Bluetooth, điều khiển app nhạc) và xin macOS giúp bạn.",
    "how.3t": "Ghép nối iPhone", "how.3d": "Mở <a href=\"https://apps.apple.com/app/remotedyy-remote-for-mac/id6838060154\">RemoteDyy</a>, chọn Mac rồi quét mã QR hoặc nhập mã PIN trên thanh menu. Xong.",
    "support.title": "Hỗ trợ", "support.contact": "Câu hỏi, lỗi hay góp ý?",
    "q1": "App cứ tìm mãi không thấy Mac",
    "a1": "<ul><li>Điện thoại và Mac phải cùng mạng Wi‑Fi (hoặc dùng Bluetooth).</li><li>Trên Mac: System Settings › Privacy &amp; Security › Local Network, bật Mac Remote, rồi thoát và mở lại agent.</li><li>Trên điện thoại: Cài đặt › RemoteDyy, bật Mạng cục bộ và Bluetooth.</li><li>Trên Mac chỉ nên chạy một bản Mac Remote.</li></ul>",
    "q2": "Không kết nối được qua Internet",
    "a2": "<ul><li>Bật công tắc “Internet” trong menu của agent, rồi kết nối một lần qua Wi‑Fi hoặc Bluetooth để điện thoại nhận địa chỉ.</li><li>Sau khi Mac khởi động lại, kết nối lại một lần qua Wi‑Fi hoặc Bluetooth.</li><li>Mac phải đang thức và Mac Remote đang chạy.</li></ul>",
    "q3": "Một trình phát không phản hồi",
    "a3": "<p>Trên Mac, mở menu của Mac Remote và bấm “Allow…” cạnh app đó (Music, Spotify hoặc trình duyệt), hoặc kiểm tra System Settings › Privacy &amp; Security › Automation. Với YouTube, bật “Allow JavaScript from Apple Events” (Chrome/Arc: View › Developer; Safari: menu Develop).</p>",
    "q4": "Có thật sự riêng tư?",
    "a4": "<p>Có. Điện thoại kết nối thẳng tới Mac và mọi message đều được mã hoá đầu‑cuối. Ghép nối ghim khoá của Mac, mã PIN chỉ dùng một lần, và không thể ghép nối qua Internet. Xem <a href=\"privacy/#vi\">Chính sách quyền riêng tư</a>.</p>",
    "q5": "Gỡ cài đặt",
    "a5": "<p>Mở menu của Mac Remote, phần Settings, bấm “Uninstall”. Agent sẽ xoá app, cài đặt và các quyền đã cấp.</p>",
    "end.title": "Điều khiển nhạc trên Mac, ngay hôm nay.",
    "foot.privacy": "Chính sách quyền riêng tư", "foot.releases": "Các bản Mac", "foot.contact": "Liên hệ",
  };

  // Remember the English text the page ships with, so switching back is lossless.
  const nodes = [...document.querySelectorAll("[data-i18n],[data-i18n-html]")];
  const EN = new Map(nodes.map((n) => [n, n.innerHTML]));
  const btn = document.getElementById("lang");
  let lang = null;
  try { lang = localStorage.getItem("lang"); } catch {}
  if (lang !== "en" && lang !== "vi") lang = (navigator.language || "").toLowerCase().startsWith("vi") ? "vi" : "en";

  function apply(l) {
    lang = l;
    document.documentElement.lang = l;
    for (const n of nodes) {
      const key = n.dataset.i18n || n.dataset.i18nHtml;
      n.innerHTML = l === "vi" && VI[key] ? VI[key] : EN.get(n);
    }
    btn.textContent = l === "vi" ? "EN" : "VI";
    renderStrip();
    updateDownload();
  }
  btn.addEventListener("click", () => { const l = lang === "vi" ? "en" : "vi"; try { localStorage.setItem("lang", l); } catch {} apply(l); });

  // Screenshot strip (store screenshots, per language).
  const SHOTS = ["01-remote", "02-library", "03-playlist", "04-players", "05-connect", "06-timer", "07-awake"];
  function renderStrip() {
    const strip = document.getElementById("strip");
    strip.innerHTML = SHOTS.map((s) => `<img loading="lazy" width="260" height="565" src="assets/shots/${lang}/${s}.jpg" alt="">`).join("");
  }

  // Latest Mac release: direct DMG link + version (falls back to the releases page).
  let release = null;
  function updateDownload() {
    if (!release) return;
    const dmg = release.assets.find((a) => a.name.endsWith(".dmg"));
    if (!dmg) return;
    document.querySelectorAll("#dmg, .dmg-link").forEach((a) => (a.href = dmg.browser_download_url));
    const meta = document.getElementById("dmg-meta");
    const v = release.tag_name.replace(/^v/, "");
    if (meta) meta.textContent = lang === "vi" ? `Miễn phí · v${v} · macOS 14+` : `Free · v${v} · macOS 14+`;
  }
  fetch("https://api.github.com/repos/taipham1803/macremote-releases/releases/latest")
    .then((r) => (r.ok ? r.json() : null)).then((j) => { release = j; updateDownload(); }).catch(() => {});

  // Hero video: muted autoplay; the button turns the music on.
  const video = document.getElementById("hero-video"), sound = document.getElementById("sound");
  sound.addEventListener("click", () => {
    video.muted = !video.muted;
    if (!video.muted) video.play();
    document.getElementById("sound-x").toggleAttribute("hidden", !video.muted);
    document.getElementById("sound-w").toggleAttribute("hidden", video.muted);
    sound.setAttribute("aria-label", video.muted ? "Sound on" : "Sound off");
  });

  apply(lang);
})();
