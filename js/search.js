const searchBar=document.getElementById("searchBar");

if(searchBar){

searchBar.addEventListener("keyup",function(){

let filter=searchBar.value.toLowerCase()

let links=document.querySelectorAll(".sidebar a")

links.forEach(link=>{

if(link.textContent.toLowerCase().includes(filter))
link.style.display="block"
else
link.style.display="none"

})

})

}
