let cardList = document.getElementById("cardList");

async function fetchData() {
  let fetchResponse = await fetch(
    "https://69b7c7a7ffbcd02860962418.mockapi.io/product",
  );
  let fetchJson = await fetchResponse.json();
cardList.innerHTML = ""
  console.log(fetchJson);
  fetchJson.slice(0,6).map((item) => {
    cardList.innerHTML += `

<li
            class="bg-white flex flex-col rounded-md border border-slate-200 shadow-sm relative dark:bg-neutral-800 dark:border-neutral-700">

            <a href="#"
               class="rounded-md block overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
               <img src="${item.productImage}" alt="${item.productName}"
                  class="w-full aspect-[18/24] object-cover object-top" />

               <div class="p-4">
                  <h3 class="text-sm md:text-base font-semibold text-slate-900 line-clamp-2 dark:text-slate-50">
                    ${item.productName}
                  </h3>
                  <p class="text-base mt-2 font-semibold text-slate-700 dark:text-slate-300">
                     $ ${item.productPrice}
                  </p>
               </div>
            </a>

            <div class="p-4 pt-0">
               <button type="button" aria-label="Add Lexicon Luxe to cart"
                  class="w-full cursor-pointer text-sm px-3.5 py-2 font-semibold rounded-md bg-blue-600 hover:bg-blue-700 text-white border border-blue-600 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
                  Add to cart
               </button>
            </div>
         </li>
        `;
  });
}
fetchData();