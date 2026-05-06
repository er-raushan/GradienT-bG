let btn1 = document.getElementById("btn1");
let btn2 = document.getElementById("btn2");
let copycode = document.getElementById("CopyCode");
let body = document.querySelector("body");

let color1 = "#ff7e5f";
let color2 = "#feb47b";

let randomcolor = () => {
  let hexa = "0123456789abcdef";
  let color = "#";
  for (let x = 0; x < 6; x++) {
    color = color + hexa[Math.floor(Math.random() * 16)];
  }
  return color;
};

let mainwork= ()=>{
    copycode.innerText = `Background: linear-gradient(to right, ${color1}, ${color2})`;
  body.style.background = `linear-gradient(to right, ${color1}, ${color2})`;
  

}

btn1.addEventListener("click", () => {
  color1 = randomcolor();
  btn1.innerText = color1;
  mainwork();
  
});
btn2.addEventListener("click", () => {
  color2 = randomcolor();
  btn2.innerText = color2;
  mainwork();

});

copycode.addEventListener('click',()=>{
    navigator.clipboard.writeText(copycode.innerHTML);
    alert(`Copied ${copycode.innerHTML}`);
})


