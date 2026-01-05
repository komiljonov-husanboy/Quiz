// 1. HTML elementlarni ushlab olamiz
let quizBox = document.querySelector(".quizzbox"),
    quetionNumber = document.querySelector(".QuetionNm"),
    quizScore = document.querySelector(".score"),
    quizText = document.querySelector(".quizText"),
    quizList = document.querySelector(".quizList"),
    nextBtn = document.querySelector(".nextBtn"),
    ResultBox = document.querySelector(".ResultBox"),
    finallScore = document.querySelector(".finallScore");

// 2. O'zgaruvchilar (Savollar ro'yxati, hozirgi savol raqami va umumiy ball)
let quetions = [];
let currentIndex = 0;
let score = 0;

// 3. Serverdan savollarni olib keladigan funksiya
async function getApiQuetion() {
    let { data: ApiQuetion } = await axios.get("http://localhost:304/questions");
    quetions = ApiQuetion;
    showQuetion(); // Savollar kelishi bilan birinchisini ko'rsatamiz
}
getApiQuetion();

// 4. Savolni ekranga chiqarish funksiyasi
const showQuetion = function() {
    nextBtn.classList.add("d-none"); // Yangi savol chiqqanda "Next" tugmasi yashirin bo'ladi
    quizList.innerHTML = ""; // Oldingi savolning javoblarini tozalaymiz
    
    let item = quetions[currentIndex]; // Hozirgi savolni massivdan olamiz
    quizText.textContent = item.question; // Savol matnini qo'yamiz
    quetionNumber.textContent = `${currentIndex + 1}-savol`; // Nechanchi savolligini yozamiz

    // Javob variantlarini bittalab yasaymiz
    item.options.forEach((option, index) => {
        let li = document.createElement("li"); // Yangi 'li' (variant) yasaymiz
        li.className = "list-group-item list-group-item-action p-3 mb-2"; // Unga Bootstrap stillarini beramiz
        li.textContent = option; // Variant matnini yozamiz
        
        // Variant bosilganda nima bo'lishini shu yerda yozamiz:
        li.onclick = function() {
            // Bir marta bosilgandan keyin boshqa variantlarni bosib bo'lmaydigan qilamiz
            Array.from(quizList.children).forEach(el => el.style.pointerEvents = "none");

            // Agar to'g'ri javobni bossa:
            if (index === item.correctAnswer) {
                li.classList.add("list-group-item-success"); // Yashil rang
                score += item.points; // Savolning ballini umumiy ballga qo'shamiz
                quizScore.textContent = `Score: ${score}`; // Ekranda ballni yangilaymiz
            } else {
                // Agar noto'g'ri javobni bossa:
                li.classList.add("list-group-item-danger"); // Qizil rang
                // To'g'ri javobni ham yashil qilib ko'rsatib qo'yamiz
                quizList.children[item.correctAnswer].classList.add("list-group-item-success");
            }
            
            nextBtn.classList.remove("d-none"); // Javob berilgandan keyin "Next" tugmasini ko'rsatamiz
        };
        
        quizList.appendChild(li); // Yasagan 'li' elementimizni ro'yxatga qo'shamiz
    });
}

// 5. "Next" tugmasi bosilganda keyingi savolga o'tish
nextBtn.onclick = function() {
    currentIndex++; // Raqamni bittaga oshiramiz
    
    if (currentIndex < quetions.length) {
        showQuetion(); // Agar savollar bo'lsa, keyingisini ko'rsatamiz
    } else {
        // Agar savollar tugasa, natijani ko'rsatamiz
        quizBox.classList.add("d-none");
        ResultBox.classList.remove("d-none");
        finallScore.textContent = `Tabriklaymiz! Siz jami ${score} ball to'pladingiz.`;
    }
}