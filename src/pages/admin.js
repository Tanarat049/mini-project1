export function adminpage() {
  document.querySelector('#app').innerHTML = `
  <h1 class="text-3xl font-bold">หน้าแอดมิน — จัดการร้านกะเพราอันดับ 1</h1>
  <p class="mt-2 text-slate-600">เพิ่ม ลบ แก้ไขเมนูกะเพรา และจัดการออเดอร์ลูกค้า</p>
  <a href="/"
  class="mt-6 inline-block rounded-lg
  bg-sky-700 px-6 py-3 text-white">
  กลับหน้าแรก
  </a>
  `
}