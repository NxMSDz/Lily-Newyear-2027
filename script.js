/* =====================================================================
 *  ตั้งค่าข้อความและการแจ้งเตือน
 * ===================================================================== */
const CONFIG = {
  fromName: "พี่ภีม",
  toName: "น้องออม",
  badge: "NEW YEAR 2027 • A LITTLE LETTER FOR YOU",

  // เวลาเที่ยงคืนวันปีใหม่ตามเวลาไทย (UTC+7)
  newYearDate: "2027-01-01T00:00:00+07:00",

  // ข้อความในจดหมาย แก้ไขได้ตามต้องการ
  letterTitle: "ถึงน้องออม 🤍",
  letterText: `ก่อนอื่นพี่อยากขอบคุณที่หนูเข้ามาเป็นรอยยิ้มและเป็นความรู้สึกดี ๆ ในช่วงเวลาที่ผ่านมาทั้งในวันที่พี่มีความสุขก็ทำให้พี่ยิ้มได้มากกว่าเดิมและวันที่ไม่มีความสุขหนูก็ยังเป็นห่วง วันไหนที่หนูยุ่ง ๆ เหนื่อย ๆ ถ้ามีเวลาหนูก็ยังจะทักมาหาและตอบพี่เสมอ\n\nพี่อาจจะไม่ใช่คนที่พูดเก่งสักเท่าไหร่ และอาจไม่สามารถดูแลหนูใกล้ๆได้ แต่ทุกความรู้สึกที่พี่มีให้เป็นเรื่องจริงนะครับ พี่อยากคอยรับฟัง เป็นกำลังใจ ช่วยเหลือ และอยู่ข้าง ๆ หนูทั้งวันที่มีหนูความสุข รวมถึงวันที่หนูเหนื่อยหรือไม่สบายใจก็ตาม\n\nพอใกล้จะเริ่มต้นปีใหม่ พี่ก็ยิ่งรู้สึกว่าอยากเริ่มต้นปีนี้โดยมีหนูอยู่ในเรื่องราวของพี่ อยากสร้างความทรงจำดี ๆ เป็นพื้นที่ปลอดภัยให้ ค่อย ๆ เรียนรู้กัน และค่อย ๆ ปรับกันไปในสิ่งที่แต่ละคนทำผิดพลาด\n\nถึงตอนแรกเราสองคนอาจจะเหมือนเจอกันถูกเวลาและไม่ถูกเวลาบ้าง แต่ตอนนี้เราก็ผ่านกันมาได้แล้ว หนูเป็นคนพิเศษสำหรับพี่มากจริง ๆ นะคะ และพี่มีคำถามหนึ่งข้อที่อยากถามหนูด้วยตัวเอง...`,
  letterSignature: "ด้วยความรู้สึก จากพี่ภีม 🤍",

  headline: "เป็นแฟนกับพี่ไหมครับ น้องออม?",
  subtext:
    "ปีใหม่นี้ พี่อยากเริ่มต้นเรื่องราวดี ๆ ไปพร้อมกับน้องออม อยากให้กำลังใจและอยู่ข้าง ๆ แบบนี้ไปนาน ๆ เลยน้าา",
  yesText: "ตกลงเป็นแฟนกัน 🤍",
  initialNoText: "ขอคิดดูก่อน",

  noMessages: [
    "แน่ใจหรอคะ 🥺",
    "กดผิดปุ่มหรือเปล่า",
    "ลองคิดอีกทีน้าา",
    "อีกนิดเดียวนะคะน้องออม",
    "ปุ่มนี้กดยากนิดนึงนะ",
    "ให้โอกาสพี่หน่อยนะ 🤍",
    "ไม่ยอมแพ้ง่าย ๆ หรอก",
    "กดปุ่มตกลงดีกว่า",
    "จริงจังอยู่น้าคนดี",
    "ปุ่มนี้เขินเลยหนีอีกแล้วว",
    "ตามจับเหนื่อยยัง กดตกลงเร็ว",
    "ใจอ่อนให้พี่หน่อยนะคะ 🥺",
    "ขอยืนยันคำเดิม ว่าพี่รอได้",
    "หนูจะใจร้ายกับพี่ลงหรอคะ",
    "กดพลาดอีกรอบแล้วมั้งเนี่ย",
    "แกล้งกันเก่งจัง 🤍"
  ],

  rejectSubtexts: [
    "ไม่ต้องรีบก็ได้นะคะ แต่พี่แอบหวังคำตอบดี ๆ อยู่น้าา",
    "ปุ่มนี้ไม่ใช่คำตอบที่พี่รอน้าา ดอกลิลลี่ออฟเดอะวัลเลย์แอบเชียร์พี่อยู่ด้วย",
    "คิดอีกนิดนะคะ ปีใหม่ 2027 นี้ พี่อยากมีน้องออมเป็นคนพิเศษจริง ๆ น้าา",
    "ใกล้จะใจอ่อนแล้วใช่ไหม ขยับนิ้วไปกดฝั่งนู้นอีกนิดเดียวน้าา",
    "ปุ่มนี้มันขี้อาย เลยชอบหนีไปเรื่อย ๆ ลองกดข้าง ๆ ดูสิคะ",
    "ถ้าน้องออมตกลง พี่จะคอยอยู่ข้าง ๆ และเป็นกำลังใจให้เสมอเลยนะคะ",
    "เรื่องของน้องออม พี่ชัดเจนและตั้งใจมากจริง ๆ นะครับ",
    "ปุ่มตกลงกดง่ายกว่าเยอะเลยน้าา แถมได้พี่ไปเป็นของหนูคนเดียวด้วย",
    "พี่ไม่ได้พูดเล่นเลยนะคะ อยากอยู่ข้าง ๆ และค่อย ๆ โตไปด้วยกันกับหนูจริง ๆ",
    "กดหนีเก่งแบบนี้ ปุ่มตกลงยังรออยู่นะ 🤍",
    "เหนื่อยเมื่อไหร่ก็พักได้นะคะ แต่แวะมากดตกลงให้พี่ก่อนน้าา",
    "เปลี่ยนใจตอนนี้ยังทันน้า พี่จะดูแลหนูให้ดีที่สุดเลยย",
    "ต่อให้ต้องรอนานแค่ไหน พี่ก็ยืนยันว่าจะอยู่ตรงนี้รอน้องออมนะคะ",
    "พี่ตั้งใจกับวันนี้มากเลยนะ ยอมให้ต่อไปนี้พี่ดูแลหนูได้ไหมคะ 🥺",
    "นิ้วหนูลื่นมาโดนปุ่มนี้อีกแล้วหรือเปล่าน้า ปุ่มตกลงอยู่อีกฝั่งนะคะ",
    "หนูกดหนีอีกกี่ครั้ง พี่ก็ยังรอคำว่าตกลงจากหนูเสมอนะคะ 🤍"
  ],

  successTitle: "เย้! เด็กตกลงแล้ว 🤍",
  successMessage:
    "สวัสดีปีใหม่ 2027 นะคะน้องออม ตั้งแต่วันนี้เป็นต้นไป พี่จะตั้งใจดูแลและใส่ใจหนูให้ดีที่สุดเหมือนดอกลิลลี่ออฟเดอะวัลเลย์ที่หนูชอบเลย",

  // เลือกได้: "discord" | "formspree" | "both" | "none"
  // หากไม่ต้องการส่งแจ้งเตือน ให้ใช้ "none"
  notifyMode: "formspree",
  formspreeEndpoint: "",
  discordWebhookUrl: ""
};

