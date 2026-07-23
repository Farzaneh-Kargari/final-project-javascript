import Swiper from "swiper";
import { Navigation, Grid } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/grid";

const container = document.getElementById("categories");

async function loadCategories() {
  try {
    const response = await fetch("http://localhost:3000/categories");

    if (!response.ok) {
      throw new Error("خطا در دریافت دسته‌بندی‌ها");
    }

    const data = await response.json();

    container.innerHTML = data
      .map(
        (item) => `
          <div class="swiper-slide">
            <a href="${item.link}" class="category-item flex flex-col items-center">
              <div class="circle">
                <img src="${item.image}" alt="${item.title}">
              </div>
              <span>${item.title}</span>
            </a>
          </div>
        `,
      )
      .join("");

    const swiper = new Swiper(".categoriesSwiper", {
      modules: [Navigation, Grid],

      slidesPerView: 7.5,
      spaceBetween: 16,

      grid: {
        rows: 2,
        fill: "row",
      },

      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },

      watchOverflow: true,

      on: {
        init() {
          this.navigation.update();
        },
        slideChange() {
          this.navigation.update();
        },
      },
    });
  } catch (error) {
    console.error(error);
  }
}

loadCategories();
