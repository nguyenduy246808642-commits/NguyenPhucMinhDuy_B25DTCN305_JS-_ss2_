let nameInput = document.getElementById("name");
let ageInput = document.getElementById("age");
let button = document.getElementById("saveBtn");
let result = document.getElementById("result");

let savedData = localStorage.getItem("myProfile");

if(savedData){
    let profile = JSON.parse(savedData);
    result.textContent = "Tên: " + profile.name + " | Tuổi: " + profile.age;
}else{
    result.textContent = "Chưa có thông tin cá nhân";
}

button.addEventListener("click", function(){

    let name = nameInput.value;
    let age = ageInput.value;

    let profile = {
        name: name,
        age: age
    };

    localStorage.setItem("myProfile", JSON.stringify(profile));
    result.textContent = "Tên: " + name + " | Tuổi: " + age;

});