/* =====================================================================
 *  อ้างอิงองค์ประกอบบนหน้าเว็บ
 * ===================================================================== */
const el = {
  badge: document.getElementById("badgeText"),
  artFrame: document.getElementById("artFrame"),
  countdownView: document.getElementById("countdownView"),
  letterView: document.getElementById("letterView"),
  questionView: document.getElementById("questionView"),
  successView: document.getElementById("successView"),
  countDays: document.getElementById("countDays"),
  countHours: document.getElementById("countHours"),
  countMinutes: document.getElementById("countMinutes"),
  countSeconds: document.getElementById("countSeconds"),
  countdownMessage: document.getElementById("countdownMessage"),
  openLetterBtn: document.getElementById("openLetterBtn"),
  letterTitle: document.getElementById("letterTitle"),
  letterContent: document.getElementById("letterContent"),
  letterSignature: document.getElementById("letterSignature"),
  letterContinueBtn: document.getElementById("letterContinueBtn"),
  headline: document.getElementById("headline"),
  subtext: document.getElementById("subtext"),
  yesBtn: document.getElementById("yesBtn"),
  noBtn: document.getElementById("noBtn"),
  successTitle: document.getElementById("successTitle"),
  successText: document.getElementById("successText"),
  keepsakePair: document.getElementById("keepsakePair"),
  keepsakeDate: document.getElementById("keepsakeDate"),
  sendStatus: document.getElementById("sendStatus"),
  petalsLayer: document.getElementById("petals-layer")
};

