export function cartpage() {
  document.querySelector('#app').innerHTML = `
  <h1 class="text-3xl font-bold text-slate-900">ตะกร้าสินค้า — ผัดกะเพราอันดับ 1</h1>
  <p class="mt-2 text-slate-600">ตรวจสอบรายการผัดกะเพราและท็อปปิ้งก่อนสั่งซื้อ</p>
  <a href="/admin"
  class="mt-6 inline-block rounded-lg
  bg-red-700 px-6 py-3 text-white hover:bg-red-800">
  ไปหน้าแอดมิน
  </a>
  `
}