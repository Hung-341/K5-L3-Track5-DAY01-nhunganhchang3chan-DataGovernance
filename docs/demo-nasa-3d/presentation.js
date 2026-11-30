"use strict";

(() => {
  const total = 120;
  const nasa = "https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=";
  const chapters = [
    {
      start: 0, date: "Tháng 4 · 1999", title: "Tín hiệu bất thường",
      summary: "Kỹ sư dẫn đường nhận thấy tệp dữ liệu mới làm mô hình đánh giá thấp ảnh hưởng của các lần đẩy lên quỹ đạo.",
      label: "Từ tín hiệu đến chẩn đoán", value: "Khoảng 5 tháng", page: 18,
    },
    {
      start: 25, date: "23 tháng 9 · 1999", title: "Mất liên lạc",
      summary: "Tàu đi khuất sau Sao Hỏa. Đến lúc tín hiệu dự kiến quay lại, nhân viên điều khiển bay vẫn không thu được liên lạc.",
      label: "Liên lạc cuối cùng", value: "09:04:52 UTC", page: 13,
    },
    {
      start: 55, date: "29 tháng 9 · 1999", title: "Hai đơn vị, một sai lệch",
      summary: "Tệp xung lực dùng lbf·s, trong khi phần mềm dẫn đường đọc số theo N·s. Mô hình đánh giá thấp tác động khoảng 4,45 lần.",
      label: "Đơn vị tệp gửi → đơn vị đặc tả", value: "lbf·s → N·s", page: 14,
    },
    {
      start: 85, date: "10 tháng 11 · 1999", title: "Ai quyết định dừng?",
      summary: "Nhóm đề xuất đối chiếu biến thiên vận tốc Δv mặt đất với số do tàu tính. Nếu thiếu tham chiếu hoặc lệch quá ngưỡng, giữ nghiệm quỹ đạo ở trạng thái chờ duyệt và mở phiếu bất thường ISA.",
      label: "Người phê duyệt theo đề xuất của nhóm", value: "Kỹ sư hệ thống nhiệm vụ", page: 22,
    },
  ];

  const element = (id) => document.getElementById(id);
  const demo = element("demo");
  const host = element("scene");
  const fullscreen = element("fullscreen");
  const progress = element("progress");
  const clock = element("clock");
  const play = element("play");
  const playIcon = element("play-icon");
  const playLabel = element("play-label");
  const date = element("chapter-date");
  const chapterCopy = date.closest(".chapter-copy");
  const title = element("chapter-title");
  const summary = element("chapter-summary");
  const factLabel = element("fact-label");
  const factValue = element("fact-value");
  const source = element("chapter-source");
  const chapterButtons = [...document.querySelectorAll("[data-index]")];
  const controlCards = element("control-cards");
  const controlButtons = [...controlCards.querySelectorAll("[data-control]")];
  const viewportHelp = element("viewport-help");

  let model;
  try {
    model = window.startMCOScene(host);
  } catch {
    viewportHelp.textContent = "Ảnh tĩnh · Thiết bị chưa hỗ trợ WebGL";
  }

  let time = 0;
  let current = -1;
  let playing = false;
  let previousAnimationFrame;

  function chapterAt(seconds) {
    return chapters.findLastIndex((chapter) => chapter.start <= seconds);
  }

  function formatTime(seconds) {
    const whole = Math.floor(seconds);
    return Math.floor(whole / 60) + ":" + String(whole % 60).padStart(2, "0");
  }

  function setPlaying(value) {
    playing = value;
    previousAnimationFrame = undefined;
    playIcon.textContent = playing ? "Ⅱ" : "▶";
    playLabel.textContent = playing ? "Tạm dừng" : time > 0 && time < total ? "Phát tiếp" : "Phát 2 phút";
    play.setAttribute("aria-label", playLabel.textContent);
  }

  function updateRender(seconds) {
    time = Math.max(0, Math.min(seconds, total));
    const index = chapterAt(time);
    const chapter = chapters[index];
    const end = chapters[index + 1]?.start ?? total;
    const displayTime = formatTime(time);
    progress.value = time;
    if (clock.firstChild.nodeValue !== displayTime + " ") {
      clock.firstChild.nodeValue = displayTime + " ";
      progress.setAttribute("aria-valuetext", displayTime + " / 2:00");
    }
    model?.update(index, (time - chapter.start) / (end - chapter.start));

    if (index !== current) {
      current = index;
      demo.dataset.chapter = index;
      chapterCopy.hidden = index === 3;
      controlCards.hidden = index !== 3;
      date.textContent = chapter.date;
      title.textContent = chapter.title;
      summary.textContent = chapter.summary;
      factLabel.textContent = chapter.label;
      factValue.textContent = chapter.value;
      source.href = nasa + chapter.page;
      source.textContent = "NASA Phase I · tr. " + chapter.page + " ↗";
      chapterButtons.forEach((button, i) => {
        if (i === index) button.setAttribute("aria-current", "step");
        else button.removeAttribute("aria-current");
      });
    }
  }

  function togglePlay() {
    if (time === total) updateRender(0);
    setPlaying(!playing);
  }

  function goToChapter(index) {
    updateRender(chapters[index].start);
    setPlaying(false);
  }

  function reset() {
    goToChapter(0);
    model?.resetView();
  }

  function frame(now) {
    if (playing) {
      if (previousAnimationFrame !== undefined) updateRender(time + (now - previousAnimationFrame) / 1000);
      previousAnimationFrame = now;
      if (time === total) setPlaying(false);
    }
    requestAnimationFrame(frame);
  }

  play.addEventListener("click", togglePlay);
  element("restart").addEventListener("click", reset);
  progress.addEventListener("input", () => {
    updateRender(Number(progress.value));
    setPlaying(false);
  });
  chapterButtons.forEach((button, index) => button.addEventListener("click", () => goToChapter(index)));
  controlButtons.forEach((button) => button.addEventListener("click", () => {
    controlButtons.forEach((candidate) => candidate.setAttribute("aria-pressed", String(candidate === button)));
  }));
  fullscreen.hidden = !document.fullscreenEnabled;
  fullscreen.addEventListener("click", async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await demo.requestFullscreen();
    } catch {
      fullscreen.textContent = "Trình duyệt chưa cho phép toàn màn hình";
    }
  });
  document.addEventListener("fullscreenchange", () => {
    fullscreen.textContent = document.fullscreenElement ? "⛶ Thoát toàn màn hình" : "⛶ Toàn màn hình";
  });
  document.addEventListener("keydown", (event) => {
    if (event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.target.isContentEditable) return;
    if (/^[1-4]$/.test(event.key)) goToChapter(Number(event.key) - 1);
    if (event.code === "Space" && !event.target.closest("button, input, a")) {
      event.preventDefault();
      togglePlay();
    }
  });

  const openControlsFromLink = () => {
    if (location.hash === "#the-kiem-soat") goToChapter(3);
  };

  updateRender(0);
  openControlsFromLink();
  window.addEventListener("hashchange", openControlsFromLink);
  requestAnimationFrame(frame);
})();
