function sendMsg(){
  let box=document.getElementById('messages');
  let m=document.getElementById('msg').value;
  if(!m) return;
  box.innerHTML += "<div class='msg'>"+m+"</div>";
  document.getElementById('msg').value="";
  box.scrollTop = box.scrollHeight;
}
