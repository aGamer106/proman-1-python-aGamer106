import {dataHandler} from "../data/dataHandler.js";
import {htmlFactory, htmlTemplates} from "../view/htmlFactory.js";
import {domManager} from "../view/domManager.js";

export let cardsManager = {
    loadCards: async function (boardId) {
        alert("x");
        const cards = await dataHandler.getCardsByBoardId(boardId);
        for (let card of cards) {
            const cardBuilder = htmlFactory(htmlTemplates.card);
            const content = cardBuilder(card);
            domManager.addChild(`.board[data-board-id="${boardId}"]`, content);
            document.querySelectorAll('.card-remove')
                .forEach(card => {
                        card.addEventListener("click",
                            deleteButtonHandler)
                    }
                );
        }
    },
};

function deleteButtonHandler(event) {
    console.log(event.target);
}

alert("x")
