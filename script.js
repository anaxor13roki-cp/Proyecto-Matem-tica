function sumar() {
  let n1 = parseFloat(document.getElementById("n1").value);
  let n2 = parseFloat(document.getElementById("n2").value);
  document.getElementById("resSuma").textContent = "Resultado: " + (n1 + n2);
}

function restar() {
  let r1 = parseFloat(document.getElementById("r1").value);
  let r2 = parseFloat(document.getElementById("r2").value);
  document.getElementById("resResta").textContent = "Resultado: " + (r1 - r2);
}

function calcular() {
  let a = parseFloat(document.getElementById("a").value);
  let b = parseFloat(document.getElementById("b").value);
  let op = document.getElementById("op").value;
  let res;

  switch(op) {
    case "+": res = a + b; break;
    case "-": res = a - b; break;
    case "*": res = a * b; break;
    case "/": res = b !== 0 ? a / b : "Error";
      break;
    default: res = "Operador inválido";
  }

  document.getElementById("resCalc").textContent = "Resultado: " + res;
}
document.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("click", () => {
    btn.style.transform = "scale(0.9)";
    setTimeout(() => {
      btn.style.transform = "scale(1)";
    }, 100);
  });
});