// ================================
// MOUSE EVENTS
// ================================

// click - elementni bir marta bosganingda ishlaydi
const btnClick = document.getElementById("btn-click");
btnClick.addEventListener("click", () => {
  btnClick.style.backgroundColor = "black";
  btnClick.style.color = "#fff";
  console.log("Clicked");
});

// dblclick - elementni ikki marta tez bosganingda ishlaydi
const btnDblclick = document.getElementById("btn-dblclick");
btnDblclick.addEventListener("dblclick", () => {
  btnDblclick.style.backgroundColor = "black";
  btnDblclick.style.color = "#fff";
  console.log("Double Click");
});

// mousedown - sichqoncha tugmasini bosgan zahoting ishlaydi (qo'yib yuborishdan oldin)
const btnMousedown = document.getElementById("btn-mousedown");
btnMousedown.addEventListener("mousedown", () => {
  btnMousedown.style.backgroundColor = "black";
  btnMousedown.style.color = "#fff";
  console.log("Mouse Down");
});

// mouseup - bosilgan sichqoncha tugmasini qo'yib yuborganingda ishlaydi
const btnMouseup = document.getElementById("btn-mouseup");
btnMouseup.addEventListener("mouseup", () => {
  btnMouseup.style.backgroundColor = "black";
  btnMouseup.style.color = "#fff";
  console.log("Mouse Up");
});

// mousemove - sichqonchani element ustida harakatlantirganda ishlaydi
const btnMousemove = document.getElementById("btn-mousemove");
btnMousemove.addEventListener("mousemove", (e) => {
  console.log("X:", e.x, "Y:", e.y);
});

// mouseenter - sichqoncha kursor elementning ichiga kirganida ishlaydi
const btnMouseenter = document.getElementById("btn-mouseenter");
btnMouseenter.addEventListener("mouseenter", () => {
  console.log("Elementga kirdingiz");
});

// mouseleave - sichqoncha kursor elementdan chiqib ketganida ishlaydi
const btnMouseleave = document.getElementById("btn-mouseleave");
btnMouseleave.addEventListener("mouseleave", () => {
  console.log("Elementdan chiqdingiz");
});

// mouseover - sichqoncha element yoki uning ichidagi elementlar ustiga kelganida ishlaydi
const btnMouseover = document.getElementById("btn-mouseover");
btnMouseover.addEventListener("mouseover", () => {
  console.log("Ustiga keldi");
});

// mouseout - sichqoncha element yoki uning ichidagi elementlardan chiqib ketganida ishlaydi
const btnMouseout = document.getElementById("btn-mouseout");
btnMouseout.addEventListener("mouseout", () => {
  console.log("Ustidan chiqdi");
});

// contextmenu - sichqonchaning o'ng tugmasini bosganingda ishlaydi
const btnContextmenu = document.getElementById("btn-contextmenu");
btnContextmenu.addEventListener("contextmenu", (e) => {
  e.preventDefault(); // brauzerning o'z menyusi chiqmasligi uchun
  console.log("Right click");
});

// ================================
// KEYBOARD EVENTS
// ================================

// keydown - klaviaturadagi tugmani bosgan zahoting ishlaydi
const kbKeydown = document.getElementById("kb-keydown");
kbKeydown.addEventListener("keydown", (e) => {
  console.log("Bosildi:", e.key);
});

// keyup - bosgan tugmani qo'yib yuborganingda ishlaydi
const kbKeyup = document.getElementById("kb-keyup");
kbKeyup.addEventListener("keyup", (e) => {
  console.log("Qo'yib yuborildi:", e.key);
});

// ================================
// FORM EVENTS
// ================================

// submit - forma yuborilganida ishlaydi (Enter yoki Send tugmasi)
const frmSubmit = document.getElementById("frm-submit");
const frmName = document.getElementById("frm-name");
frmSubmit.addEventListener("submit", (e) => {
  e.preventDefault(); // sahifa yangilanib ketmasligi uchun
  console.log("Yuborildi:", frmName.value);
});

// input - inputga har bir harf yozilganida ishlaydi (real-time)
const frmInput = document.getElementById("frm-input");
frmInput.addEventListener("input", () => {
  console.log("Qiymat:", frmInput.value);
});

// change - inputdagi qiymat o'zgarib, fokus ketganida ishlaydi
const frmChange = document.getElementById("frm-change");
frmChange.addEventListener("change", () => {
  console.log("O'zgardi:", frmChange.value);
});

// focus - input aktiv holatga kelganida (unga bosganingda) ishlaydi
const frmFocus = document.getElementById("frm-focus");
frmFocus.addEventListener("focus", () => {
  frmFocus.style.border = "2px solid blue";
  console.log("Input aktiv");
});

// blur - inputdan boshqa joyga o'tganingda (fokus ketganida) ishlaydi
const frmBlur = document.getElementById("frm-blur");
frmBlur.addEventListener("blur", () => {
  frmBlur.style.border = "2px solid red";
  console.log("Inputdan chiqdi");
});

// reset - formadagi reset tugmasi bosilganida barcha maydonlarni tozalaydi
const frmReset = document.getElementById("frm-reset");
frmReset.addEventListener("reset", () => {
  console.log("Reset bo'ldi");
});

