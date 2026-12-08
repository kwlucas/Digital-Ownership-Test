let contentHeaderEl;
let contentBodyEl;
let contenFooterEl;

let questionNum = 0;
let questionQueue = [];

//on load retrieve local storage scores
window.addEventListener('load', function () {
    //on load set key elements to global variables
    contentHeaderEl = document.querySelector('#content-head');
    contentBodyEl = document.querySelector('#content-body');
    contenFooterEl = document.querySelector('#content-foot');
    //set up the title/menu screen
    setUpTitleScreen();
});

var questionList = [
    {
        question: 'Question 1',
        image: './assets/images/',
        citation: '',
        answers: [''],
        correctAnswers: [0],
        infoText: ''
    },

]