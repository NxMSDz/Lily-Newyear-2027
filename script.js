/* =====================================================================
 *  ส่วนตั้งค่าหลัก — แก้ไขข้อความและช่องทางรับแจ้งเตือนได้จากตรงนี้ที่เดียว
 * ===================================================================== */
const CONFIG = {
  fromName: "พี่ภีม",
  toName: "น้องออม",
  badge: "NEW YEAR 2027 • LILY OF THE VALLEY",
  headline: "เป็นแฟนกับพี่นะครับ น้องออม?",
  subtext:
    "ปีใหม่นี้ พี่อยากเริ่มต้นเรื่องราวดี ๆ ไปพร้อมกับน้องออม อยากดูแลและอยู่ข้าง ๆ แบบนี้ไปนาน ๆ เลยน้าา",
  yesText: "ตกลงเป็นแฟนกัน 🤍",
  initialNoText: "ขอคิดดูก่อน",

  // ข้อความบนปุ่มปฏิเสธจะสลับวนไปเรื่อย ๆ ทุกครั้งที่กดหนี (เพิ่มเป็น 16 ข้อความ)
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

  // ข้อความรองใต้หัวข้อ 16 ข้อความ (จับคู่ตรงกับ noMessages ทีละลำดับ)
  rejectSubtexts: [
    "ไม่ต้องรีบก็ได้นะคะ แต่พี่แอบหวังคำตอบดี ๆ อยู่น้าา",
    "ปุ่มนี้ไม่ใช่คำตอบที่พี่รอน้าา ดอกลิลลี่ออฟเดอะวัลเลย์แอบเชียร์พี่อยู่ด้วย",
    "คิดอีกนิดนะคะ ปีใหม่ 2027 นี้ พี่อยากมีน้องออมเป็นคนพิเศษจริง ๆ น้าา",
    "ใกล้จะใจอ่อนแล้วใช่ไหม ขยับนิ้วไปกดฝั่งนู้นอีกนิดเดียวน้าา",
    "ปุ่มนี้มันขี้อาย เลยชอบหนีไปเรื่อย ๆ ลองกดข้าง ๆ ดูสิคะ",
    "ถ้าน้องออมตกลง พี่จะตามใจและคอยอยู่หหหหหหหหหหหหหหหหหหหหหหห ๆ เสมอเลยนะคะ",
    "เรื่องของน้องออม พี่ชัดเจนและตั้งใจมากจริง ๆ นะครับ",
    "ปุ่มตกลงกดง่ายกว่าเยอะเลยน้าา แถมได้พี่ไปเป็นของหนูคนเดียวด้วย",
    "พี่ไม่ได้พูดเล่นเลยนะคะ อยากอยู่ข้าง ๆ และค่อยๆโตไปด้วยกันกับหนูจริง ๆ",
    "กดหนีเก่งแบบนี้ ระวังพี่แอบหวงไม่ให้หนีไปไหนนะ 🤍",
    "เหนื่อยเมื่อไหร่ก็พักได้นะคะ แต่แวะมากดตกลงให้พี่ก่อนน้าา",
    "เปลี่ยนใจตอนนี้ยังทันน้า พี่จะดูแลหนูให้ดีที่สุดเลยย",
    "ต่อให้ต้องรอนานแค่ไหน พี่ก็ยืนยันว่าจะอยู่ตรงนี้รอน้องออมนะคะ",
    "พี่ตั้งใจกับวันนี้มากเลยนะ ยอมให้ต่อไปนี้พี่ดูแลหนูได้ไหมคะ 🥺",
    "นิ้วหนูลื่นมาโดนปุ่มนี้อีกแล้วหรือเปล่าน้า ปุ่มตกลงอยู่อีกฝั่งนะคะ",
    "หนูกดหนีอีกกี่ครั้ง พี่ก็ยังรอคำว่าตกลงจากหนูเสมอนะคะ 🤍"
  ],

  // ข้อความหน้าฉลองเมื่อกดตกลง
  successTitle: "เย้! เด็กตกลงแล้ว 🤍",
  successMessage:
    "สวัสดีปีใหม่ 2027 นะคะน้องออม ตั้งแต่วันนี้เป็นต้นไป พี่จะตั้งใจดูแลและใส่ใจหนูให้ดีที่สุดเหมือนดอกลิลลี่ออฟเดอะวัลเลย์ที่หนูชอบเลย",
  copyChatTemplate: "ตกลงเป็นแฟนกับพี่แล้ว พี่ไม่ให้หนีไปไหนแล้วนะคะ 🤍 (Happy Newyear NaKa)",

  // ช่องทางแจ้งเตือนคำตอบกลับมาหาคุณ:
  // เลือกได้: "discord" | "formspree" | "both" | "none"
  notifyMode: "formspree",

  // วาง URL ของ Formspree เช่น "https://formspree.io/f/xxxxxxxx"
  formspreeEndpoint: "",

  // วาง URL ของ Discord Webhook (อย่าใส่ทิ้งไว้บน GitHub Public Repo)
  discordWebhookUrl: ""
};

