let nameInput = document.getElementById("name");
let ageInput = document.getElementById("age");

let saveBtn = document.getElementById("saveBtn");
let deleteBtn = document.getElementById("deleteBtn");

let result = document.getElementById("result");

let savedData = localStorage.getItem("myProfile");

if(savedData){
    let profile = JSON.parse(savedData);
    result.textContent = "Tên: " + profile.name + " | Tuổi: " + profile.age;
}else{
    result.textContent = "Chưa có thông tin cá nhân";
}

saveBtn.addEventListener("click", function(){

    let name = nameInput.value;
    let age = ageInput.value;

    let profile = {
        name: name,
        age: age
    };

    localStorage.setItem("myProfile", JSON.stringify(profile));

    result.textContent = "Tên: " + name + " | Tuổi: " + age;

});

deleteBtn.addEventListener("click", function(){

    localStorage.removeItem("myProfile");

    result.textContent = "Chưa có thông tin cá nhân";

});