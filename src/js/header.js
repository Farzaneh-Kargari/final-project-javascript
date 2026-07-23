const header = document.getElementById("header");
const bottomHeader = document.getElementById("bottomHeader");

let lastScroll = 0;

window.addEventListener("scroll", () => {
  const currentScroll = window.scrollY;

  if (currentScroll > 100) {
    // هدر ثابت شود
    header.classList.add(
      "fixed",
      "top-0",
      "left-0",
      "w-full",
      "z-50",
      "bg-white",
      "shadow-md"
    );

    // فقط ردیف دوم به بالا برود
    bottomHeader.style.transform = "translateY(-40px)";
    bottomHeader.style.opacity = "0";
    bottomHeader.style.transition = "all .3s ease";
  } else {
    header.classList.remove(
      "fixed",
      "top-0",
      "left-0",
      "w-full",
      "z-50",
      "bg-white",
      "shadow-md"
    );

    bottomHeader.style.transform = "translateY(0)";
    bottomHeader.style.opacity = "1";
  }

  lastScroll = currentScroll;
});