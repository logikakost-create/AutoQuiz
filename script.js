document.addEventListener('DOMContentLoaded', () => {

    const questions = [
        {
            question: "Яка країна є батьківщиною автомобільного бренду BMW?",
            answers: ["Японія", "Італія", "Німечина", "Франція"],
            correct: 2
        },
        {
            question: "Яка модель автомобіля відома під назвою «Жук»?",
            answers: ["Fiat 500", "Mini Cooper", "Ford Fiesta", "Volkswagen Beetle"],
            correct: 3
        },
        {
            question: "Яка компанія виробляє автомобілі Mustang?",
            answers: ["Chevrolet", "Ford", "Cadillac", "Dodge"],
            correct: 1
        },
        {
            question: "Яка країна є батьківщиною Ferrari?",
            answers: ["Німеччина", "Японія", "Італія", "Франція"],
            correct: 2
        },
        
        {
            question: "Що означає абревіатура SUV",
            answers: ["Sport Utility Vehicle", "Super Urban Vehicle", "Special Universal Van", "Speed Utility Version"],
            correct: 0
        },
        
        {
            question: "Який бренд випускає автомобіль Cayenne",
            answers: ["Bentley", "Porsche", "Volvo", "Jaguar"],
            correct: 1
        },
        
        
        {
            question: "Яка країна є батьківщиною Toyota?",
            answers: ["Китай", "Південна Корея", "Японія", "Німеччина"],
            correct: 2
        },
        
        {
            question: "Який бренд має емблему у вигляді трипроменевої зірки?",
            answers: ["Audi", "Mercedes-Benz", "BMW", "Opel"],
            correct: 1
        },
        
        {
            question: "Який із цих автомобілів є повністю електричним?",
            answers: ["Tesla Model 3", "Toyota Corolla", "Volkswagen Passat", "BMW 320d"],
            correct: 0
        },
        
        {
            question: "Для чого потрібен автомобільний акумулятор?",
            answers: ["Для охолодження двигуна", "Для зберігання електроенергії", "Для очищення вихлопу", "Для подачі пального"],
            correct: 1
        },
        
        {
            question: "Який бренд виробляє модель Supra?",
            answers: ["Toyota", "Renault", "Fiat", "Fiat"],
            correct: 0
        },
        
        {
            question: "Яка деталь передає крутний момент від двигуна до коліс?",
            answers: ["Радіатор", "Трансмісія", "Генератор", "Акумулятор"],
            correct: 1
        },
    {
            question: "Яка компанія виробляє модель Aventador?",
            answers: ["Ferrari", "Maserati", "Lamborghini", "McLaren"],
            correct: 2
        },
        
        {
            question: "Сподобалося Вам?",
            answers: ["Так ", "НІ ", "нізащо ", "не відповідати"],
            correct: 0 
        },
        
    ];




  
    const startScreen = document.querySelector('#start-screen');
    const quizScreen = document.querySelector('#quiz-screen');
    const resultScreen = document.querySelector('#result-screen');
    const startBtn = document.querySelector('#start-btn');
    const restartBtn = document.querySelector('#restart-btn');
    const resultText = document.querySelector('.result-text');
    const questionText = document.querySelector('#question-text');
    const answersContainer = document.querySelector('#answers-container');

    let questionIndex = 0;
    let score = 0;
    let timer = 30; 
    const timerDisplay = document.querySelector('#timer');
    let interval; 
    
    function showQuestion(question) {

        clearInterval(interval); 
        startTimer();

        answersContainer.innerHTML = '';
        questionText.innerText = question.question;
        for (let i = 0; i < question.answers.length; i++) {
            const button = document.createElement('button');
            button.innerText = question.answers[i];
            button.classList.add('answer-btn');
            button.addEventListener('click', () => checkAnswer(button, i));
            answersContainer.appendChild(button);

        }
    }
    showQuestion(questions[questionIndex]);
   
    function nextQuestion() {
        questionIndex++;
        if (questionIndex < questions.length) {
            showQuestion(questions[questionIndex]);
        } else {
            showResult();
        }
    }
    
    function checkAnswer(button, i) {
        if (i == questions[questionIndex].correct) {
            score++;
            button.classList.add('correct');
        } else {
            button.classList.add('wrong');
        }
       
        document.querySelectorAll('.answer-btn').forEach(btn => {
            btn.disabled = true;
        })
    
        setTimeout(nextQuestion, 1000);
    }


    
    function showResult() {
        const accuracy = Math.round((score / questions.length) * 100);
        resultText.innerText = `Твій результат: ${score}/${questions.length} (${accuracy}%)`;
        quizScreen.classList.add('hide');
        resultScreen.classList.remove('hide');
        const finalScore = document.querySelector('#final-score');
        finalScore.innerText = score;
    }
    // Завдання 3 - Керування екранами (JS)
    function startGame() {
        startScreen.classList.add('hide');
        resultScreen.classList.add('hide');
        quizScreen.classList.remove('hide');
        questionIndex = 0;
        score = 0;
        showQuestion(questions[questionIndex]);
    }

    startBtn.addEventListener('click', startGame);


  
    function startTimer() {
        timer = 30;
        timerDisplay.innerText = `Час: ${timer}`;
        interval = setInterval(() => {
            timer--;
            timerDisplay.innerText = `Час: ${timer}`;
            if (timer <= 0) {
                clearInterval(interval);
                nextQuestion();
            }
        }, 1000);
    }

    restartBtn.addEventListener('click', () => {
        startGame();
        resultScreen.classList.add('hide');
    });

});


