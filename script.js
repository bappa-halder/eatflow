document.querySelectorAll(".fav").forEach(btn =>{
    btn.onclick = () => btn.classList.toggle("active");
});