let rejectCount = 0;
let yesScale = 1;
let isFloating = false;
let accepted = false;
let countdownTimer = null;
let countdownUnlockTimer = null;

function initText() {
  el.badge.textContent = CONFIG.badge;
  el.letterTitle.textContent = CONFIG.letterTitle;
  el.letterContent.textContent = CONFIG.letterText;
  el.letterSignature.textContent = CONFIG.letterSignature;
  el.headline.textContent = CONFIG.headline;
  el.subtext.textContent = CONFIG.subtext;
  el.yesBtn.textContent = CONFIG.yesText;
  el.noBtn.textContent = CONFIG.initialNoText;
  el.successTitle.textContent = CONFIG.successTitle;
  el.successText.textContent = CONFIG.successMessage;
  el.keepsakePair.textContent = `${CONFIG.fromName}  🤍  ${CONFIG.toName}`;
  el.keepsakeDate.textContent = formatThaiNow();
  el.sendStatus.hidden = true;
}

function formatThaiNow() {
  try {
    return new Intl.DateTimeFormat("th-TH", {
      dateStyle: "long",
      timeStyle: "short",
      timeZone: "Asia/Bangkok"
    }).format(new Date());
  } catch {
    return new Date().toLocaleString("th-TH");
  }
}

function showView(viewToShow) {
  [el.countdownView, el.letterView, el.questionView, el.successView].forEach((view) => {
    view.hidden = view !== viewToShow;
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* =====================================================================
 *  นับถอยหลังเข้าสู่ปีใหม่ 2027 ตามเวลาไทย
 * ===================================================================== */
function updateCountdown() {
  // CONFIG.newYearDate มี offset +07:00 กำกับไว้ จึงไม่ขึ้นกับ timezone ของอุปกรณ์
  const targetTime = Date.parse(CONFIG.newYearDate);
  const now = Date.now();
  const remaining = Math.max(0, targetTime - now);
  const isNewYear = now >= targetTime;

  // ล็อกปุ่มไว้จนกว่าจะถึงเวลา 00:00:00 วันที่ 1 มกราคม 2027 ในประเทศไทย
  el.openLetterBtn.disabled = !isNewYear;

  // ปัดขึ้นเพื่อไม่ให้ตัวเลขแสดง 00:00:00:00 ก่อนถึงเวลาเที่ยงคืนจริง
  const totalSeconds = Math.ceil(remaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  el.countDays.textContent = String(days).padStart(2, "0");
  el.countHours.textContent = String(hours).padStart(2, "0");
  el.countMinutes.textContent = String(minutes).padStart(2, "0");
  el.countSeconds.textContent = String(seconds).padStart(2, "0");

  if (isNewYear) {
    el.countdownMessage.textContent = "สวัสดีปีใหม่ 2027 นะครับ 🤍";
    if (countdownTimer) {
      clearInterval(countdownTimer);
      countdownTimer = null;
    }
    if (countdownUnlockTimer) {
      clearTimeout(countdownUnlockTimer);
      countdownUnlockTimer = null;
    }
  }
}

function startCountdown() {
  const targetTime = Date.parse(CONFIG.newYearDate);

  // ตรวจทันทีเมื่อเปิดเว็บ และปลดล็อกซ้ำตรงเวลาที่กำหนด
  updateCountdown();

  if (Date.now() < targetTime) {
    if (!countdownTimer) countdownTimer = setInterval(updateCountdown, 1000);
    if (!countdownUnlockTimer) {
      countdownUnlockTimer = setTimeout(updateCountdown, Math.max(0, targetTime - Date.now()));
    }
  }
}

/* =====================================================================
 *  เอฟเฟกต์ดอกลิลลี่ออฟเดอะวัลเลย์ลอยตกเป็นพื้นหลัง
 * ===================================================================== */
function spawnAmbientPetals(count = 11) {
  for (let i = 0; i < count; i++) {
    const p = document.createElement("span");
    const isSprig = i % 3 === 0;
    p.className = isSprig ? "petal sprig" : "petal";
    const size = isSprig ? 28 + Math.random() * 10 : 16 + Math.random() * 9;
    const rot = (Math.random() > 0.5 ? 1 : -1) * (18 + Math.random() * 28);
    p.style.left = `${Math.random() * 100}%`;
    p.style.setProperty("--size", `${size}px`);
    p.style.setProperty("--dur", `${12 + Math.random() * 8}s`);
    p.style.setProperty("--delay", `${-Math.random() * 14}s`);
    p.style.setProperty("--drift", `${(Math.random() - 0.5) * 120}px`);
    p.style.setProperty("--rot", `${rot}deg`);
    p.style.setProperty("--max-op", `${isSprig ? 0.58 : 0.68}`);
    el.petalsLayer.appendChild(p);
  }
}

function burstCelebrationPetals(count = 34) {
  for (let i = 0; i < count; i++) {
    const p = document.createElement("span");
    const isSprig = i % 3 === 0;
    p.className = isSprig ? "petal sprig" : "petal";
    const size = isSprig ? 34 + Math.random() * 14 : 22 + Math.random() * 12;
    const rot = (Math.random() > 0.5 ? 1 : -1) * (22 + Math.random() * 34);
    p.style.left = `${Math.random() * 100}%`;
    p.style.setProperty("--size", `${size}px`);
    p.style.setProperty("--dur", `${4.2 + Math.random() * 3.8}s`);
    p.style.setProperty("--delay", `${Math.random() * 1.4}s`);
    p.style.setProperty("--drift", `${(Math.random() - 0.5) * 200}px`);
    p.style.setProperty("--rot", `${rot}deg`);
    p.style.setProperty("--max-op", "0.95");
    p.style.animationIterationCount = "1";
    el.petalsLayer.appendChild(p);
    setTimeout(() => p.remove(), 10000);
  }
}

/* =====================================================================
 *  ปุ่ม "ขอคิดดูก่อน" สุ่มหนีไปทั่วหน้าจอ
 * ===================================================================== */
function pickSafePosition(btnW, btnH, prevX, prevY) {
  const pad = 16;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const maxX = Math.max(pad, vw - btnW - pad);
  const maxY = Math.max(pad, vh - btnH - pad);
  const yesRect = el.yesBtn.getBoundingClientRect();
  const buffer = 22;

  for (let i = 0; i < 60; i++) {
    const x = pad + Math.random() * (maxX - pad);
    const y = pad + Math.random() * (maxY - pad);
    const overlapsYes =
      x < yesRect.right + buffer &&
      x + btnW > yesRect.left - buffer &&
      y < yesRect.bottom + buffer &&
      y + btnH > yesRect.top - buffer;
    const tooClose =
      prevX !== null && Math.hypot(x - prevX, y - prevY) < Math.min(vw, vh) * 0.2;

    if (!overlapsYes && !tooClose) return { x, y };
  }

  const corners = [
    { x: pad, y: pad },
    { x: maxX, y: pad },
    { x: pad, y: maxY },
    { x: maxX, y: maxY }
  ];
  corners.sort((a, b) => {
    const da = Math.hypot(a.x - yesRect.left, a.y - yesRect.top);
    const db = Math.hypot(b.x - yesRect.left, b.y - yesRect.top);
    return db - da;
  });
  return corners[0];
}

function handleRejectClick() {
  if (accepted) return;

  const startRect = el.noBtn.getBoundingClientRect();
  rejectCount += 1;

  if (!isFloating) {
    isFloating = true;
    document.body.appendChild(el.noBtn);
    el.noBtn.classList.add("is-floating");
    el.noBtn.style.left = `${startRect.left}px`;
    el.noBtn.style.top = `${startRect.top}px`;
    void el.noBtn.offsetWidth;
  }

  const msgIdx = (rejectCount - 1) % CONFIG.noMessages.length;
  el.noBtn.textContent = CONFIG.noMessages[msgIdx];
  const subIdx = (rejectCount - 1) % CONFIG.rejectSubtexts.length;
  el.subtext.textContent = CONFIG.rejectSubtexts[subIdx];

  // ขยายปุ่มตกลงทั้งแนวกว้างและสูงอย่างพอดี ไม่ให้ล้นจอ
  yesScale = Math.min(1.3, 1 + rejectCount * 0.055);
  el.yesBtn.style.transform = `scale(${yesScale})`;

  el.artFrame.classList.remove("is-shy");
  void el.artFrame.offsetWidth;
  el.artFrame.classList.add("is-shy");

  const nextRect = el.noBtn.getBoundingClientRect();
  const { x, y } = pickSafePosition(nextRect.width, nextRect.height, startRect.left, startRect.top);
  requestAnimationFrame(() => {
    el.noBtn.style.left = `${Math.round(x)}px`;
    el.noBtn.style.top = `${Math.round(y)}px`;
  });
}

window.addEventListener("resize", () => {
  if (!isFloating || accepted) return;
  const rect = el.noBtn.getBoundingClientRect();
  const pad = 16;
  const clampedX = Math.min(Math.max(pad, rect.left), Math.max(pad, window.innerWidth - rect.width - pad));
  const clampedY = Math.min(Math.max(pad, rect.top), Math.max(pad, window.innerHeight - rect.height - pad));
  el.noBtn.style.left = `${Math.round(clampedX)}px`;
  el.noBtn.style.top = `${Math.round(clampedY)}px`;
});

/* =====================================================================
 *  แจ้งเตือนเมื่อกดตกลง (ไม่มีช่องให้พิมพ์ตอบกลับแล้ว)
 * ===================================================================== */
function hasNotificationConfig() {
  const mode = CONFIG.notifyMode;
  const hasFormspree = Boolean(CONFIG.formspreeEndpoint.trim());
  const hasDiscord = Boolean(CONFIG.discordWebhookUrl.trim());
  return ((mode === "formspree" || mode === "both") && hasFormspree) ||
    ((mode === "discord" || mode === "both") && hasDiscord);
}

async function sendAcceptedNotification() {
  const mode = CONFIG.notifyMode;
  if (mode === "none") return { configured: false, ok: false };

  const timestamp = formatThaiNow();
  const tasks = [];

  if ((mode === "formspree" || mode === "both") && CONFIG.formspreeEndpoint.trim()) {
    tasks.push(
      fetch(CONFIG.formspreeEndpoint.trim(), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          _subject: `${CONFIG.toName} กดตกลงเป็นแฟนแล้ว!`,
          event: "accepted",
          from: CONFIG.fromName,
          to: CONFIG.toName,
          answer: "ตกลงเป็นแฟนกัน",
          reject_clicks_before_yes: rejectCount,
          timestamp
        })
      }).then((response) => response.ok)
    );
  }

  if ((mode === "discord" || mode === "both") && CONFIG.discordWebhookUrl.trim()) {
    tasks.push(
      fetch(CONFIG.discordWebhookUrl.trim(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: `🤍 **${CONFIG.toName}** กดตกลงเป็นแฟนกับ **${CONFIG.fromName}** แล้ว!`,
          embeds: [{
            title: "คำตอบจากหน้าขอเป็นแฟน 2027",
            color: 0xd97a76,
            fields: [
              { name: "คำตอบ", value: "ตกลงเป็นแฟนกัน 🤍", inline: true },
              { name: "กดปุ่มหนีไปกี่ครั้ง", value: `${rejectCount} ครั้ง`, inline: true },
              { name: "เวลาที่กด", value: timestamp, inline: false }
            ]
          }]
        })
      }).then((response) => response.ok)
    );
  }

  if (tasks.length === 0) return { configured: false, ok: false };
  const results = await Promise.allSettled(tasks);
  const ok = results.some((result) => result.status === "fulfilled" && result.value === true);
  return { configured: true, ok };
}

