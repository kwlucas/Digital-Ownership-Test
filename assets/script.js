let contentHeaderEl;
let contentBodyEl;
let bodyImgEl;
let bodyTextEl;
let bodyImgCiteEl;
let contenFooterEl;
let footerTextEl;
let footerButtonsEl;

let questionNum = 0;
let questionQueue = [];
let score = 0;

function setUpHomeScreen() {
    contentHeaderEl.textContent = 'Digital Ownership Info Quiz';
    bodyImgEl.classList.add('hidden');
    bodyImgCiteEl.classList.add('hidden');
    bodyTextEl.textContent = "This is an infomrative quiz about digital web products and the implications used in their display.";
    footerTextEl.textContent = "Press the button below to begin.";
    footerButtonsEl.innerHTML = '';
    const startButton = document.createElement('button');
    startButton.classList.add('startBtn');
    startButton.classList.add('info');
    startButton.textContent = 'Start Quiz';
    footerButtonsEl.appendChild(startButton);
    startButton.addEventListener('click', startQuiz);

}

function startQuiz(event) {
    const startButton = event.target;
    questionQueue = [...questionList]; // Possible randomization of list later
    questionNum = 1;
    contentHeaderEl.textContent = '';
    bodyImgEl.classList.remove('hidden');
    bodyImgCiteEl.classList.remove('hidden');
    bodyTextEl.textContent = '';
    footerTextEl.textContent = '';
    startButton.removeEventListener('click', startQuiz);
    startButton.remove();
    displayQuestion(questionQueue.shift());
}

function displayQuestion(questionObj) {
    let { question = '', image = '', citation = '', questionText = '', answers = [], correctAnswers = [], infoText = '' } = questionObj;
    contentHeaderEl.textContent = question;
    bodyImgEl.src = image;
    // bodyImgCiteEl.textContent = citation;
    bodyTextEl.textContent = `Source: ${citation}`;
    footerTextEl.textContent = questionText;

    footerButtonsEl.innerHTML = '';

    answers.forEach((answerText, index) => {
        const btn = document.createElement('button');
        btn.textContent = answerText;
        btn.classList.add('answerBtn');

        if (index % 2 == 0) {
            btn.classList.add('success');
        }
        else {
            btn.classList.add('danger');
        }

        btn.addEventListener('click', () => {
            handleAnswer(index, correctAnswers, infoText);
        });

        footerButtonsEl.appendChild(btn);
    });

    function handleAnswer(selectedIndex, correctAnswers, infoText) {
        // Check if the answer was right or wrong (optional, useful if you want to track score or style text)
        const isCorrect = correctAnswers.includes(selectedIndex);
        if (isCorrect) {
            score++;
            footerTextEl.textContent = `Correct! ${infoText}`;
        } else {
            footerTextEl.textContent = `Incorrect. ${infoText}`;
        }

        // Replace all answer buttons with a single "Next Question" button
        footerButtonsEl.innerHTML = '';
        const nextBtn = document.createElement('button');
        nextBtn.classList.add('nextBtn', 'info');

        // Change button text if it's the very last question
        nextBtn.textContent = questionQueue.length > 0 ? 'Next Question' : 'Finish & Reset';

        nextBtn.addEventListener('click', () => {
            if (questionQueue.length > 0) {
                questionNum++;
                displayQuestion(questionQueue.shift());
            } else {
                // Reset the page back to the home screen once all questions are done
                setUpHomeScreen();
            }
        });

        footerButtonsEl.appendChild(nextBtn);
    }
}

//on load retrieve local storage scores
window.addEventListener('load', function () {
    //on load set key elements to global variables
    contentHeaderEl = document.querySelector('#content-head');
    contentBodyEl = document.querySelector('#content-body');
    bodyImgEl = document.querySelector('#body-img');
    bodyTextEl = document.querySelector('#body-text');
    bodyImgCiteEl = document.querySelector('#image-citation');
    contenFooterEl = document.querySelector('#content-foot');
    footerTextEl = document.querySelector('#footer-text');
    footerButtonsEl = document.querySelector('#footer-buttons');
    //set up the title/menu screen
    setUpHomeScreen();
});

var questionList = [
    {
        question: 'Question 1',
        image: './assets/images/bnnCropped.png',
        citation: 'Barnes and Noble',
        questionText: 'Based only on this purchase page would you think that you own the product being bought?',
        answers: ['Yes', 'No'],
        correctAnswers: [0],
        infoText: 'This digital ebook is advertised directly next to options of physical purchase which you do actually own. That combined with the "Buy Now" button makes it seem as if you would own it. However, if you note the text at the bottom your purchase is only accessible from devices and platfoms supported by Barnes and Nobel, they could remove the items or if their services for whatever reason was shut down, you would not have access to your purchase anymore. Thus, it does not constitute ownership.'
    },
    {
        question: 'Question 2',
        image: './assets/images/adobePurcahseCrop.jpg',
        citation: 'Adobe',
        questionText: 'Based only on this purchase page would you think that you own the product being bought?',
        answers: ['Yes', 'No'],
        correctAnswers: [0],
        infoText: 'For starters, these products are actually a subscription services and payment plan, clicking the buy button would bring you to a page to sign up for a annual or monthly subscription for continued access to the product. Clearly that is not ownership nor is there absolutely any intention of ownership, yet they have chosen use the this "Buy Now" terminology on all these programs.'
    },
    {
        question: 'Question 3',
        image: './assets/images/steamPurchaseCrop.png',
        citation: 'Steam',
        questionText: 'Based only on this purchase page would you think that you own the products being bought?',
        answers: ['Yes', 'No'],
        correctAnswers: [1],
        infoText: 'This is a great example of a purchase with clear transparency with the consumer. A disclaimer is provided beneath the purchase button, notifying the consumer that they only licesnse products bought from them. There is an argument that could be made that the average consumer may not be aware of exactly what licensing means, but this is a big step in the right direction.'
    },


]