// mashq - ism kiritib yuborilganda sarlavhaga chiqaradi
const frmMashq = document.getElementById("frm-mashq");
const mashqIsm = document.getElementById("mashq-ism");
const mashqTitle = document.getElementById("mashq-title");
frmMashq.addEventListener("submit", (e) => {
  e.preventDefault();
  if (mashqIsm.value.trim() === "") {
    console.log("Input bo'm-bo'sh!");
  } else {
    mashqTitle.textContent = mashqIsm.value;
  }
});

// ================================
// WINDOW EVENTS
// ================================

// load - sahifa va barcha resurslar (rasm, css, js) to'liq yuklanganida ishlaydi
window.addEventListener("load", () => {
  document.getElementById("win-title").textContent = "Sahifa yuklandi ✅";
});

// resize - brauzer oynasining o'lchami o'zgartirilganida ishlaydi
window.addEventListener("resize", () => {
  console.log("Kenglik:", window.innerWidth, "Balandlik:", window.innerHeight);
});

// scroll - sahifa yuqori-pastga aylantirilganida ishlaydi
// window.addEventListener("scroll", () => {
//   console.log(window.scrollY);
// });

// beforeunload - foydalanuvchi sahifani yopmoqchi yoki boshqa sahifaga o'tmoqchi bo'lganida ishlaydi
// window.addEventListener("beforeunload", (e) => {
//   e.preventDefault();
// });

// online - internet ulanishi qayta tiklanganda ishlaydi
window.addEventListener("online", () => {
  alert("Internet qaytdi ✅");
});

// offline - internet ulanishi uzilganida ishlaydi
window.addEventListener("offline", () => {
  alert("Internet uzildi ❌");
});

// ================================
// CLIPBOARD EVENTS
// ================================

// copy - matn nusxalanganida (Ctrl+C) ishlaydi
const clipText = document.getElementById("clip-text");
clipText.addEventListener("copy", () => {
  console.log("Matn nusxalandi");
});

// cut - matn kesib olinganida (Ctrl+X) ishlaydi
const clipCut = document.getElementById("clip-cut");
clipCut.addEventListener("cut", () => {
  console.log("Matn kesib olindi");
});

// paste - matn joylashtirilganida (Ctrl+V) ishlaydi
const clipPaste = document.getElementById("clip-paste");
clipPaste.addEventListener("paste", (e) => {
  e.preventDefault(); // joylashtirishni bloklaydi
  alert("Paste mumkin emas!");
});

// ================================
// DRAG & DROP EVENTS
// ================================

const dragItem = document.getElementById("drag-item");
const dragDropzone = document.getElementById("drag-dropzone");

// dragstart - elementni sudrab tortishni boshlaganingda ishlaydi
dragItem.addEventListener("dragstart", () => {
  console.log("Drag boshlandi");
});

// dragend - sudrab tortishni tugatganingda (qo'yib yuborganingda) ishlaydi
dragItem.addEventListener("dragend", () => {
  console.log("Drag tugadi");
});

// dragover - sudralayotgan element maqsad zona ustida turganda doimiy ishlaydi
dragDropzone.addEventListener("dragover", (e) => {
  e.preventDefault(); // bu bo'lmasa drop ishlamaydi!
  console.log("Zona ustida sudralyapti");
});

// drop - sudralayotgan element maqsad zonaga tashlab qo'yilganida ishlaydi
dragDropzone.addEventListener("drop", () => {
  console.log("Tashlab qo'yildi ✅");
  dragDropzone.textContent = "Tushdi! ✅";
});

// ================================
// ANIMATION EVENTS
// ================================

const animBox = document.getElementById("anim-box");
const animStartBtn = document.getElementById("anim-start-btn");
const animStopBtn = document.getElementById("anim-stop-btn");

// animationstart - CSS animatsiyasi boshlanganida ishlaydi
animBox.addEventListener("animationstart", (e) => {
  console.log("Animatsiya boshlandi | nom:", e.animationName);
});

// animationend - CSS animatsiyasi to'liq tugaganida ishlaydi
animBox.addEventListener("animationend", (e) => {
  console.log("Animatsiya tugadi | vaqt:", e.elapsedTime + "s");
});

// animationiteration - takrorlanadigan animatsiya har bir marta tugab qayta boshlanganida ishlaydi
animBox.addEventListener("animationiteration", (e) => {
  console.log("Yana bir marta takrorlandi | vaqt:", e.elapsedTime + "s");
});

// animationcancel - animatsiya o'rtasida bekor qilinganida ishlaydi (masalan display:none bo'lsa)
animBox.addEventListener("animationcancel", (e) => {
  console.log("Animatsiya bekor qilindi! | nom:", e.animationName);
});

animStartBtn.addEventListener("click", () => {
  animBox.classList.remove("do-anim");
  void animBox.offsetWidth; // animatsiyani reset qilish uchun
  animBox.classList.add("do-anim");
});

animStopBtn.addEventListener("click", () => {
  animBox.style.display = "none"; // animationcancel ni ishga tushiradi
  setTimeout(() => {
    animBox.style.display = "";
    animBox.classList.remove("do-anim");
  }, 30);
});
