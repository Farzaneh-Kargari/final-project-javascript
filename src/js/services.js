const servicesContainer = document.getElementById("services");

fetch("http://localhost:3000/services")
  .then((res) => res.json())
  .then((data) => {
    data.forEach((item) => {
      servicesContainer.innerHTML += `
        <a
          href="${item.link}"
          class="w-24 flex flex-col items-center gap-2"
        >

          <img
            src="${item.icon}"
            class="w-14 h-14 object-contain"
            alt="${item.title}"
          >

          <span class="text-xs text-center leading-5 text-gray-700">
            ${item.title}
          </span>

        </a>
      `;
    });
  });
const cardsContainer = document.getElementById("cards");

fetch("http://localhost:3000/cards")
  .then((res) => res.json())
  .then((data) => {
    data.forEach((item) => {
      cardsContainer.innerHTML += `
        <a
          href="${item.link}"
          class="bg-white border border-gray-200 rounded-2xl p-4 flex justify-between items-start hover:shadow-sm transition"
        >
          <div>
            <h3 class="font-semibold text-sm text-gray-800">
              ${item.title}
            </h3>

            ${
              item.description
                ? `<p class="text-xs text-gray-500 mt-2 leading-5">${item.description}</p>`
                : ""
            }
          </div>

          <img
            src="${item.icon}"
            alt="${item.title}"
            class="w-12 h-12 object-contain"
          >
        </a>
      `;
    });
  });
