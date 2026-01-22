var globalCounter = 1;

let itemsContainer = [];

let form = document.querySelector('#itemForm');
form.addEventListener('submit', addItem);

function addItem(e){
    e.preventDefault();
    let name = document.querySelector("#item-name").value;
    let completed = document.querySelector("#item-completed").checked;
    let id = globalCounter++;

    let newItem = {id,name,completed};
    console.log(newItem);
    itemsContainer.push(newItem);
    addItem(newItem);

    
    document.querySelector("#item-name").value = "";
    document.querySelector("#item-completed").checked = false;
    
    displayItem();

}
function addItemLocal(item) {
  const data = JSON.parse(localStorage.getItem("items")) || [];
  data.push(item);
  localStorage.setItem("items", JSON.stringify(data));
}

function displayItem(){
    let displayItems = document.querySelector("#display-items");
    displayItems.innerHTML = ''; 
    for(let i = 0; i < itemsContainer.length; i++){
        displayItems.innerHTML += `<div class="item" id="item-${itemsContainer[i].id}">${itemsContainer[i].name} <input type="checkbox" onchange="deleteItem(${itemsContainer[i].id})"></div>`;
    }
}

function deleteItem(itemId){
    itemsContainer = itemsContainer.filter(item => item.id != itemId);
    displayItem();
}
