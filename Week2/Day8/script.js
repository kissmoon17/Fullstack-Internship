const button = document.getElementById("add");
const input = document.getElementById("inn");
const list = document.getElementById("lit");


button.addEventListener("click", ()=> {
    const textInput = input.value;
    const livvv = document.createElement("li");
    livvv.textContent = textInput;
    list.appendChild(livvv);


});




