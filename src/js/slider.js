/* 
        Banner
*/

const banner = async () => {
  try {
    const res = await fetch("http://localhost:3000/banner");
    const data = await res.json();

    document.querySelector(".bannerWrapper").innerHTML = data
      .map(
        (item) => `
          <div class="swiper-slide">
            <img
              src="${item.image}"
              alt=""
              class="w-full h-full object-cover"
            >
          </div>
        `,
      )
      .join("");

    new Swiper(".myBanner", {
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },

      autoplay: {
        delay: 3000,
        disableOnInteraction: false,
      },

      loop: true,
    });
  } catch (error) {
    console.log("Banner Error:", error);
  }
};

export default banner;

/* 
    Advertisement Function
 */

const loadAdvertisement = async (url, elementId) => {
  try {
    const res = await fetch(url);
    const data = await res.json();

    document.getElementById(elementId).innerHTML = data
      .map(
        (item) => `
          <a
            href="${item.link}"
            class="w-1/4 rounded-2xl overflow-hidden block"
          >
            <img
              src="${item.image}"
              alt=""
              class="w-full h-full object-cover"
            >
          </a>
        `,
      )
      .join("");
  } catch (error) {
    console.log(`${elementId} Error:`, error);
  }
};

/* 
      Advertisement Pics
 */

loadAdvertisement(
  "http://localhost:3000/advertisementPics",
  "advertisementPics",
);

/* 
     Advertisement Picss
 */

loadAdvertisement(
  "http://localhost:3000/advertisementPicss",
  "advertisementPicss",
);

/*MOBILE SLIDER */
const phones = document.getElementById("phones");

fetch("https://dummyjson.com/products/category/smartphones")
  .then((res) => res.json())
  .then((data) => {
    data.products.forEach((item) => {
      phones.innerHTML += `
            
            <div class="swiper-slide">

                <div class="border border-gray-200 rounded-xl p-3 bg-white">

                    <img
                        src="${item.thumbnail}"
                        class="w-full h-40 object-contain"
                    >

                    <h3 class="mt-3 text-sm line-clamp-2 h-10">
                        ${item.title}
                    </h3>

                    <div class="flex justify-between items-center mt-3">

                        <span class="bg-red-500 text-white text-xs px-2 rounded">
                            ${item.discountPercentage.toFixed(0)}%
                        </span>

                        <span class="font-bold">
                            $${item.price}
                        </span>

                    </div>

                    <p class="text-gray-400 line-through text-sm mt-1">
                        $${(item.price / (1 - item.discountPercentage / 100)).toFixed(0)}
                    </p>

                </div>

            </div>

            `;
    });

    new Swiper(".phoneSwiper", {
      slidesPerView: 6,
      spaceBetween: 15,

      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },

      breakpoints: {
        320: {
          slidesPerView: 2,
        },
        640: {
          slidesPerView: 3,
        },
        768: {
          slidesPerView: 4,
        },
        1024: {
          slidesPerView: 5,
        },
        1280: {
          slidesPerView: 6,
        },
      },
    });
  });
/*MOBILE SLIDER */

/* vitamins slider */
const vitamins = document.getElementById("vitamins");

fetch("http://localhost:3000/vitamins")
  .then((res) => res.json())
  .then((data) => {
    data.forEach((item) => {
      vitamins.innerHTML += `
        <div class="swiper-slide">

          <div class="border border-gray-200 rounded-xl p-3 bg-white">

            <img
              src="${item.image}"
              alt="${item.title}"
              class="w-full h-40 object-contain"
            >

            <h3 class="mt-3 text-sm line-clamp-2 h-12">
              ${item.title}
            </h3>

            <div class="flex justify-between items-center mt-3">

              <span class="bg-red-500 text-white text-xs px-2 py-1 rounded">
                ${item.discount}%
              </span>

              <span class="font-bold">
                ${item.price.toLocaleString()} تومان
              </span>

            </div>

            <p class="text-gray-400 line-through text-sm mt-2">
              ${item.oldPrice.toLocaleString()} تومان
            </p>

          </div>

        </div>
      `;
    });

    new Swiper(".vitaminSwiper", {
      slidesPerView: 6,
      spaceBetween: 15,

      navigation: {
        nextEl: ".vitaminSwiper .swiper-button-next",
        prevEl: ".vitaminSwiper .swiper-button-prev",
      },

      breakpoints: {
        320: {
          slidesPerView: 2,
        },
        640: {
          slidesPerView: 3,
        },
        768: {
          slidesPerView: 4,
        },
        1024: {
          slidesPerView: 5,
        },
        1280: {
          slidesPerView: 6,
        },
      },
    });
  });
