import Swiper from "swiper";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const container = document.getElementById("amazingProducts");

fetch("https://dummyjson.com/products?limit=25")
  .then((res) => res.json())
  .then((data) => {
    container.innerHTML = data.products
      .map((item) => {
        const oldPrice = (
          item.price /
          (1 - item.discountPercentage / 100)
        ).toFixed(2);

        return `
          <div class="swiper-slide bg-white border-l border-gray-100 p-3">

            <img
              src="${item.thumbnail}"
              class="w-24 h-24 mx-auto object-contain"
            >

            <p class="text-xs text-center mt-2 line-clamp-2">
              ${item.title}
            </p>

            <div class="flex justify-between mt-3">

              <span class="bg-red-500 text-white text-[10px] rounded-full px-2">
                ${Math.round(item.discountPercentage)}%
              </span>

              <span class="text-sm font-bold">
                $${item.price}
              </span>

            </div>

            <p class="text-[10px] text-gray-400 line-through text-left mt-1">
              $${oldPrice}
            </p>

          </div>
        `;
      })
      .join("");

    const swiper = new Swiper(".amazingSwiper", {
      modules: [Navigation],

      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },

      slidesPerView: 7,

      spaceBetween: 10,

      watchOverflow: false,

      observer: true,
      observeParents: true,
      observeSlideChildren: true,
    });
  });

/* شگفت انگیز سوپرمارکتی شروع */
fetch("http://localhost:3000/superMarketCategories")
  .then((res) => res.json())
  .then((data) => {
    const container = document.getElementById("superMarketList");

    container.innerHTML = data
      .map(
        (item) => `

      <a
        href="${item.link}"
        class="relative flex flex-col items-center"
      >

        <img
          src="${item.image}"
          class="w-16 h-16 rounded-full object-cover"
        >

        <span
          class="absolute bottom-0 bg-red-600 text-white text-[11px] px-2 rounded-full"
        >
          ${item.discount}%
        </span>

      </a>

    `,
      )
      .join("");
  });
/* شگفت انگیز سوپرمارکتی پایان */