/* =====================================================================
 *  ส่วนทำงานของหน้าเว็บ
 * ===================================================================== */
const el = {
  badge: document.getElementById("badgeText"),
  artFrame: document.getElementById("artFrame"),
  questionView: document.getElementById("questionView"),
  successView: document.getElementById("successView"),
  headline: document.getElementById("headline"),
  subtext: document.getElementById("subtext"),
  yesBtn: document.getElementById("yesBtn"),
  noBtn: document.getElementById("noBtn"),
  successTitle: document.getElementById("successTitle"),
  successText: document.getElementById("successText"),
  keepsakePair: document.getElementById("keepsakePair"),
  keepsakeDate: document.getElementById("keepsakeDate"),
  sendStatus: document.getElementById("sendStatus"),
  noteForm: document.getElementById("noteForm"),
  replyNote: document.getElementById("replyNote"),
  sendNoteBtn: document.getElementById("sendNoteBtn"),
  copyMsgBtn: document.getElementById("copyMsgBtn"),
  petalsLayer: document.getElementById("petals-layer"),
  toast: document.getElementById("toast")
};

let rejectCount = 0;
let yesScale = 1;
let isFloating = false;
let accepted = false;
let toastTimer = null;

function initText() {
  el.badge.textContent = CONFIG.badge;
  el.headline.textContent = CONFIG.headline;
  el.subtext.textContent = CONFIG.subtext;
  el.yesBtn.textContent = CONFIG.yesText;
  el.noBtn.textContent = CONFIG.initialNoText;
  el.successTitle.textContent = CONFIG.successTitle;
  el.successText.textContent = CONFIG.successMessage;
  el.keepsakePair.textContent = `${CONFIG.fromName}  🤍  ${CONFIG.toName}`;
  el.keepsakeDate.textContent = formatThaiNow();
}

function formatThaiNow() {
  try {
    return new Intl.DateTimeFormat("th-TH", {
      dateStyle: "long",
      timeStyle: "short"
    }).format(new Date());
  } catch {
    return new Date().toLocaleString("th-TH");
  }
}

function showToast(msg) {
  el.toast.textContent = msg;
  el.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.toast.classList.remove("show"), 2600);
}

/* สร้างดอกลิลลี่ออฟเดอะวัลเลย์ลอยหล่นเบา ๆ เป็นพื้นหลัง */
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

/* โปรยดอกลิลลี่ออฟเดอะวัลเลย์ฉลองเมื่อกดตกลง */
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

