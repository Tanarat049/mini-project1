export function productspage() {
  document.querySelector('#app').innerHTML = `
  <h1 class="text-3xl font-bold">เมนูผัดกะเพราอันดับ 1</h1>
  <p class="mt-2 text-slate-600">เลือกเมนูกะเพราจานโปรดของคุณ ผัดสดใหม่ทุกจาน</p>
  <a href="/cart"
  class="mt-6 inline-block rounded-lg
  bg-sky-700 px-6 py-3 text-white">
  ไปหน้าตะกร้าสินค้า
  </a>
  `
}