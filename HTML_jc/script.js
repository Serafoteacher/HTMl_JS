const form = document.getElementById("form-media");

const resultado = document.getElementById("resultado");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const n1 = Number(document.getElementById("nota1").value);
    const n2 = Number(document.getElementById("nota2").value);

    const media = (n1*0.3 +n2*.7);

    resultado.textContent = "resultado: " + media.toFixed(1)
})     