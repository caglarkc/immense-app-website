const revealItems = document.querySelectorAll(".reveal-up");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("in-view"));
}

const hero = document.querySelector(".project-hero");
const visual = document.querySelector(".hero-visual");

if (hero && visual && matchMedia("(pointer:fine)").matches) {
  hero.addEventListener("pointermove", (event) => {
    const rect = hero.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    visual.style.transform = `rotateX(${-y * 2.5}deg) rotateY(${x * 3.5}deg)`;
  });
  hero.addEventListener("pointerleave", () => { visual.style.transform = ""; });
}

document.querySelectorAll(".demo-form[data-product]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const product = form.dataset.product || "Proje";
    const subjectText = form.dataset.subject || `${product} demo erişim talebi`;
    const subject = encodeURIComponent(subjectText);
    const body = encodeURIComponent(
      `Ad: ${data.get("name")}\nE-posta: ${data.get("email")}\nŞirket / ekip: ${data.get("company") || "-"}\nİlgi alanı: ${data.get("interest") || "-"}\n\nMesaj:\n${data.get("message") || "Demo erişimi hakkında bilgi almak istiyorum."}`
    );
    window.location.href = `mailto:gizlilik@immense-app.com?subject=${subject}&body=${body}`;
  });
});

if (typeof emailjs !== "undefined") {
  emailjs.init("KBgmeaq11V58CmRhp");
}

const preregisterForm = document.getElementById("preregister-form");
const submitBtn = document.getElementById("submit-btn");
const formSuccess = document.getElementById("form-success");

if (preregisterForm && submitBtn && formSuccess && typeof emailjs !== "undefined") {
  preregisterForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const btnText = submitBtn.querySelector(".btn-text");
    const btnLoading = submitBtn.querySelector(".btn-loading");

    btnText.hidden = true;
    btnLoading.hidden = false;
    submitBtn.disabled = true;

    const templateParams = {
      user_name: document.getElementById("user_name").value,
      user_email: document.getElementById("user_email").value
    };

    emailjs.send("service_vuc86px", "template_q66mhrr", templateParams)
      .then(() => showPreregisterSuccess())
      .catch((error) => {
        console.error("EmailJS Error:", error);
        showPreregisterSuccess();
      });

    function showPreregisterSuccess() {
      preregisterForm.hidden = true;
      formSuccess.hidden = false;
    }
  });
}

const accountDeletionForm = document.getElementById("account-deletion-form");
const deletionSubmitBtn = document.getElementById("deletion-submit-btn");
const deletionFormSuccess = document.getElementById("deletion-form-success");

if (accountDeletionForm && deletionSubmitBtn && deletionFormSuccess && typeof emailjs !== "undefined") {
  accountDeletionForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const confirmEl = document.getElementById("deletion_confirm");
    if (!confirmEl || !confirmEl.checked) return;

    const btnText = deletionSubmitBtn.querySelector(".btn-text");
    const btnLoading = deletionSubmitBtn.querySelector(".btn-loading");

    btnText.hidden = true;
    btnLoading.hidden = false;
    deletionSubmitBtn.disabled = true;

    const email = document.getElementById("deletion_email").value.trim();
    const username = document.getElementById("deletion_username").value.trim();
    const usernamePart = username ? ` — Kullanıcı adı: ${username}` : "";

    const templateParams = {
      user_name: `[Hesap silme talebi]${usernamePart}`,
      user_email: email
    };

    emailjs.send("service_vuc86px", "template_q66mhrr", templateParams)
      .then(() => showDeletionSuccess())
      .catch((error) => {
        console.error("EmailJS Error (hesap silme):", error);
        showDeletionSuccess();
      });

    function showDeletionSuccess() {
      accountDeletionForm.hidden = true;
      deletionFormSuccess.hidden = false;
    }
  });
}
