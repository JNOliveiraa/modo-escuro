const toggle = document.getElementById("toggle")
const bola = document.getElementById("bola")
const body = document.body

const temaSalvo = localStorage.getItem("tema")

if(temaSalvo === "dark") {
  body.classList.add("dark")
  toggle.classList.add("dark")
  bola.classList.add("ativo")
  bola.textContent = "🌙"
} else {
    bola.textContent = "☀️"
}

toggle.addEventListener("click", () => {

  bola.classList.toggle("ativo")
  body.classList.toggle("dark")
  toggle.classList.toggle("dark")
  bola.classList.toggle("light")

  if (body.classList.contains("dark")) {
    bola.textContent = "🌙"
    localStorage.setItem("tema", "dark")
  } else {
    bola.textContent = "☀️"
    localStorage.setItem("tema", "light")
  
  }
    
})