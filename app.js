const buttons = document.querySelectorAll('.toggle-btn');
const answers = document.querySelectorAll('.answer');


buttons.forEach((button, index) => {
    button.addEventListener('click', function() {
     
        answers[index].classList.toggle('active'); 
        if (answers[index].classList.contains('active')) {
            button.textContent = 'Hide Answer'; 
        } else {
            button.textContent = 'Show Answer';
        }
    });
});
