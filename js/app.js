// Mouse Events

// click - bu bir marta bosilganda ishlaydi
const click = document.getElementById("click");

click.style.padding = "20px 50px";
click.style.borderRadius = "10px";
click.style.border = "1px solid red";
click.style.cursor = "pointer";
click.style.marginBottom = "20px";

click.addEventListener("click", () => {
  click.style.backgroundColor = "black";
  click.style.border = "1px solid blue";
  click.style.color = "#fff";
  console.log("Clicked");
});
// dblclick - bu ikki marta bosilganda ishlaydi
const dblclick = document.getElementById("dblclick");
dblclick.style.padding = "20px 50px";
dblclick.style.borderRadius = "10px";
dblclick.style.border = "1px solid red";
dblclick.style.cursor = "pointer";
dblclick.style.marginBottom = "20px";

dblclick.addEventListener("dblclick", () => {
  dblclick.style.backgroundColor = "black";
  dblclick.style.border = "1px solid blue";
  dblclick.style.color = "#fff";
  console.log("Double Click");
});
// mousedown - bosilgandayoq ishlaydi
const mouseDown = document.getElementById("mouseDown");

mouseDown.style.padding = "20px 50px";
mouseDown.style.borderRadius = "10px";
mouseDown.style.border = "1px solid red";
mouseDown.style.cursor = "pointer";
mouseDown.style.marginBottom = "20px";

mouseDown.addEventListener("mousedown", () => {
  mouseDown.style.backgroundColor = "black";
  mouseDown.style.border = "1px solid blue";
  mouseDown.style.color = "#fff";
  console.log("Clicked Mouse Down");
});
// mouseup - qo'yib yuborsang ishlaydi
const mouseUp = document.getElementById("mouseUp");

mouseUp.style.padding = "20px 50px";
mouseUp.style.borderRadius = "10px";
mouseUp.style.border = "1px solid red";
mouseUp.style.cursor = "pointer";
mouseUp.style.marginBottom = "20px";

mouseUp.addEventListener("mouseup", () => {
  mouseUp.style.backgroundColor = "black";
  mouseUp.style.border = "1px solid blue";
  mouseUp.style.color = "#fff";
  console.log("Clicked Mouse up");
});
// mousemove - mouse harakatlanganda ishlaydi
const mouseMove = document.getElementById("mouseMove");

mouseMove.style.padding = "20px 50px";
mouseMove.style.borderRadius = "10px";
mouseMove.style.border = "1px solid red";
mouseMove.style.cursor = "pointer";
mouseMove.style.marginBottom = "20px";

mouseMove.addEventListener("mousemove", (e) => {
  mouseMove.style.backgroundColor = "black";
  mouseMove.style.border = "1px solid blue";
  mouseMove.style.color = "#fff";

  console.log(e.x, e.y);
});
// mouseenter - mouse element ichiga kirganda ishlaydi
const mouseEnter = document.getElementById("mouseEnter");

mouseEnter.style.padding = "20px 50px";
mouseEnter.style.borderRadius = "10px";
mouseEnter.style.border = "1px solid red";
mouseEnter.style.cursor = "pointer";
mouseEnter.style.marginBottom = "20px";

mouseEnter.addEventListener("mouseenter", () => {
  console.log("btn ichiga kirdingiz");
});
// mouseleave - mouse elementdan chiqqanda ishlaydi
const mouseLeave = document.getElementById("mouseLeave");
mouseLeave.style.padding = "20px 50px";
mouseLeave.style.borderRadius = "10px";
mouseLeave.style.border = "1px solid red";
mouseLeave.style.cursor = "pointer";
mouseLeave.style.marginBottom = "20px";

mouseLeave.addEventListener("mouseleave", () => {
  console.log("btn ichidan chiqdingiz");
});
// mouseover - mouse elementni ustiga kelganda ishlaydi
const mouseOver = document.getElementById("mouseOver");
mouseOver.style.padding = "20px 50px";
mouseOver.style.borderRadius = "10px";
mouseOver.style.border = "1px solid red";
mouseOver.style.cursor = "pointer";
mouseOver.style.marginBottom = "20px";

mouseOver.addEventListener("mouseover", () => {
  console.log("ustiga keldi");
});
// mouseout - mouse element ustidan chiqib ketganda ishlaydi
const mouseOut = document.getElementById("mouseOut");
mouseOut.style.padding = "20px 50px";
mouseOut.style.borderRadius = "10px";
mouseOut.style.border = "1px solid red";
mouseOut.style.cursor = "pointer";
mouseOut.style.marginBottom = "20px";

