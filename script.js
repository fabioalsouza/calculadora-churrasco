function calcular(){
    let numPessoas = Number (document.getElementById("numPessoas").value)
    let kg = (numPessoas * 0.4) + " KG"
    document.getElementById("Resultado").innerText = "Quantidade de carne necessária: " + kg
}