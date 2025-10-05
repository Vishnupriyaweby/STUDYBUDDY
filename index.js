
const modal = document.getElementById("loginModal");
const closeBtn = document.querySelectorAll('.close');
const loginForm = document.getElementById("loginForm");
const singup=document.getElementById("singup");
const modal2=document.getElementById("singupmodel")

setTimeout(() => {
  modal.style.display = "block";
}, 100);

closeBtn.forEach(btn=>{
btn.onclick = () => {
  modal.style.display = "none";
  modal2.style.display = "none";}
});


window.onclick = (event) => {
  if (event.target == modal) {
  modal.style.display = "none";
  }
   else if(event.target == modal2){
     modal2.style.display = "none";
   }
};


loginForm.addEventListener("submit", (e) => {
  e.preventDefault(); // prevent actual form submission
  alert("Login successful!"); // Replace with real login logic
  modal.style.display = "none";
});

singup.onclick=()=>{
  modal2.style.display="block";
   modal.style.display = "none";

}