async function handleAcceptClick() {
  if (accepted) return;
  accepted = true;

  el.noBtn.style.display = "none";
  showView(el.successView);
  el.artFrame.classList.remove("is-shy");
  el.artFrame.classList.add("is-bloom");
  el.keepsakeDate.textContent = formatThaiNow();
  burstCelebrationPetals(34);

  if (!hasNotificationConfig()) {
    el.sendStatus.hidden = true;
    return;
  }

  el.sendStatus.hidden = false;
  el.sendStatus.textContent = `กำลังส่งคำตอบให้${CONFIG.fromName}...`;
  const result = await sendAcceptedNotification();
  el.sendStatus.textContent = result.ok
    ? `ส่งคำตอบไปให้${CONFIG.fromName}เรียบร้อยแล้วนะ 🤍`
    : "บันทึกช่วงเวลานี้ไว้แล้ว แต่ส่งการแจ้งเตือนไม่สำเร็จนะครับ 🤍";
}

/* =====================================================================
 *  เปลี่ยนหน้าตามลำดับ: นับถอยหลัง → จดหมาย → ขอเป็นแฟน
 * ===================================================================== */
el.openLetterBtn.addEventListener("click", () => {
  // ตรวจซ้ำตอนคลิก เพื่อไม่ให้เปิดจดหมายก่อนเวลาแม้มีการเรียก event เอง
  if (Date.now() < Date.parse(CONFIG.newYearDate)) {
    el.openLetterBtn.disabled = true;
    return;
  }

  showView(el.letterView);
});
el.letterContinueBtn.addEventListener("click", () => showView(el.questionView));
el.yesBtn.addEventListener("click", handleAcceptClick);
el.noBtn.addEventListener("click", handleRejectClick);

initText();
startCountdown();
spawnAmbientPetals(11);
