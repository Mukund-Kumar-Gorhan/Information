function openModal(type){
  const modal = document.getElementById("modal");
  const content = document.getElementById("modal-content");

  modal.style.display = "flex";

  if(type === "youtube"){
    content.innerHTML = `
      <img src="yt-preview.png" style="width:100%; border-radius:14px;">
    `;
  }

  if(type === "instagram"){
    content.innerHTML = `
      <img src="ig-preview.png" style="width:100%; border-radius:14px;">
    `;
  }

  if(type === "telegram"){
    content.innerHTML = `
      <img src="tg-preview.png" style="width:100%; border-radius:14px;">
    `;
  }
}

function closeModal(){
  document.getElementById("modal").style.display = "none";
}
