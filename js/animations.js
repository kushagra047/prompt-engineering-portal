window.onload=function(){

let cards=document.querySelectorAll(".card")

cards.forEach(el=>{

el.style.transform="translateY(20px)"
el.style.opacity="0"

setTimeout(()=>{

el.style.transition="1s"
el.style.transform="translateY(0)"
el.style.opacity="1"

},300)

})

}
