// const toggleBtn = document.getElementById("themeTogggle");

// //load saved theme

// const savedTheme = localStorage.getItem("theme");
// if(savedTheme === "dark"){
//     document.body.classList.add("dark");
// }

// //Toggle theme on button click

// toggleBtn.addEventListener("click", () => {
//     document.body.classList.toggle("dark");

//     if(document.body.classList.contains("dark")){
//         localStorage.setItem("theme", "dark");
//     }else{
//         localStorage.setItem("theme", "light");
//     }
// });

document.addEventListener("DOMContentLoaded", () => {
    const toggleBtn = document.getElementById("themeToggle");

    const savedTheme = localStorage.getItem("theme");
    if(savedTheme === "dark"){
        document.body.classList.add("dark");
    }

    toggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark") 
        
        if(document.body.classList.contains("dark")){
            localStorage.setItem("theme", "dark");
        }else{
            localStorage.setItem("theme", "light");
        }
    });
});