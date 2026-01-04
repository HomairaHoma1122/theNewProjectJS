const form = document.getElementById("form");
const btn = document.getElementById("btn");
const adding = document.getElementById("addBtn");
adding.addEventListener("click", (event)=>{
    event.preventDefault;
});
const id = document.getElementById("name").value;
const id2 = document.getElementById("photo").value;
const id3 = document.getElementById("description").value;
btn.addEventListener("click", ()=>{
    form.classList.remove("hidden");
    form.classList.add("flex");
    if(form.classList.contains("flex")){
         form.classList.remove("flex");
    form.classList.add("hidden");
    }
    else{
         form.classList.remove("flex");
    form.classList.add("hidden");
    }
})