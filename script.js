// ==========================
// QUIZ DATA WITH IMAGES + HINTS
// ==========================

const quizzes = [

{
title:"Geography Quiz",
questions:[
{
q:"Capital of France?",
img:"images/france.jpg",
c:["Paris","London","Berlin","Rome"],
a:0,
hint:"It is called the City of Love.",
explanation:"Paris is the capital of France."
},
{
q:"Largest desert in the world?",
img:"images/desert.jpg",
c:["Sahara","Gobi","Thar","Arctic"],
a:0,
hint:"It is located in Africa.",
explanation:"Sahara Desert is the largest hot desert."
},
{
q:"Which continent is Brazil in?",
img:"images/continent.jpg",
c:["Asia","Europe","South America","Africa"],
a:2,
hint:"It is in the southern hemisphere.",
explanation:"Brazil is located in South America."
},
{
q:"Mount Everest is in which country?",
img:"images/Mount Everest.jpg",
c:["India","Nepal","China","Bhutan"],
a:1,
hint:"It borders China.",
explanation:"Mount Everest is in Nepal."
},
{
q:"Longest river in the world?",
img:"images/river.jpg",
c:["Amazon","Nile","Ganga","Mississippi"],
a:1,
hint:"It flows through Egypt.",
explanation:"Nile River is considered the longest."
}
]
},

{
title:"Science Quiz",
questions:[
{
q:"Planet known as Red Planet?",
img:"images/Red Planet.jpg",
c:["Earth","Mars","Venus","Saturn"],
a:1,
hint:"It is the fourth planet.",
explanation:"Mars is called the Red Planet."
},
{
q:"Chemical symbol of Gold?",
img:"images/Gold.jpg",
c:["Au","Ag","Gd","Go"],
a:0,
hint:"It starts with A.",
explanation:"Au is the chemical symbol for Gold."
},
{
q:"Human heart has how many chambers?",
img:"images/Human heart.jpg",
c:["2","3","4","5"],
a:2,
hint:"Two atria and two ventricles.",
explanation:"The human heart has 4 chambers."
},
{
q:"Boiling point of water?",
img:"images/Boiling point.jpg",
c:["90°C","100°C","80°C","120°C"],
a:1,
hint:"It is a three digit number.",
explanation:"Water boils at 100°C."
},
{
q:"Gas used in balloons?",
img:"images/Gas used in balloons.jpg",
c:["Oxygen","Nitrogen","Helium","CO2"],
a:2,
hint:"It is lighter than air.",
explanation:"Helium is used in balloons."
}
]
},

{
title:"Math Quiz",
questions:[
{
q:"9 x 9 = ?",
img:"images/Math.jpg",
c:["81","72","90","99"],
a:0,
hint:"It is greater than 80.",
explanation:"9 × 9 = 81."
},
{
q:"Square root of 64?",
img:"images/Square root.png",
c:["6","7","8","9"],
a:2,
hint:"8 × 8 = ?",
explanation:"Square root of 64 is 8."
},
{
q:"15 + 25 = ?",
img:"images/math2.jpg",
c:["30","35","40","45"],
a:2,
hint:"It is more than 35.",
explanation:"15 + 25 = 40."
},
{
q:"100 / 4 = ?",
img:"images/math2.jpg",
c:["20","25","30","40"],
a:1,
hint:"Half of 50.",
explanation:"100 divided by 4 equals 25."
},
{
q:"Prime number?",
img:"images/math2.jpg",
c:["9","15","7","21"],
a:2,
hint:"It is less than 10.",
explanation:"7 is a prime number."
}
]
},

{
title:"History Quiz",
questions:[
{
q:"Who discovered America?",
img:"images/America.jpg",
c:["Columbus","Vasco da Gama","Magellan","Cook"],
a:0,
hint:"He sailed in 1492.",
explanation:"Christopher Columbus discovered America."
},
{
q:"First President of USA?",
img:"images/usa.jpg",
c:["Lincoln","Washington","Adams","Jefferson"],
a:1,
hint:"His face is on the dollar bill.",
explanation:"George Washington was first president."
},
{
q:"World War II ended in?",
img:"images/World War II.jpg",
c:["1942","1945","1950","1939"],
a:1,
hint:"Mid 1940s.",
explanation:"WWII ended in 1945."
},
{
q:"Taj Mahal built by?",
img:"images/Taj Mahal.jpg",
c:["Akbar","Shah Jahan","Aurangzeb","Babur"],
a:1,
hint:"He built it for his wife.",
explanation:"Shah Jahan built Taj Mahal."
},
{
q:"Great Wall is in?",
img:"images/Great Wall.jpg",
c:["India","Japan","China","Korea"],
a:2,
hint:"It is in Asia.",
explanation:"Great Wall is in China."
}
]
},

{
title:"Sports Quiz",
questions:[
{
q:"How many players in football team?",
img:"images/football team.jpg",
c:["9","10","11","12"],
a:2,
hint:"More than 10.",
explanation:"A football team has 11 players."
},
{
q:"Olympics held every?",
img:"images/Olympics.jpg",
c:["2 years","3 years","4 years","5 years"],
a:2,
hint:"Same as FIFA World Cup.",
explanation:"Olympics are held every 4 years."
},
{
q:"Cricket world cup format?",
img:"images/Cricket world cup.jpg",
c:["T10","T20","ODI","Test"],
a:2,
hint:"50 overs.",
explanation:"World Cup is played in ODI format."
},
{
q:"Tennis court surface?",
img:"images/Tennis court.jpg",
c:["Grass","Clay","Hard","All"],
a:3,
hint:"Multiple surfaces.",
explanation:"Tennis is played on all surfaces."
},
{
q:"Basketball legend?",
img:"images/Basketball.jpg",
c:["Jordan","Messi","Dhoni","Bolt"],
a:0,
hint:"Chicago Bulls player.",
explanation:"Michael Jordan is a basketball legend."
}
]
},

// Add 5 more simple quizzes

{
title:"Computer Quiz",
questions:[
{q:"CPU stands for?",img:"images/CPU.jpg",c:['Central Processing Unit','Computer Unit','Control Unit','Central Unit'],a:0,hint:"Brain of computer",explanation:"CPU means Central Processing Unit."},
{q:"HTML used for?",img:"images/HTML.jpg",c:["Styling","Structure","Database","Server"],a:1,hint:"Web page structure",explanation:"HTML builds webpage structure."},
{q:"JS stands for?",img:"images/js1.jpg",c:["Java","JavaScript","JustScript","JScript"],a:1,hint:"Used in browser",explanation:"JS stands for JavaScript."},
{q:"RAM is?",img:"images/ram.jpg",c:["Storage","Memory","Processor","Software"],a:1,hint:"Temporary memory",explanation:"RAM is Random Access Memory."},
{q:"CSS used for?",img:"images/css.png",c:["Logic","Database","Styling","Server"],a:2,hint:"Design part",explanation:"CSS is used for styling."}
]
},

{
title:"Biology Quiz",
questions:[
{q:"Largest organ?",img:"images/organ.jpg",c:["Heart","Liver","Skin","Brain"],a:2,hint:"Covers body",explanation:"Skin is largest organ."},
{q:"Plants prepare food by?",img:"images/food.jpg",c:["Respiration","Photosynthesis","Digestion","Absorption"],a:1,hint:"Sunlight needed",explanation:"Plants use photosynthesis."},
{q:"Blood color?",img:"images/blood.jpg",c:["Blue","Red","Green","Yellow"],a:1,hint:"Hemoglobin",explanation:"Blood is red."},
{q:"Human teeth count?",img:"images/tooth.png",c:["28","30","32","36"],a:2,hint:"Adults",explanation:"Adults have 32 teeth."},
{q:"Largest bone?",img:"images/bone.jpg",c:["Femur","Skull","Arm","Rib"],a:0,hint:"Thigh bone",explanation:"Femur is largest bone."}
]
},

{
title:"GK Quiz",
questions:[
{q:"National flower of India?",img:"images/flower.jpg",c:["Rose","Lotus","Lily","Sunflower"],a:1,hint:"Grows in water",explanation:"Lotus is national flower."},
{q:"Currency of Japan?",img:"images/Currency.jpg",c:["Dollar","Yen","Euro","Won"],a:1,hint:"Starts with Y",explanation:"Japan uses Yen."},
{q:"How many states in India?",img:"images/states.jpg",c:["28","29","30","27"],a:0,hint:"Less than 30",explanation:"India has 28 states."},
{q:"Independence year?",img:"images/Independence.jpg",c:["1945","1947","1950","1930"],a:1,hint:"August 15",explanation:"India became independent in 1947."},
{q:"Smallest planet?",img:"images/Smallest planet.jpg",c:["Mars","Mercury","Venus","Earth"],a:1,hint:"Closest to Sun",explanation:"Mercury is smallest planet."}
]
},

{
title:"Entertainment Quiz",
questions:[
{q:"Avengers movie studio?",img:"images/movie studio.jpg",c:["Sony","Marvel","DC","Fox"],a:1,hint:"Comic universe",explanation:"Marvel produced Avengers."},
{q:"Harry Potter author?",img:"images/Harry Potter.jpg",c:["Tolkien","Rowling","Martin","King"],a:1,hint:"J.K.",explanation:"J.K. Rowling wrote Harry Potter."},
{q:"King of Pop?",img:"images/King of Pop.jpg",c:["Elvis","Michael Jackson","Prince","Bruno"],a:1,hint:"MJ",explanation:"Michael Jackson was King of Pop."},
{q:"Oscar award for?",img:"images/Oscar award.jpg",c:["Sports","Movies","Music","Science"],a:1,hint:"Film industry",explanation:"Oscars are film awards."},
{q:"Cartoon character mouse?",img:"images/mickey mouse.jpg",c:["Tom","Jerry","Mickey","Donald"],a:2,hint:"Disney",explanation:"Mickey Mouse is famous cartoon."}
]
},

{
title:"Mixed Quiz",
questions:[
{q:"Sun rises in?",img:"images/Sun rises.jpg",c:["West","East","North","South"],a:1,hint:"Opposite of west",explanation:"Sun rises in east."},
{q:"Largest animal?",img:"images/animal.jpg",c:["Elephant","Blue Whale","Tiger","Giraffe"],a:1,hint:"Ocean animal",explanation:"Blue whale is largest."},
{q:"5 x 6?",img:"images/math2.jpg",c:["30","25","35","40"],a:0,hint:"More than 20",explanation:"5 × 6 = 30."},
{q:"Water freezes at?",img:"images/Water freezes.jpg",c:["0°C","100°C","10°C","50°C"],a:0,hint:"Zero",explanation:"Water freezes at 0°C."},
{q:"Indian flag colors?",img:"images/Indian flag.jpg",c:["2","3","4","5"],a:1,hint:"Saffron, white, green",explanation:"Indian flag has 3 colors."}
]
}

];



