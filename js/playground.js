function generate(){

let prompt=document.getElementById("promptInput").value
let output=document.getElementById("output")

if(prompt==""){
output.innerHTML="Please enter a prompt."
return
}

output.innerHTML="Example AI response for: <b>"+prompt+"</b>"

}
