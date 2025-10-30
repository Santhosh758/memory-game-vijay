let counter = 0;
let firstSeletion = "";
let secondSeletion = "";

const cards = document.querySelectorAll(".cards .card");

function shuffleCards() {
    cards.forEach(card => {
        let randomPos = Math.floor(Math.random() * cards.length); 
        card.style.order = randomPos;
    });
}

shuffleCards(); 

cards.forEach((card) => {
    card.addEventListener('click', () => {
        
        if (card.classList.contains("checked") || card.classList.contains("clicked")) {
            return;
        }
        
        card.classList.add("clicked");

        if (counter === 0) {
            firstSeletion = card.getAttribute("name");
            counter++;
        } else {
            secondSeletion = card.getAttribute("name");
            counter = 0;

            if (firstSeletion === secondSeletion) {
                const correctCards = document.querySelectorAll(
                    ".card[name='" + firstSeletion + "']");
                    
                    correctCards[0].classList.add("checked");
                    correctCards[0].classList.remove("clicked");
                    correctCards[1].classList.add("checked");
                    correctCards[1].classList.remove("clicked");
            } else {
                const incorrectCards = document.querySelectorAll(".card.clicked");

                incorrectCards[0].classList.add("shake");
                incorrectCards[1].classList.add("shake");

                setTimeout(() => {
                    incorrectCards[0].classList.remove("shake");
                    incorrectCards[0].classList.remove("clicked");
                    incorrectCards[1].classList.remove("shake");
                    incorrectCards[1].classList.remove("clicked");
                }, 800);
            }
        }
    });
});