// ==========================
// DOM ELEMENTS
// ==========================

const quizList=document.getElementById("quiz-list");
const quizContainer=document.getElementById("quiz-container");
const submitBtn=document.getElementById("submit-btn");
const answerBtn=document.getElementById("answer-btn");
const backBtn=document.getElementById("back-btn");
const result=document.getElementById("result");
submitBtn.style.display = "none";
answerBtn.style.display = "none";
backBtn.style.display = "none";

let currentQuiz=null;
let currentQuestionIndex=0;
let score=0;
let timer;
let timeLeft=15; // 15 seconds per question

// ==========================
// CREATE QUIZ BUTTONS
// ==========================

quizzes.forEach((quiz,i)=>{
const btn=document.createElement("button");
btn.className="quiz-btn";
btn.innerText=quiz.title;
btn.onclick=()=>startQuiz(i);
quizList.appendChild(btn);
});

// ==========================
// START QUIZ
// ==========================

function startQuiz(i){
currentQuiz=quizzes[i];
quizList.style.display="none";
quizContainer.style.display="block";
submitBtn.style.display="none";
answerBtn.style.display="none";
backBtn.style.display="inline-block";
result.innerHTML="";
currentQuestionIndex=0;
score=0;

showQuestion();
}

// ==========================
// SHOW QUESTION
// ==========================

