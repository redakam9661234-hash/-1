const roleButtons = document.querySelectorAll(".role");
const passwordInput = document.querySelector("#password");
const passwordToggle = document.querySelector("#passwordToggle");
const loginForm = document.querySelector("#loginForm");
const usernameInput = document.querySelector("#username");
const loginView = document.querySelector("#loginView");
const dashboard = document.querySelector("#dashboard");
const toast = document.querySelector("#toast");
const toastMessage = document.querySelector("#toastMessage");
let toastTimer;

roleButtons.forEach((button) => {
  button.addEventListener("click", () => {
    roleButtons.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-selected", "true");
  });
});

passwordToggle.addEventListener("click", () => {
  const visible = passwordInput.type === "text";
  passwordInput.type = visible ? "password" : "text";
  passwordToggle.setAttribute("aria-label", visible ? "إظهار كلمة المرور" : "إخفاء كلمة المرور");
  passwordInput.focus();
});

function showToast(message) {
  toastMessage.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 3600);
}

function setError(input, message) {
  const group = input.closest(".field-group");
  const error = group.querySelector(".error");
  group.classList.toggle("invalid", Boolean(message));
  error.textContent = message;
}

usernameInput.addEventListener("input", () => setError(usernameInput, ""));
passwordInput.addEventListener("input", () => setError(passwordInput, ""));

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const username = usernameInput.value.trim();
  const password = passwordInput.value;
  setError(usernameInput, username ? "" : "يرجى إدخال اسم المستخدم أو الرقم الجامعي");
  setError(passwordInput, password ? "" : "يرجى إدخال كلمة المرور");
  if (!username || !password) {
    showToast("يرجى مراجعة الحقول المطلوبة");
    return;
  }
  const submitButton = loginForm.querySelector(".submit-button");
  submitButton.classList.add("loading");
  submitButton.disabled = true;
  submitButton.innerHTML = "<span>جاري التحقق</span>";
  window.setTimeout(() => {
    loginView.classList.add("hidden");
    dashboard.classList.add("show");
    dashboard.setAttribute("aria-hidden", "false");
    aiChatLauncher.classList.remove("ai-hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 700);
});

document.querySelector("#forgotPassword").addEventListener("click", (event) => {
  event.preventDefault();
  showToast("سيتم توجيهك إلى خدمة استعادة كلمة المرور");
});
document.querySelector("#helpButton").addEventListener("click", () => showToast("الدعم الجامعي: قسم تكنولوجيا المعلومات"));
document.querySelector("#notificationButton").addEventListener("click", () => showToast("لديك إشعاران جديدان"));

const imageModal = document.querySelector("#imageModal");
const modalImage = document.querySelector("#modalImage");
document.querySelectorAll(".gallery-item").forEach((item) => {
  item.addEventListener("click", () => {
    modalImage.src = item.dataset.full;
    imageModal.classList.add("show");
    imageModal.setAttribute("aria-hidden", "false");
  });
});
document.querySelector("#closeImageModal").addEventListener("click", () => {
  imageModal.classList.remove("show");
  imageModal.setAttribute("aria-hidden", "true");
});
imageModal.addEventListener("click", (event) => {
  if (event.target === imageModal) {
    imageModal.classList.remove("show");
    imageModal.setAttribute("aria-hidden", "true");
  }
});

function openPage(pageName) {
  document.querySelectorAll(".page").forEach((page) => page.classList.remove("active"));
  document.querySelector(`#page-${pageName}`).classList.add("active");
  const savedNavNames = JSON.parse(localStorage.getItem("almaaqalNavNames") || "{}");
  document.querySelectorAll(".nav-item").forEach((item) => {
    if (savedNavNames[item.dataset.page]) {
      const label = item.childNodes[item.childNodes.length - 1];
      label.textContent = savedNavNames[item.dataset.page];
    }
    item.classList.toggle("active", item.dataset.page === pageName);
  });
  document.querySelector(".sidebar").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll(".nav-item").forEach((item) => {
  item.addEventListener("click", () => openPage(item.dataset.page));
  item.addEventListener("dblclick", () => {
    const label = item.childNodes[item.childNodes.length - 1];
    const newName = window.prompt("اسم القائمة:", label.textContent.trim());
    if (newName === null || !newName.trim()) return;
    label.textContent = newName.trim();
    const names = JSON.parse(localStorage.getItem("almaaqalNavNames") || "{}");
    names[item.dataset.page] = newName.trim();
    localStorage.setItem("almaaqalNavNames", JSON.stringify(names));
    showToast("تم تعديل اسم القائمة");
  });
});
document.querySelectorAll("[data-open-page]").forEach((button) => {
  button.addEventListener("click", () => openPage(button.dataset.openPage));
});

document.querySelector("#menuButton").addEventListener("click", () => {
  document.querySelector(".sidebar").classList.toggle("open");
});

document.querySelector("#logoutButton").addEventListener("click", () => {
  dashboard.classList.remove("show");
  dashboard.setAttribute("aria-hidden", "true");
  loginView.classList.remove("hidden");
  aiChatLauncher.classList.add("ai-hidden");
  aiChatWindow.classList.remove("open");
  aiChatWindow.setAttribute("aria-hidden", "true");
  loginForm.reset();
  document.querySelector(".submit-button").disabled = false;
  document.querySelector(".submit-button").classList.remove("loading");
  document.querySelector(".submit-button").innerHTML = "<span>دخول إلى البوابة</span>";
});

const profileButton = document.querySelector("#profileButton");
const profileUpload = document.querySelector("#profileUpload");
const profileImage = document.querySelector("#profileImage");
const profileInitial = document.querySelector("#profileInitial");
const savedProfileImage = localStorage.getItem("almaaqalProfileImage");
if (savedProfileImage) {
  profileImage.src = savedProfileImage;
  profileImage.hidden = false;
  profileInitial.hidden = true;
}
profileButton.addEventListener("click", () => profileUpload.click());
profileUpload.addEventListener("change", () => {
  const file = profileUpload.files[0];
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    showToast("يرجى اختيار صورة");
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    profileImage.src = reader.result;
    profileImage.hidden = false;
    profileInitial.hidden = true;
    localStorage.setItem("almaaqalProfileImage", reader.result);
    showToast("تم تحديث صورتك الشخصية");
  };
  reader.readAsDataURL(file);
});

let courses = JSON.parse(localStorage.getItem("almaaqalCourses") || "null") || [
  ["CS301", "هندسة البرمجيات", "د. علي حسن", "75"],
  ["CS204", "قواعد البيانات", "م. نور عباس", "68"],
  ["NET210", "الشبكات والاتصالات", "د. سارة خالد", "82"],
  ["MATH215", "الرياضيات التطبيقية", "د. هدى كريم", "54"],
  ["WEB220", "تطوير تطبيقات الويب", "م. محمد سالم", "88"],
  ["ENG112", "اللغة الإنجليزية", "د. زهراء علي", "91"]
];
function renderCourses() {
  const grid = document.querySelector("#courseGrid");
  if (!grid) return;
  grid.innerHTML = courses.map(([code, title, instructor, progress], index) => `
  <article class="course-card" data-course-index="${index}" title="انقر مرتين لتعديل المادة والتدريسي">
    <div class="course-card-head"><span class="course-code">${code}</span><span>■</span></div>
    <h2>${title}</h2>
    <p>${instructor}</p>
    <div class="mini-progress"><i style="width:${progress}%"></i></div>
  </article>
`).join("");
  document.querySelectorAll(".course-card").forEach((card) => {
    card.addEventListener("dblclick", () => {
      const index = Number(card.dataset.courseIndex);
      const course = courses[index];
      const title = window.prompt("اسم المادة:", course[1]);
      if (title === null || !title.trim()) return;
      const instructor = window.prompt("اسم التدريسي:", course[2]);
      if (instructor === null || !instructor.trim()) return;
      courses[index] = [course[0], title.trim(), instructor.trim(), course[3]];
      localStorage.setItem("almaaqalCourses", JSON.stringify(courses));
      renderCourses();
      showToast("تم تعديل اسم المادة والتدريسي");
    });
  });
}
renderCourses();

const colleges = [
  ["◈", "كلية الصيدلة", "ph.almaaqal.edu.iq", "دراسة العلوم الصيدلانية والتقنيات الدوائية."],
  ["♢", "كلية طب الأسنان", "dent.almaaqal.edu.iq", "تعليم طب الأسنان والتدريب العملي والعيادات التعليمية."],
  ["✚", "كلية التقنية الصحية", "ht.almaaqal.edu.iq", "برامج تقنية صحية وطبية متخصصة."],
  ["⚙", "كلية الهندسة", "eng.almaaqal.edu.iq", "هندسة النفط والمدنية والسيطرة والحاسبات."],
  ["▦", "كلية الإدارة والاقتصاد", "mng.almaaqal.edu.iq", "إدارة الأعمال والاقتصاد والعلوم الإدارية."],
  ["⚖", "كلية القانون", "law.almaaqal.edu.iq", "العلوم القانونية والدراسات التشريعية والقضائية."],
  ["⚑", "كلية التربية البدنية وعلوم الرياضة", "sp.almaaqal.edu.iq", "التربية البدنية والأنشطة والعلوم الرياضية."],
  ["A", "كلية الآداب", "arts.almaaqal.edu.iq", "الدراسات الإنسانية والأدبية والإعلامية."]
];
document.querySelector("#collegeGrid").innerHTML = colleges.map(([icon, title, domain, description]) => `
  <article class="college-card">
    <div class="college-icon">${icon}</div><h2>${title}</h2><p>${description}</p>
    <a href="https://${domain}/" target="_blank" rel="noopener">زيارة صفحة الكلية ↗</a>
  </article>
`).join("");

const services = [
  ["♙", "مواقع التدريسيين", "staff.almaaqal.edu.iq", "بوابة التدريسيين وإدارة المواد الأكاديمية."],
  ["▦", "بوابة الخدمات", "almaaqal.edu.iq/student-services/", "خدمات التسجيل والاستعلامات والاستفادة الإلكترونية."],
  ["▷", "التعليم الإلكتروني", "elearning.almaaqal.edu.iq", "المحاضرات والواجبات والمساقات عن بُعد."],
  ["▤", "المكتبة الإلكترونية", "lib.almaaqal.edu.iq/ar", "الوصول إلى المصادر والكتب والمراجع العلمية."],
  ["◫", "المجلة العلمية", "ajset.almaaqal.edu.iq/journal/", "النشر العلمي والبحوث الأكاديمية المحكمة."],
  ["∞", "التعليم المستمر", "cl.almaaqal.edu.iq", "الدورات وبرامج التطوير المهني المستمر."]
];
document.querySelector("#serviceGrid").innerHTML = services.map(([icon, title, domain, description]) => `
  <article class="service-card">
    <div class="service-icon">${icon}</div><h2>${title}</h2><p>${description}</p>
    <a href="https://${domain}/" target="_blank" rel="noopener">الدخول إلى الخدمة ↗</a>
  </article>
`).join("");

let week = JSON.parse(localStorage.getItem("almaaqalSchedule") || "null") || [
  ["الأحد", "هندسة البرمجيات", "08:30 - 10:00", "د. علي حسن"],
  ["الأحد", "اللغة الإنجليزية", "10:30 - 12:00", "د. زهراء علي"],
  ["الإثنين", "قواعد البيانات", "08:30 - 10:30", "م. نور عباس"],
  ["الثلاثاء", "الشبكات والاتصالات", "12:30 - 14:00", "د. سارة خالد"],
  ["الأربعاء", "تطوير تطبيقات الويب", "09:00 - 11:00", "م. محمد سالم"],
  ["الخميس", "الرياضيات التطبيقية", "10:00 - 11:30", "د. هدى كريم"]
];
function saveSchedule() {
  localStorage.setItem("almaaqalSchedule", JSON.stringify(week));
  renderSchedule();
  renderHomeLectures();

  const aiChatLauncher = document.querySelector("#aiChatLauncher");
  const aiChatWindow = document.querySelector("#aiChatWindow");
  const aiChatClose = document.querySelector("#aiChatClose");
  const aiChatMessages = document.querySelector("#aiChatMessages");
  const aiChatForm = document.querySelector("#aiChatForm");
  const aiChatInput = document.querySelector("#aiChatInput");
  let aiChatHistory = JSON.parse(localStorage.getItem("almaaqalAiChat") || "[]");

  function getChatTime() {
    return new Intl.DateTimeFormat("ar-IQ", { hour: "2-digit", minute: "2-digit" }).format(new Date());
  }

  function renderChatMessage(role, text, save = true) {
    const message = document.createElement("article");
    message.className = `chat-message ${role}`;
    const bubble = document.createElement("div");
    bubble.className = "chat-bubble";
    bubble.textContent = text;
    const time = document.createElement("time");
    time.textContent = getChatTime();
    message.append(bubble, time);
    aiChatMessages.append(message);
    aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
    if (save) {
      aiChatHistory.push({ role, text });
      aiChatHistory = aiChatHistory.slice(-40);
      localStorage.setItem("almaaqalAiChat", JSON.stringify(aiChatHistory));
    }
  }

  function getAssistantReply(prompt) {
    const text = prompt.trim();
    const lower = text.toLowerCase();

    if (/جدول|محاضرة|مادة|اليوم/.test(lower)) {
      const lecture = week[0];
      if (lecture) {
        return `محاضرتك التالية هي «${lecture[1]}» لدى «${lecture[3]}» في تمام ${lecture[2].split(" - ")[0]} يوم ${lecture[0]}.\nيمكنك فتح صفحة الجدول الأسبوعي وتعديل أي محاضرة من أزرار التعديل والحذف.`;
      }
    }

    if (/كلية|كليات|تخصص|الهندسة|الصيدلة|الطب/.test(lower)) {
      return "تضم جامعة المعقل ثماني كليات: الصيدلة، طب الأسنان، التقنية الصحية والطبية، الهندسة، الإدارة والاقتصاد، القانون، التربية البدنية وعلوم الرياضة، والآداب.";
    }

    if (/تعديل|اسم|تدريسي|صفحة/.test(lower)) {
      return "لتعديل معلوماتك الأكاديمية:\n• افتح «جدولي الدراسي» لتعديل اسم المادة أو التدريسي ووقت المحاضرة.\n• استخدم الضغط مرتين على أسماء القوائم في الشريط الجانبي لتعديلها.\n• اضغط على صورة رضا الشخصية لتغييرها.";
    }

    if (/خدمة|خدمات|بوابة|مكتبة|تعليم/.test(lower)) {
      return "يمكنك الوصول إلى المكتبة الإلكترونية، التعليم الإلكتروني، بوابة الخدمات، المجلة العلمية، التعليم المستمر، ومواقع التدريسيين من صفحة «الخدمات الإلكترونية».";
    }

    if (/جامعة|المعقل|البصرة|موقع/.test(lower)) {
      return "جامعة المعقل الأهلية جامعة أهلية في محافظة البصرة في العراق، وتقدم برامج علمية وإنسانية عبر ثماني كليات ضمن بيئة أكاديمية متكاملة.";
    }

    if (/مرحبا|السلام|اهلا|صباح|مساء/.test(lower)) {
      return "أهلاً بك رضا. أنا مساعدك الجامعي، ويمكنني مساعدتك في استعراض الجدول والكليات والخدمات وإرشادك لتعديل معلومات الصفحة.";
    }

    return "أفهم أن سؤالك عن «" + text + "».\nيمكنني مساعدتك بموضوعات جدولك، أسماء المحاضرات والتدريسيين، الكليات، وخدمات جامعة المعقل. حاول صياغة السؤال بمزيد من التفاصيل.";
  }

  function openAiChat() {
    aiChatWindow.classList.add("open");
    aiChatWindow.setAttribute("aria-hidden", "false");
    aiChatLauncher.setAttribute("aria-expanded", "true");
    window.setTimeout(() => aiChatInput.focus(), 180);
  }

  function closeAiChat() {
    aiChatWindow.classList.remove("open");
    aiChatWindow.setAttribute("aria-hidden", "true");
    aiChatLauncher.setAttribute("aria-expanded", "false");
    aiChatLauncher.focus();
  }

  aiChatLauncher.addEventListener("click", () => {
    aiChatWindow.classList.contains("open") ? closeAiChat() : openAiChat();
  });
  aiChatClose.addEventListener("click", closeAiChat);

  aiChatForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = aiChatInput.value.trim();
    if (!text) return;
    aiChatInput.value = "";
    renderChatMessage("user", text);

    const typing = document.createElement("article");
    typing.className = "chat-message assistant typing";
    typing.innerHTML = '<div class="chat-bubble"><i></i><i></i><i></i></div>';
    aiChatMessages.append(typing);
    aiChatMessages.scrollTop = aiChatMessages.scrollHeight;

    window.setTimeout(() => {
      typing.remove();
      renderChatMessage("assistant", getAssistantReply(text));
    }, 650);
  });

  document.querySelectorAll("#aiChatSuggestions button").forEach((button) => {
    button.addEventListener("click", () => {
      aiChatInput.value = button.dataset.prompt;
      aiChatForm.requestSubmit();
    });
  });

  if (aiChatHistory.length) {
    aiChatHistory.forEach((message) => renderChatMessage(message.role, message.text, false));
  } else {
    renderChatMessage("assistant", "مرحباً رضا، أنا مساعدك الجامعي. كيف يمكنني مساعدتك اليوم؟", false);
  }
}

