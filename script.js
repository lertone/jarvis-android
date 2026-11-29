const revealObserver = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  }
}, { threshold: 0.12 });

for (const element of document.querySelectorAll(".reveal")) {
  revealObserver.observe(element);
}

const copyButton = document.querySelector("#copy-sha");
const shaValue = document.querySelector("#sha-value")?.textContent.trim();

if (copyButton && shaValue) {
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(shaValue);
    } catch {
      const area = document.createElement("textarea");
      area.value = shaValue;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    copyButton.textContent = "已复制";
    window.setTimeout(() => { copyButton.textContent = "复制"; }, 1600);
  });
}