function showQuestion(){
clearInterval(timer);
timeLeft=15;

const q=currentQuiz.questions[currentQuestionIndex];
quizContainer.innerHTML="";

let html=`<div class="question">
<h3>Question ${currentQuestionIndex+1} / ${currentQuiz.questions.length}</h3>
<p>${q.q}</p>`;

// Show image if exists
if(q.img){
html+=`<img src="${q.img}" width="250"><br>`;
}

q.c.forEach((choice,i)=>{
html+=`
<label>
<input type="radio" name="option" value="${i}">
${choice}
</label><br>`;
});

html+=`<p id="hint" style="color:orange;cursor:pointer;">Show Hint</p>
<p id="timer">Time left: ${timeLeft}s</p>
</div>`;

quizContainer.innerHTML=html;

// Hint click
document.getElementById("hint").onclick=()=>{
alert(q.hint);
};

startTimer();
}

// ==========================
// TIMER FUNCTION
// ==========================

function startTimer(){
timer=setInterval(()=>{
timeLeft--;
document.getElementById("timer").innerText=`Time left: ${timeLeft}s`;

if(timeLeft<=0){
clearInterval(timer);
nextQuestion();
}
},1000);
}

// ==========================
// NEXT QUESTION
// ==========================

quizContainer.addEventListener("change",()=>{
const selected=document.querySelector("input[name='option']:checked");
if(selected){
if(Number(selected.value)===currentQuiz.questions[currentQuestionIndex].a){
score++;
}
clearInterval(timer);
setTimeout(nextQuestion,500);
}
});

function nextQuestion(){
currentQuestionIndex++;

if(currentQuestionIndex < currentQuiz.questions.length){
showQuestion();
}else{
endQuiz();
}
}

// ==========================
// END QUIZ
// ==========================

function endQuiz(){
quizContainer.innerHTML="";
result.innerHTML=`<h2>Final Score: ${score}/${currentQuiz.questions.length}</h2>`;
answerBtn.style.display="inline-block";
submitBtn.style.display="none";
}

// ==========================
// SHOW ANSWERS + EXPLANATION
// ==========================

answerBtn.onclick=()=>{
let html="<h3>Correct Answers:</h3>";
currentQuiz.questions.forEach((q,i)=>{
html+=`<p><b>Q${i+1}:</b> ${q.c[q.a]} <br>
<small>${q.explanation}</small></p>`;
});
result.innerHTML=html;
};

// ==========================
// BACK BUTTON
// ==========================

backBtn.onclick=()=>{
quizList.style.display="grid";
quizContainer.style.display="none";
answerBtn.style.display="none";
result.innerHTML="";
clearInterval(timer);
};