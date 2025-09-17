let ser = document.querySelectorAll(".services .box");
let cli = document.querySelectorAll(".client .box");

let arr1 = Array.from(ser);
let arr2 = Array.from(cli);

arr1.forEach(function (e, i) {
  e.style.cssText = ` z-index: ${i}; position : sticky ; top : 30px ;`;
});
arr2.forEach(function (e, i) {
  e.style.cssText = ` z-index: ${i}; position : sticky ; top : 30px ;`;
});
