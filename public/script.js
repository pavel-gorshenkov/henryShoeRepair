
const emailButtons = document.querySelectorAll('.triggerEmailPopup')

const closeButton = document.getElementById('closeButton');
const overLay = document.getElementById('emailOverlay');
const cancelButton = document.getElementById('emailCancelButton');



emailButtons.forEach(function (btn) {
    btn.addEventListener('click', function (event) {
        event.preventDefault();
        overLay.classList.add('showModal');
    });
});



closeButton.addEventListener('click', function () {
    overLay.classList.remove('showModal');
});

cancelButton.addEventListener('click', function () {
    overLay.classList.remove('showModal');

});
