const revealEls = document.querySelectorAll(".reveal");
const themeToggle = document.getElementById("themeToggle");
const THEME_KEY = "sx-theme-v3";
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const updateThemeButton = () => {
  if (!themeToggle) return;
  themeToggle.textContent = document.body.classList.contains("dark") ? "切换浅色" : "切换暗黑";
};

const applyTheme = (theme) => {
  document.body.classList.toggle("dark", theme === "dark");
  updateThemeButton();
};

const savedTheme = localStorage.getItem(THEME_KEY);
applyTheme(savedTheme || "light");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem(THEME_KEY, nextTheme);
  });
}

revealEls.forEach((el, index) => {
  el.style.transitionDelay = `${Math.min(index * 70, 420)}ms`;
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

revealEls.forEach((el) => observer.observe(el));

const interactiveItems = document.querySelectorAll(
  ".hero-card, .section-card, .quick-points article, .grid-two article, .contact-card, .btn, .theme-toggle"
);

interactiveItems.forEach((item) => {
  item.addEventListener("pointerenter", () => item.classList.add("is-active"));
  item.addEventListener("pointerleave", () => item.classList.remove("is-active"));
  item.addEventListener("focusin", () => item.classList.add("is-active"));
  item.addEventListener("focusout", () => item.classList.remove("is-active"));

  item.addEventListener("pointerdown", () => {
    item.classList.add("is-press");
    window.setTimeout(() => item.classList.remove("is-press"), 170);
  });
});

const meshA = document.querySelector(".mesh-a");
const meshB = document.querySelector(".mesh-b");

if (!reduceMotion && (meshA || meshB)) {
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let targetScroll = window.scrollY;
  let currentScroll = window.scrollY;

  window.addEventListener("mousemove", (e) => {
    if (window.innerWidth <= 720) return;
    targetX = (e.clientX / window.innerWidth - 0.5) * 18;
    targetY = (e.clientY / window.innerHeight - 0.5) * 18;
  });

  window.addEventListener("scroll", () => {
    targetScroll = window.scrollY;
  });

  const animateParallax = () => {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;
    currentScroll += (targetScroll - currentScroll) * 0.08;

    if (meshA) {
      meshA.style.transform = `translate3d(${currentX * 0.88}px, ${currentY * 0.88 + currentScroll * 0.06}px, 0)`;
    }

    if (meshB) {
      meshB.style.transform = `translate3d(${currentX * -0.66}px, ${currentY * -0.66 - currentScroll * 0.045}px, 0)`;
    }

    requestAnimationFrame(animateParallax);
  };

  animateParallax();
}

const typedEl = document.getElementById("typedText");
if (typedEl) {
  const lines = [
    "把 AI 工具变成生产力，把机会直接做成结果。",
    "用账号运营、内容表达和执行力，拿到更高质量的机会。",
    "在大学阶段，提前完成能力、收入和视野的升级。",
  ];

  if (reduceMotion) {
    typedEl.textContent = lines[0];
  } else {
    let lineIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const tick = () => {
      const current = lines[lineIndex];

      if (!deleting) {
        charIndex += 1;
        typedEl.textContent = current.slice(0, charIndex);

        if (charIndex === current.length) {
          deleting = true;
          setTimeout(tick, 1650);
          return;
        }

        setTimeout(tick, 60);
        return;
      }

      charIndex -= 1;
      typedEl.textContent = current.slice(0, charIndex);

      if (charIndex === 0) {
        deleting = false;
        lineIndex = (lineIndex + 1) % lines.length;
        setTimeout(tick, 300);
        return;
      }

      setTimeout(tick, 32);
    };

    tick();
  }
}

const qrModal = document.getElementById("qrModal");
const qrModalImage = document.getElementById("qrModalImage");
const qrModalTitle = document.getElementById("qrModalTitle");

const openModal = (id) => {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
};

const closeModal = (id) => {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
};

document.querySelectorAll(".qr-media img").forEach((img) => {
  img.addEventListener("load", () => {
    const wrapper = img.closest(".qr-media");
    if (wrapper) wrapper.classList.remove("is-missing");
  });

  img.addEventListener("error", () => {
    const wrapper = img.closest(".qr-media");
    if (wrapper) wrapper.classList.add("is-missing");
  });
});

document.querySelectorAll("[data-modal-target]").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.dataset.modalTarget === "qrModal" && qrModal && qrModalImage && qrModalTitle) {
      qrModalImage.src = btn.dataset.qrSrc || "";
      qrModalImage.alt = btn.dataset.qrTitle || "二维码";
      qrModalTitle.textContent = btn.dataset.qrTitle || "二维码预览";
    }

    openModal(btn.dataset.modalTarget);
  });
});

document.querySelectorAll("[data-close-modal]").forEach((btn) => {
  btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
});

window.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  document.querySelectorAll(".modal.open").forEach((modal) => {
    closeModal(modal.id);
  });
});