/* vitamins slider */

/* Headphones */
const headphones = document.getElementById("headphones");

fetch("http://localhost:3000/headphones")
  .then((res) => res.json())
  .then((data) => {
    data.forEach((item) => {
      headphones.innerHTML += `
        <div class="swiper-slide">

          <div class="border border-gray-200 rounded-xl p-3 bg-white">

            <img
              src="${item.image}"
              alt="${item.title}"
              class="w-full h-40 object-contain"
            >

            <h3 class="mt-3 text-sm h-12 overflow-hidden">
              ${item.title}
            </h3>

            <div class="flex justify-between items-center mt-3">

              <span class="bg-red-500 text-white text-xs px-2 py-1 rounded">
                ${item.discount}%
              </span>

              <span class="font-bold text-sm">
                ${item.price.toLocaleString()} تومان
              </span>

            </div>

            <p class="text-gray-400 line-through text-sm mt-2">
              ${item.oldPrice.toLocaleString()} تومان
            </p>

          </div>

        </div>
      `;
    });

    new Swiper(".headphoneSwiper", {
      slidesPerView: 6,
      spaceBetween: 15,

      navigation: {
        nextEl: ".headphoneSwiper .swiper-button-next",
        prevEl: ".headphoneSwiper .swiper-button-prev",
      },

      breakpoints: {
        320: {
          slidesPerView: 2,
        },
        640: {
          slidesPerView: 3,
        },
        768: {
          slidesPerView: 4,
        },
        1024: {
          slidesPerView: 5,
        },
        1280: {
          slidesPerView: 6,
        },
      },
    });
  });
/* Headphones */

/* Car Accessories */
const carAccessories = document.getElementById("carAccessories");

fetch("http://localhost:3000/carAccessories")
  .then((res) => res.json())
  .then((data) => {
    data.forEach((item) => {
      carAccessories.innerHTML += `
        <div class="swiper-slide">

          <div class="border border-gray-200 rounded-xl p-3 bg-white">

            <img
              src="${item.image}"
              alt="${item.title}"
              class="w-full h-40 object-contain"
            >

            <h3 class="mt-3 text-sm h-12 overflow-hidden">
              ${item.title}
            </h3>

            <div class="flex justify-between items-center mt-3">

              <span class="bg-red-500 text-white text-xs px-2 py-1 rounded">
                ${item.discount}%
              </span>

              <span class="font-bold text-sm">
                ${item.price.toLocaleString()} تومان
              </span>

            </div>

            <p class="text-gray-400 line-through text-sm mt-2">
              ${item.oldPrice.toLocaleString()} تومان
            </p>

          </div>

        </div>
      `;
    });

    new Swiper(".carAccessoriesSwiper", {
      slidesPerView: 6,
      spaceBetween: 15,

      navigation: {
        nextEl: ".carAccessoriesSwiper .swiper-button-next",
        prevEl: ".carAccessoriesSwiper .swiper-button-prev",
      },

      breakpoints: {
        320: {
          slidesPerView: 2,
        },
        640: {
          slidesPerView: 3,
        },
        768: {
          slidesPerView: 4,
        },
        1024: {
          slidesPerView: 5,
        },
        1280: {
          slidesPerView: 6,
        },
      },
    });
  });
/* Car Accessories */

/* Camp Accessories */
const campingAccessories = document.getElementById("campingAccessories");

fetch("http://localhost:3000/campingAccessories")
  .then((res) => res.json())
  .then((data) => {
    data.forEach((item) => {
      campingAccessories.innerHTML += `
        <div class="swiper-slide">

          <div class="border border-gray-200 rounded-xl p-3 bg-white">

            <img
              src="${item.image}"
              alt="${item.title}"
              class="w-full h-40 object-contain"
            >

            <h3 class="mt-3 text-sm h-12 overflow-hidden">
              ${item.title}
            </h3>

            <div class="flex justify-between items-center mt-3">

              <span class="bg-red-500 text-white text-xs px-2 py-1 rounded">
                ${item.discount}%
              </span>

              <span class="font-bold text-sm">
                ${item.price.toLocaleString()} تومان
              </span>

            </div>

            <p class="text-gray-400 line-through text-sm mt-2">
              ${item.oldPrice.toLocaleString()} تومان
            </p>

          </div>

        </div>
      `;
    });

    new Swiper(".campingAccessoriesSwiper", {
      slidesPerView: 6,
      spaceBetween: 15,

      navigation: {
        nextEl: ".campingAccessoriesSwiper .swiper-button-next",
        prevEl: ".campingAccessoriesSwiper .swiper-button-prev",
      },

      breakpoints: {
        320: {
          slidesPerView: 2,
        },
        640: {
          slidesPerView: 3,
        },
        768: {
          slidesPerView: 4,
        },
        1024: {
          slidesPerView: 5,
        },
        1280: {
          slidesPerView: 6,
        },
      },
    });
  });
