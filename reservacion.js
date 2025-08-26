let openmodal =  document.getElementById('openmodal');
let modal = document.getElementById('modal_container');
let closemodal = document.getElementById('close');



openmodal.onclick = function(){
  modal.style.visibility = "visible";
}

closemodal.onclick = function(){
  modal.style.visibility = "hidden";
}