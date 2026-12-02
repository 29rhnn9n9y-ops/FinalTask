const welcomeBtn = document.getElementById("welcomeBtn");
const welcomeMessage = document.getElementById("welcomeMessage");
const themeBtn = document.getElementById("themeBtn");
const toggleSourcesBtn = document.getElementById("toggleSourcesBtn");
const sourcesSection = document.getElementById("sourcesSection");

let welcomeIndex = 0;
const messages = [
  "أهلاً بك في الصفحة البحثية! نتمنى لك قراءة مفيدة وممتعة.",
  "مرحباً بالزائر الكريم؛ تم تنسيق الصفحة بـ CSS وإضافة التفاعل بـ JavaScript.",
  "شكراً لزيارتك؛ يمكنك تجربة أزرار تغيير الخلفية وإظهار أو إخفاء المصادر."
];

welcomeBtn.addEventListener("click", function () {
  welcomeMessage.textContent = messages[welcomeIndex];
  welcomeMessage.classList.add("show");
  welcomeIndex = (welcomeIndex + 1) % messages.length;
});

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("alt-bg");
});

toggleSourcesBtn.addEventListener("click", function () {
  sourcesSection.classList.toggle("hidden-section");
});
