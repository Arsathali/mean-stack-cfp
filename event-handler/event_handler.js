
//Basic handler

const btn1 = document.getElementById("btn1");

btn1.onclick = ()=> {console.log("clicked btn1 (onclick)")}


const btn2 = document.getElementById("btn2");

btn2.addEventListener("click",()=>{
    console.log("clicked btn2 (EventListener)");
});

//multiple eventListeners for a element
btn2.addEventListener("click",()=>{
    console.log("Second handler on Button 2");
});

//remove eventListener. for this it needs Name of handler function cant be anonymous
const btn3 = document.getElementById("btn3");

function handlerforB3(){
    console.log("Clicked Btn3");
}

btn3.addEventListener("click",handlerforB3);

setTimeout(()=>{
    btn3.removeEventListener("click",handlerforB3);
    console.log("Removed the btn3 Handler")
},3000);


//Event Object
const btn4 = document.getElementById("btn4");

btn4.addEventListener("click",(event)=>{
    console.log("Event type: ", event.type);
    console.log("Target: ", event.target);
});

//event Bubbling
const parent = document.getElementById("parent");
const child = document.getElementById("child");

parent.addEventListener("click", () => {
  console.log("Parent clicked");
});

child.addEventListener("click", () => {
  console.log("Child clicked");
  
});

//stop propagation of bubbling
child.addEventListener("click", (e) => {
  e.stopPropagation();
  console.log("Child clicked (no bubbling)");
});

//event delegation
const list = document.getElementById("list");

list.addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    console.log("Clicked item:", e.target.textContent);
  }
});


//Prevent default
const form = document.getElementById("form");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  console.log("Form submission prevented");
});


//input event
const input = document.getElementById("inputBox");

input.addEventListener("input", (e) => {
  console.log("Typing:", e.target.value);
});


//keyboard Event
document.addEventListener("keydown",(e)=>{
    console.log("KeyPressed: ",e.code);
})


//Mouse events
const box = document.getElementById("box");

box.addEventListener("mouseenter", () => {
  console.log("Mouse entered box");
});

box.addEventListener("mouseleave", () => {
  console.log("Mouse left box");
});



