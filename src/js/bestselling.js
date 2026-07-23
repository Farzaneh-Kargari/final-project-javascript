const bestSelling = document.getElementById("bestSelling");

fetch("http://localhost:3000/bestSelling")
  .then((res) => res.json())
  .then((data) => {
    bestSelling.innerHTML = "";

    // هر اسلاید شامل 3 محصول
    for (let i = 0; i < data.length; i += 3) {
      const group = data.slice(i, i + 3);

      const slide = document.createElement("div");
      slide.className = "swiper-slide flex flex-col";

      group.forEach((item, index) => {
        slide.innerHTML += `
          <div class="flex items-center gap-4 py-4 ${
            index !== group.length - 1 ? "border-b border-gray-200" : ""
          }">

              <!-- عکس -->
              <img
                src="${item.image}"
                alt="${item.title}"
                class="w-20 h-20 object-contain shrink-0"
              >

              <!-- شماره -->
              <span class="text-red-500 text-3xl font-bold shrink-0">
                ${i + index + 1}
              </span>

              <!-- متن -->
              <p class="flex-1 text-sm text-gray-700 leading-7 line-clamp-2">
                ${item.title}
              </p>

          </div>
        `;
      });

      bestSelling.appendChild(slide);
    }

    new Swiper(".bestSellingSwiper", {
      slidesPerView: 4,
      spaceBetween: 20,

      navigation: {
        nextEl: ".bestSellingSwiper .swiper-button-next",
        prevEl: ".bestSellingSwiper .swiper-button-prev",
      },

      breakpoints: {
        320: {
          slidesPerView: 1,
        },
        640: {
          slidesPerView: 2,
        },
        768: {
          slidesPerView: 3,
        },
        1280: {
          slidesPerView: 4,
        },
      },
    });
  })
  .catch((err) => console.log(err));

/* داغ ترین های فروش */
const hotProducts = document.getElementById("hotProducts");

fetch("http://localhost:3000/hotProducts")
  .then((res) => res.json())
  .then((data) => {
    hotProducts.innerHTML = "";

    // هر اسلاید شامل 3 محصول
    for (let i = 0; i < data.length; i += 3) {
      const group = data.slice(i, i + 3);

      const slide = document.createElement("div");
      slide.className = "swiper-slide flex flex-col";

      group.forEach((item, index) => {
        slide.innerHTML += `
          <div class="flex items-center gap-4 py-4 ${
            index !== group.length - 1 ? "border-b border-gray-200" : ""
          }">

            <!-- عکس -->
            <img
              src="${item.image}"
              alt="${item.title}"
              class="w-20 h-20 object-contain shrink-0"
            >

            <!-- شماره -->
            <span class="text-red-500 text-3xl font-bold shrink-0">
              ${i + index + 1}
            </span>

            <!-- عنوان -->
            <p class="flex-1 text-sm text-gray-700 leading-7 line-clamp-2">
              ${item.title}
            </p>

          </div>
        `;
      });

      hotProducts.appendChild(slide);
    }

    new Swiper(".hotProductsSwiper", {
      slidesPerView: 4,
      spaceBetween: 20,

      navigation: {
        nextEl: ".hotProductsSwiper .swiper-button-next",
        prevEl: ".hotProductsSwiper .swiper-button-prev",
      },

      breakpoints: {
        320: {
          slidesPerView: 1,
        },
        640: {
          slidesPerView: 2,
        },
        768: {
          slidesPerView: 3,
        },
        1280: {
          slidesPerView: 4,
        },
      },
    });
  })
  .catch((err) => console.log(err));
/* داغ ترین های فروش */
