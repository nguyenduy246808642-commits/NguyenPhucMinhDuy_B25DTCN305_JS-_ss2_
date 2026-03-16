//setItem: Tạo key và value
localStorage.setItem("name","Duy to con");

//getItem: Lấyy value của key
let nameBy = localStorage.getItem("name");
console.log(nameBy);

//removeItem: Xoa theo key
// localStorage.removeItem("name");

//.clear: xoa het tat ca
// localStorage.clear();

// cach luu gia tri la mang hoac object len localStorage

//kieu du lieu jason

//JSON.stringify: chuyen mang or object ve dang JASON
let todo = [    
    {id: 0, name: "choi game", statuss: true},
    {id: 1, name: "Xem phim", statuss:false},
];
localStorage.setItem("listTodo", JSON.stringify(todo));

//JASON.parse : chuyen JASON ve kieu du lieu mang hoac object
let data = JSON.parse(localStorage.getItem("listTodo"));
console.log(data);