function renderSchedule() {
  document.querySelector("#weekList").innerHTML = week.map(([day, title, time, instructor], index) => `
    <div class="week-row">
      <strong>${day}</strong>
      <span>${title}</span>
      <span>${time}</span>
      <span>${instructor}</span>
      <div class="week-actions">
        <button class="week-action edit-schedule" type="button" data-index="${index}" aria-label="تعديل المحاضرة">✎</button>
        <button class="week-action delete-schedule" type="button" data-index="${index}" aria-label="حذف المحاضرة">×</button>
      </div>
    </div>
  `).join("");

  document.querySelectorAll(".edit-schedule").forEach((button) => {
    button.addEventListener("click", () => editSchedule(Number(button.dataset.index)));
  });
  document.querySelectorAll(".delete-schedule").forEach((button) => {
    button.addEventListener("click", () => {
      week.splice(Number(button.dataset.index), 1);
      saveSchedule();
      showToast("تم حذف المحاضرة من الجدول");
    });
  });
}

function editSchedule(index) {
  const item = week[index];
  const day = window.prompt("اليوم:", item[0]);
  if (day === null) return;
  const title = window.prompt("اسم المحاضرة:", item[1]);
  if (title === null) return;
  const time = window.prompt("وقت المحاضرة:", item[2]);
  if (time === null) return;
  const instructor = window.prompt("اسم التدريسي:", item[3] || "");
  if (instructor === null) return;
  if (!day.trim() || !title.trim() || !time.trim() || !instructor.trim()) {
    showToast("يرجى إدخال جميع بيانات المحاضرة");
    return;
  }
  week[index] = [day.trim(), title.trim(), time.trim(), instructor.trim()];
  saveSchedule();
  showToast("تم تعديل المحاضرة");
}

