


const openBtn = document.querySelector(".open-button")
const sidebar = document.querySelector(".Sidebar")
const close = document.querySelector(".close-btn");

openBtn.addEventListener("click", ()=> {
  sidebar.classList.toggle('show-sidebar')
})

close.addEventListener("click", ()=> {
  sidebar.classList.remove('show-sidebar')
})