const toggle = document.getElementById("toggle")
const bola = document.getElementById("bola")
const body = document.body

toggle.addEventListener("click", () => {

  bola.classList.toggle("ativo")
  body.classList.toggle("dark")
  toggle.classList.toggle("dark")
  bola.classList.toggle("dark")

  if (body.classList.contains("dark")) {
    bola.textContent = "🌙"
  } else {
    bola.textContent = "☀️"
  }
    
})