document.querySelector("#addScheduleButton").addEventListener("click", () => {
  const day = window.prompt("اليوم:", "الأحد");
  if (day === null) return;
  const title = window.prompt("اسم المحاضرة:");
  if (title === null) return;
  const time = window.prompt("وقت المحاضرة:", "08:30 - 10:00");
  if (time === null) return;
  const instructor = window.prompt("اسم التدريسي:");
  if (instructor === null) return;
  if (!day.trim() || !title.trim() || !time.trim() || !instructor.trim()) {
    showToast("يرجى إدخال جميع بيانات المحاضرة");
    return;
  }
  week.push([day.trim(), title.trim(), time.trim(), instructor.trim()]);
  saveSchedule();
  showToast("تمت إضافة المحاضرة");
});

function renderHomeLectures() {
  const list = document.querySelector("#homeLectureList");
  if (!list) return;
  list.innerHTML = week.slice(0, 3).map(([day, title, time, instructor], index) => `
    <div class="lecture">
      <time>${time.split(" - ")[0]}</time>
      <div class="lecture-line"></div>
      <div><strong>${title}</strong><small>${day} · ${instructor}</small></div>
      <span class="status ${index === 0 ? "current" : ""}">${index === 0 ? "قادمة" : "لاحقاً"}</span>
    </div>
  `).join("");
}

document.querySelector("#editLecturesButton").addEventListener("click", () => openPage("schedule"));

renderSchedule();
renderHomeLectures();
