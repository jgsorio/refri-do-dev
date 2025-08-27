const prevButton = document.getElementById('prev');
const nextButton = document.getElementById('next');

const items = document.querySelectorAll('.item');
let itemActive = 0;



nextButton.onclick = function () {
    items[itemActive].classList.remove('active');
    if (itemActive + 1 > items.length -1) {
        itemActive = 0;
    } else {
        itemActive++;
    }

    items[itemActive].classList.add('active');
}


prevButton.onclick = function () {
    items[itemActive].classList.remove('active');
    if (itemActive - 1 < 0) {
        itemActive = items.length -1;
    } else {
        itemActive--;
    }

    items[itemActive].classList.add('active');
}