/* คำนวณพิกัดสุ่มที่อยู่ในจอ และไม่ทับปุ่มตกลง */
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

    if (!overlapsYes && !tooClose) {
      return { x, y };
    }
  }

  // กรณีจอเล็กมาก ให้เลือกมุมที่ไกลจากปุ่มตกลงที่สุด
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

  // ย้ายปุ่มออกจากกล่องการ์ดมาอยู่ใต้ body เพื่อให้ position: fixed อิงขอบจอจริง 100%
  if (!isFloating) {
    isFloating = true;
    document.body.appendChild(el.noBtn);
    el.noBtn.classList.add("is-floating");
    el.noBtn.style.left = `${startRect.left}px`;
    el.noBtn.style.top = `${startRect.top}px`;
    void el.noBtn.offsetWidth;
  }

  // เปลี่ยนข้อความปุ่มและข้อความรองให้วนคู่ตรงกันเสมอ
  const msgIdx = (rejectCount - 1) % CONFIG.noMessages.length;
  el.noBtn.textContent = CONFIG.noMessages[msgIdx];

  const subIdx = (rejectCount - 1) % CONFIG.rejectSubtexts.length;
  el.subtext.textContent = CONFIG.rejectSubtexts[subIdx];

  // ขยายปุ่มตกลงทีละนิด (จำกัดไม่ให้ใหญ่จนล้นจอมือถือ)
  yesScale = Math.min(1.3, 1 + rejectCount * 0.055);
  el.yesBtn.style.transform = `scale(${yesScale})`;

  // กระตุ้นช่อดอกไม้เขิน ๆ
  el.artFrame.classList.remove("is-shy");
  void el.artFrame.offsetWidth;
  el.artFrame.classList.add("is-shy");

  // วัดขนาดปุ่มใหม่หลังเปลี่ยนข้อความ แล้วสุ่มตำแหน่งปลายทาง
  const nextRect = el.noBtn.getBoundingClientRect();
  const { x, y } = pickSafePosition(
    nextRect.width,
    nextRect.height,
    startRect.left,
    startRect.top
  );

  requestAnimationFrame(() => {
    el.noBtn.style.left = `${Math.round(x)}px`;
    el.noBtn.style.top = `${Math.round(y)}px`;
  });
}

/* ถ้าหมุนหน้าจอมือถือ ดึงปุ่มที่ลอยอยู่กลับเข้าขอบจอ */
window.addEventListener("resize", () => {
  if (!isFloating || accepted) return;
  const rect = el.noBtn.getBoundingClientRect();
  const pad = 16;
  const clampedX = Math.min(Math.max(pad, rect.left), Math.max(pad, window.innerWidth - rect.width - pad));
  const clampedY = Math.min(Math.max(pad, rect.top), Math.max(pad, window.innerHeight - rect.height - pad));
  el.noBtn.style.left = `${Math.round(clampedX)}px`;
  el.noBtn.style.top = `${Math.round(clampedY)}px`;
});

/* ส่งแจ้งเตือนคำตอบกลับมาหาคุณ */
async function sendNotification(note = "", eventType = "accepted") {
  const mode = CONFIG.notifyMode;
  if (mode === "none") return { configured: false, ok: false };

  const timestamp = formatThaiNow();
  const isNoteOnly = eventType === "note";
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
          _subject: isNoteOnly
            ? `ข้อความเพิ่มเติมจาก ${CONFIG.toName}`
            : `${CONFIG.toName} กดตกลงเป็นแฟนแล้ว!`,
          event: isNoteOnly ? "follow_up_note" : "accepted",
          from: CONFIG.fromName,
          to: CONFIG.toName,
          answer: "ตกลงเป็นแฟนกัน",
          reject_clicks_before_yes: rejectCount,
          note: note || "-",
          timestamp
        })
      }).then((r) => r.ok)
    );
  }

  if ((mode === "discord" || mode === "both") && CONFIG.discordWebhookUrl.trim()) {
    tasks.push(
      fetch(CONFIG.discordWebhookUrl.trim(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: isNoteOnly
            ? `💌 **${CONFIG.toName}** ฝากข้อความเพิ่มเติมถึง **${CONFIG.fromName}**`
            : `🤍 **${CONFIG.toName}** กดตกลงเป็นแฟนกับ **${CONFIG.fromName}** แล้ว!`,
          embeds: [
            {
              title: isNoteOnly ? "ข้อความจากหน้าเว็บปีใหม่ 2027" : "คำตอบจากหน้าขอเป็นแฟน 2027",
              color: 0xd97a76,
              fields: [
                { name: "คำตอบ", value: "ตกลงเป็นแฟนกัน 🤍", inline: true },
                { name: "กดปุ่มหนีไปกี่ครั้ง", value: `${rejectCount} ครั้ง`, inline: true },
                { name: "เวลาที่กด", value: timestamp, inline: false },
                ...(note ? [{ name: "ข้อความที่น้องฝากไว้", value: note, inline: false }] : [])
              ]
            }
          ]
        })
      }).then((r) => r.ok)
    );
  }

  if (tasks.length === 0) return { configured: false, ok: false };

  const results = await Promise.allSettled(tasks);
  const ok = results.some((r) => r.status === "fulfilled" && r.value === true);
  return { configured: true, ok };
}

