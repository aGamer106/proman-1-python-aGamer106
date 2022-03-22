// import {boardsManager} from "./controller/boardsManager.js";
// import {dataHandler} from "./data/dataHandler.js";
console.log('x');
function init() {
    console.log("initiating")
    boardsManager.loadBoards().then(result => {
        console.log("loaded")
        update_ui();
        updateButton();
    });
}

//dragging
const dom = {
    hasClass: function (el, cls) {
        return el.classList.contains(cls);
    },
};

const ui = {
    slots: null,
    cards: null,
};

const game = {
    dragged: null,
};

function update_ui() {
    console.log("update ui")
    ui.cards = document.querySelectorAll(".card");
    ui.slots = document.querySelectorAll(".board-column");
    initDragEvents();
}

function initDragEvents() {
    ui.cards.forEach(function (card) {
        initDraggable(card);
    });

    ui.slots.forEach(function (slot) {
        initDropzone(slot);
    });
}

function initDraggable(draggable) {
    draggable.setAttribute("draggable", true);
    draggable.addEventListener("dragstart", handleDragStart);
    draggable.addEventListener("dragend", handleDragEnd);
}

function initDropzone(dropzone) {
    dropzone.addEventListener("dragenter", handleDragEnter);
    dropzone.addEventListener("dragover", handleDragOver);
    dropzone.addEventListener("dragleave", handleDragLeave);
    dropzone.addEventListener("drop", handleDrop);
}

function handleDragStart(e) {
    game.dragged = e.currentTarget;
}

function handleDragEnd() {
    game.dragged = null;
}

function handleDragOver(e) {
    e.preventDefault();
}

function handleDragEnter(e) {
    e.preventDefault();
}

function handleDragLeave(e) {
    e.preventDefault();
}

function handleDrop(e) {
    e.preventDefault();
    const dropzone = e.currentTarget;
    if (dom.hasClass(dropzone, "board-column")) {

        apiPut('/api/cards', {
            'status_id': dropzone.firstElementChild.getAttribute('status-id'),
            'title': game.dragged.lastElementChild.innerText,
            'card_id': game.dragged.getAttribute('data-card-id')
        }).then(e => {
            // console.log(game.dragged, 'Card updated')
        });
        dropzone.children[1].appendChild(game.dragged);
    }

}

function updateButton(){
    console.log("update button")
    document
        .querySelectorAll(".card-remove")
        .forEach(i => i.addEventListener('click',
            ev => dataHandler.deleteCard(i.getAttribute("data-card-id"))));
}

init();


async fuction test(){
    let response = await fetch(`/test/${id}`)
    let boards = await response.json();
}