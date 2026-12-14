export function homepage() {
  document.querySelector('#app').innerHTML = `
  <h1 class="text-3xl font-bold text-slate-900">ร้านผัดกะเพราอันดับ 1</h1>
  <p class="mt-2 text-slate-600">ขายแค่กะเพราอย่างเดียว ผัดไฟแรง หอมใบกะเพราแท้</p>
  <a href="/products"
  class="mt-6 inline-block rounded-lg
  bg-red-700 px-6 py-3 text-white hover:bg-red-800">
  ไปหน้าเมนูสินค้า
  </a>
  `
}