async function handleAcceptClick() {
  if (accepted) return;
  accepted = true;

  // ซ่อนปุ่มปฏิเสธ เปลี่ยนเป็นหน้าฉลอง และสลับภาพเป็น ผช.ใส่สูทใส่แว่นยื่นดอกลิลลี่
  el.noBtn.style.display = "none";
  el.questionView.hidden = true;
  el.successView.hidden = false;
  el.artFrame.classList.remove("is-shy");
  el.artFrame.classList.add("is-bloom");
  el.keepsakeDate.textContent = formatThaiNow();
  el.sendStatus.textContent = `กำลังส่งคำตอบให้${CONFIG.fromName}...`;

  burstCelebrationPetals(34);

  const result = await sendNotification("", "accepted");
  if (!result.configured) {
    el.sendStatus.textContent = "แคปหน้านี้หรือกดคัดลอกข้อความส่งให้พี่ในแชทได้เลยนะ 🤍";
  } else if (result.ok) {
    el.sendStatus.textContent = `ส่งคำตอบไปให้${CONFIG.fromName}เรียบร้อยแล้วนะ 🤍`;
  } else {
    el.sendStatus.textContent = "กดคัดลอกข้อความส่งบอกพี่ในแชทอีกทางได้นะ 🤍";
  }
}

el.yesBtn.addEventListener("click", handleAcceptClick);
el.noBtn.addEventListener("click", handleRejectClick);

el.noteForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const note = el.replyNote.value.trim();
  if (!note) {
    showToast("พิมพ์ข้อความสั้น ๆ ก่อนกดส่งนะ");
    return;
  }

  el.sendNoteBtn.disabled = true;
  el.sendNoteBtn.textContent = "กำลังส่ง...";
  const res = await sendNotification(note, "note");
  el.sendNoteBtn.disabled = false;
  el.sendNoteBtn.textContent = "ส่งข้อความเพิ่ม";

  if (res.ok) {
    el.replyNote.value = "";
    showToast(`ส่งข้อความถึง${CONFIG.fromName}แล้วนะ`);
  } else if (!res.configured) {
    showToast("ยังไม่ได้ใส่ URL แจ้งเตือน — กดคัดลอกส่งในแชทแทนได้นะ");
  } else {
    showToast("ส่งไม่สำเร็จ ลองกดคัดลอกข้อความไปส่งในแชทแทนนะ");
  }
});

el.copyMsgBtn.addEventListener("click", async () => {
  const extra = el.replyNote.value.trim();
  const text = extra ? `${CONFIG.copyChatTemplate}\n${extra}` : CONFIG.copyChatTemplate;
  try {
    await navigator.clipboard.writeText(text);
    showToast("คัดลอกแล้ว วางส่งในแชท IG / LINE ได้เลย");
  } catch {
    const tmp = document.createElement("textarea");
    tmp.value = text;
    document.body.appendChild(tmp);
    tmp.select();
    document.execCommand("copy");
    tmp.remove();
    showToast("คัดลอกแล้ว วางส่งในแชทได้เลย");
  }
});

initText();
spawnAmbientPetals(11);