const cardContainer = document.getElementById('cardContainer');
const cards = document.querySelectorAll('.card');
const totalCards = cards.length / 2;
let currentIndex = 0;

function loopScroll() {
    currentIndex++;
    if (currentIndex >= totalCards) {
        currentIndex = 0;
        cardContainer.style.transform = 'translateY(0)';
    } else {
        cardContainer.style.transform = `translateY(-${currentIndex * cards[0].offsetHeight}px)`;
    }
    setTimeout(loopScroll, 5000);
}

loopScroll();
