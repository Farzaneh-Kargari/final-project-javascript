const backToTop = document.getElementById("backToTop");

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

const aboutText = document.getElementById("aboutText");
const toggleBtn = document.getElementById("toggleBtn");
const btnText = document.getElementById("btnText");
const fade = document.getElementById("fade");
const arrow = document.getElementById("arrow");

let isOpen = false;

toggleBtn.addEventListener("click", () => {
  if (!isOpen) {
    aboutText.classList.remove("max-h-24");
    aboutText.classList.add("max-h-[1000px]");

    fade.classList.add("hidden");

    btnText.textContent = "بستن";

    arrow.classList.add("rotate-90");

    isOpen = true;
  } else {
    aboutText.classList.remove("max-h-[1000px]");
    aboutText.classList.add("max-h-24");

    fade.classList.remove("hidden");

    btnText.textContent = "مشاهده بیشتر";

    arrow.classList.remove("rotate-90");

    isOpen = false;
  }
});
