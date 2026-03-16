let nameSave = document.getElementById("ipName");
let button = document.getElementById("sa");
let pass = document.getElementById("greeting");

const display = () => {

    let save = nameSave.value;

    localStorage.setItem("userName" , save);
    let user = localStorage.getItem("userName");
    pass.innerHTML = `
        <p>Xin chào, ${user}</p>
        `;
    nameSave.value = "";
}

button.addEventListener("click", display);