/* Camp Accessories */

/* Fans slider */
const fans = document.getElementById("fans");

fetch("http://localhost:3000/fans")
  .then((res) => res.json())
  .then((data) => {
    data.forEach((item) => {
      fans.innerHTML += `
        <div class="swiper-slide">

          <div class="border border-gray-200 rounded-xl p-3 bg-white">

            <img
              src="${item.image}"
              alt="${item.title}"
              class="w-full h-40 object-contain"
            >

            <h3 class="mt-3 text-sm h-12 overflow-hidden">
              ${item.title}
            </h3>

            <div class="flex justify-between items-center mt-3">

              <span class="bg-red-500 text-white text-xs px-2 py-1 rounded">
                ${item.discount}%
              </span>

              <span class="font-bold text-sm">
                ${item.price.toLocaleString()} تومان
              </span>

            </div>

            <p class="text-gray-400 line-through text-sm mt-2">
              ${item.oldPrice.toLocaleString()} تومان
            </p>

          </div>

        </div>
      `;
    });

    new Swiper(".fansSwiper", {
      slidesPerView: 6,
      spaceBetween: 15,

      navigation: {
        nextEl: ".fansSwiper .swiper-button-next",
        prevEl: ".fansSwiper .swiper-button-prev",
      },

      breakpoints: {
        320: {
          slidesPerView: 2,
        },
        640: {
          slidesPerView: 3,
        },
        768: {
          slidesPerView: 4,
        },
        1024: {
          slidesPerView: 5,
        },
        1280: {
          slidesPerView: 6,
        },
      },
    });
  });
/* Fans slider */

/* کرم آبرسان و مرطوب‌کننده */
const moisturizers = document.getElementById("moisturizers");

fetch("http://localhost:3000/moisturizers")
  .then((res) => res.json())
  .then((data) => {
    data.forEach((item) => {
      moisturizers.innerHTML += `
        <div class="swiper-slide">

          <div class="border border-gray-200 rounded-xl p-3 bg-white">

            <img
              src="${item.image}"
              alt="${item.title}"
              class="w-full h-40 object-contain"
            >

            <h3 class="mt-3 text-sm h-12 overflow-hidden">
              ${item.title}
            </h3>

            <div class="flex justify-between items-center mt-3">

              <span class="bg-red-500 text-white text-xs px-2 py-1 rounded">
                ${item.discount}%
              </span>

              <span class="font-bold text-sm">
                ${item.price.toLocaleString()} تومان
              </span>

            </div>

            <p class="text-gray-400 line-through text-sm mt-2">
              ${item.oldPrice.toLocaleString()} تومان
            </p>

          </div>

        </div>
      `;
    });

    new Swiper(".moisturizersSwiper", {
      slidesPerView: 6,
      spaceBetween: 15,

      navigation: {
        nextEl: ".moisturizersSwiper .swiper-button-next",
        prevEl: ".moisturizersSwiper .swiper-button-prev",
      },

      breakpoints: {
        320: {
          slidesPerView: 2,
        },
        640: {
          slidesPerView: 3,
        },
        768: {
          slidesPerView: 4,
        },
        1024: {
          slidesPerView: 5,
        },
        1280: {
          slidesPerView: 6,
        },
      },
    });
  });
/* کرم آبرسان و مرطوب‌کننده */

/* Footer Bradns */
const footerBrands = document.getElementById("footerBrands");

fetch("http://localhost:3000/footerBrands")
  .then((res) => res.json())
  .then((data) => {
    footerBrands.innerHTML = "";

    data.forEach((item) => {
      footerBrands.innerHTML += `
        <a
          href="#"
          class="h-20 border-l border-b border-gray-200 flex items-center justify-center hover:bg-gray-50 duration-200"
        >
          <img
            src="${item.image}"
            alt=""
            class="max-h-8 max-w-[120px] object-contain"
          >
        </a>
      `;
    });
  })
  .catch((err) => console.log(err));
/* Footer Brands */
