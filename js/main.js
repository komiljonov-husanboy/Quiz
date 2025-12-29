let quizBox = document.querySelector(".quizzbox"),
    quetionNumber = document.querySelector(".QuetionNm"),
    quizScore = document.querySelector(".score"),
    quizText = document.querySelector(".quizText"),
    quizList = document.querySelector(".quizList"),
    nextBtn = document.querySelector(".nextBtn"),
    ResultBox = document.querySelector(".ResultBox"),
    finallScore = document.querySelector(".finallScore")

let quetions = [];
let currentIndex = 0;
let score = 0;

async function getApiQuetion() {
    let { data: ApiQuetion } = await axios.get("http://localhost:304/questions")
    quetions = ApiQuetion
    showQuetion()
}
getApiQuetion()

const showQuetion = function() {
    nextBtn.classList.add("d-none");
    
    let item = quetions[currentIndex];
    quizText.textContent = item.question;
    quetionNumber.textContent = `${currentIndex + 1}-savol`;

    quizList.innerHTML = "";
    
    item.options.forEach((option, index) => {
        let li = document.createElement("li");
        li.className = "list-group-item list-group-item-action";
        li.textContent = option;
        
        li.onclick = function() {
            if (index === item.correctAnswer) {
                li.classList.add("list-group-item-success");
                score++;
                quizScore.textContent = `score: ${score}`;
            } else {
                li.classList.add("list-group-item-danger");
                quizList.children[item.correctAnswer].classList.add("list-group-item-success");
            }
            
            Array.from(quizList.children).forEach(el => el.style.pointerEvents = "none");
            nextBtn.classList.remove("d-none");
        };
        quizList.appendChild(li);
    });
}

nextBtn.onclick = function() {
    currentIndex++; 
    if (currentIndex < quetions.length) {
        showQuetion();
    } else {
        
        quizBox.classList.add("d-none");
        ResultBox.classList.remove("d-none");
        finallScore.textContent = `Siz ${quetions.length} tadan ${score} ta to'g'ri topdingiz!`;
    }
}