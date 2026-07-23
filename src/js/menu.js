console.log("menu.js loaded");

const categoryBox = document.getElementById("categoryBox");
const megaMenu = document.getElementById("megaMenu");
const categoryList = document.getElementById("categoryList");
const subCategory = document.getElementById("subCategory");

let timer;

// ======================
// باز و بسته شدن منو
// ======================

categoryBox.addEventListener("mouseenter", () => {
  clearTimeout(timer);
  megaMenu.classList.remove("hidden");
});

categoryBox.addEventListener("mouseleave", () => {
  timer = setTimeout(() => {
    megaMenu.classList.add("hidden");
  }, 300);
});

// ======================
// دریافت اطلاعات
// ======================

fetch("http://localhost:3000/categories")
  .then((res) => res.json())
  .then((categories) => {
    categoryList.innerHTML = "";

    categories.forEach((category) => {
      categoryList.innerHTML += `
        <div
          dir="rtl"
          class="category-item flex items-center gap-2 px-3 py-3 cursor-pointer hover:bg-white hover:text-red-600 transition-all text-right"
          data-id="${category.id}"
        >
          <svg class="w-5 h-5 shrink-0">
            <use href="${category.icon}"></use>
          </svg>

          <span>${category.title}</span>

        </div>
      `;
    });

    // نمایش اولین دسته
    if (categories.length > 0) {
      showSubCategory(categories[0]);
    }

    // Hover
    document.querySelectorAll(".category-item").forEach((item) => {
      item.addEventListener("mouseenter", () => {
        const id = item.dataset.id;

        const category = categories.find((c) => c.id == id);

        if (category) {
          showSubCategory(category);
        }
      });
    });
  })

  .catch((err) => console.log(err));

// ======================
// ساخت ستون های سمت چپ
// ======================

function showSubCategory(category) {
  subCategory.innerHTML = "";

  // اگر این دسته ستون ندارد
  if (!category.columns || category.columns.length === 0) {
    subCategory.innerHTML = `
      <div class="flex items-center justify-center h-full text-gray-400 text-lg">

          این دسته بندی هنوز تکمیل نشده است.

      </div>
    `;

    return;
  }

  // لینک همه محصولات
  if (category.allProducts) {
    subCategory.innerHTML += `

      <a
        href="${category.allProducts.link}"
        class="text-blue-600 font-bold mb-6 inline-block hover:text-red-600"
      >

        ${category.allProducts.title}

      </a>

    `;
  }

  const grid = document.createElement("div");

  grid.className = "grid gap-8";

  grid.style.gridTemplateColumns = `repeat(${category.columns.length}, minmax(0,1fr))`;

  category.columns.forEach((column) => {
    const columnDiv = document.createElement("div");

    (column.sections || []).forEach((section) => {
      columnDiv.innerHTML += `

        <div dir="rtl" class="mb-8">

          <a
            href="${section.link}"
            class="font-bold text-sm mb-4 block hover:text-red-600"
          >

            ${section.title}

          </a>

          <ul class="space-y-2">

            ${(section.items || [])
              .map(
                (item) => `

              <li>

                <a
                  href="${item.link}"
                  class="text-sm text-gray-500 hover:text-red-600"
                >

                  ${item.title}

                </a>

              </li>

            `,
              )
              .join("")}

          </ul>

        </div>

      `;
    });

    grid.appendChild(columnDiv);
  });

  subCategory.appendChild(grid);
}
