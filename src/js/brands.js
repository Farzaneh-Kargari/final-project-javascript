const brands = document.getElementById("brands");

fetch("http://localhost:3000/brands")
  .then((res) => res.json())
  .then((data) => {
    data.forEach((item) => {
      brands.innerHTML += `
            <div class="swiper-slide">

                <div class="border border-gray-200 rounded-xl h-36 flex flex-col justify-center items-center">

                    <img src="${item.image}"
                    class="w-16 h-16 object-contain">

                    <p class="mt-3 text-sm">${item.name}</p>

                </div>

            </div>
        `;
    });

    new Swiper(".mySwiper", {
      slidesPerView: 8,
      spaceBetween: 10,
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },

      breakpoints: {
        320: { slidesPerView: 4 },
        640: { slidesPerView: 5 },
        768: { slidesPerView: 7 },
        1024: { slidesPerView: 10 },
        1280: { slidesPerView: 12 },
      },
    });
  });