mouseOut.addEventListener("mouseout", () => {
  console.log("ustiga chiqdingiz");
});
// contextmenu - right click bosilganda
const contextMenu = document.getElementById("contextMenu");
contextMenu.style.padding = "20px 50px";
contextMenu.style.borderRadius = "10px";
contextMenu.style.border = "1px solid red";
contextMenu.style.cursor = "pointer";
contextMenu.style.marginBottom = "20px";

contextMenu.addEventListener("contextmenu", (e) => {
  e.preventDefault();
  console.log("right click");
});

// Keyboard events

// keydown - keyboard bosilganda islaydi
const inp = document.getElementById("inp");

inp.addEventListener("keydown", (e) => {
  console.log("Bosildi:", e.key);
});

// keyup - bosib turib qo'yib yuborganingda ishlaydi
const inp2 = document.getElementById("inp2");
inp2.addEventListener("keyup", (e) => {
  console.log("Qo'yib yuborildi:", e.key);
});

// form

// submit - yozib bolib enterni bossang ishlaydi
const form = document.getElementById("form");
const name = document.getElementById("name");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  console.log(name.value);
});

// input - har bir harf bosilganda qoshib ketaveradi
const inp3 = document.getElementById("inp3");

inp3.addEventListener("input", () => {
  console.log(inp3.value);
});

// change - mouse inputga kirib ishni qilib bolganidan keyin parentga otsa ishlaydi
const inp4 = document.getElementById("inp4");

inp4.addEventListener("change", () => {
  console.log("O'zgardi");
});

// focus - input aktib bolib turganda ishlaydi
const inp5 = document.getElementById("inp5");

inp5.addEventListener("focus", () => {
  console.log("Input active");
  inp5.style.border = "2px solid blue";
});

// blur - inputdan chiqilganda

const inp6 = document.getElementById("inp6");

inp6.addEventListener("blur", () => {
  console.log("Inputdan chiqdi");
  inp6.style.border = "2px solid red";
});

// reset - form reset bolganda ishlaydi
const form2 = document.getElementById("form2");

form2.addEventListener("reset", () => {
  console.log("Reset bo'ldi");
});

// misol
const form3 = document.getElementById("form3");
const ismInput = document.getElementById("ism");
const title = document.getElementById("title");

form3.addEventListener("submit", (e) => {
  e.preventDefault();
  if (ismInput.value.trim() === "") {
    console.log("Input bo'm bosh");
  } else {
    title.textContent = ismInput.value;
  }
});

// Window

// load - site to'liq yuklab olingandan song ishlaydi
window.addEventListener("load", () => {
  document.getElementById("title2").textContent = "Sahifa yuklandi";
});

// resize - ekran o'lchamini o'zgartirilganda ishlaydi

window.addEventListener("resize", () => {
  console.log(window.innerWidth);
  console.log(window.innerHeight);
});

// scroll - sahifani scroll qilayotganda ishlaydi
// window.addEventListener("scroll", () => {
//   console.log(window.scrollY);
// });

// beforeunload - sahifadan chiqayotganda ishlaydi
// window.addEventListener("beforeunload", (e) => {
//   e.preventDefault();
// });

// online, offline - internet bor yoki yo'qligini tekshiradi

window.addEventListener("online", () => {
  alert("Internet qaytdi");
});

window.addEventListener("offline", () => {
  alert("Internet uzildi");
});

// clipboard

// copy
const text = document.getElementById("text");

text.addEventListener("copy", () => {
  console.log("Matn copy qilindi");
});

// cut
const input = document.getElementById("input");

input.addEventListener("cut", () => {
  console.log("Text cut qilindi");
});

// paste
const inpt = document.getElementById("inpt");
inpt.addEventListener("paste", (e) => {
  e.preventDefault();

  alert("Paste mumkin emas");
});

// drag

const box = document.getElementById("box");

// dragstart - sudrash boshlanganda ishlaydi
box.addEventListener("dragstart", () => {
  console.log("Drag boshlandi");
});

// dragend - sudrash tugaganda ishlaydi
box.addEventListener("dragend", () => {
  console.log("Drag tugadi");
});

// dragover - element sudralib turganda ishlaydi

const box = document.getElementsByClassName("box");
box.addEventListener("animationstart", (e) => {
  console.log("Animatsiya boshlandi!");
});
// hi