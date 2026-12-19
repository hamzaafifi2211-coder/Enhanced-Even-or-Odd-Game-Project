let CurrentStreak = 0
let HighestStreak = 0
let CurrentNumber = 0
let TimeLeft = 10
let AttemptsLeft = 5
let timerInterval;

function generaterandomNumber() {
    return Math.floor(Math.random() * 100) + 1
}
function updateNumber() {
    CurrentNumber = generaterandomNumber()
    document.getElementById("numberDisplay").textContent =
    "Number: " + CurrentNumber 
}
function guessEven() {
    if(CurrentNumber % 2 == 0){
    correctGues()
} else {
    WrongGues()
 }
}
function guessOdd() {
    if(CurrentNumber % 2 != 0){
     correctGues()   
} else {
    WrongGues()
 }
}

function correctGues(){
   CurrentStreak++;
   if (CurrentStreak > HighestStreak) {
    HighestStreak = CurrentStreak
   }
   document.getElementById("result").textContent = "correct!"
  updateStreaks()
  updateNumber()
  resettimer()

}

function WrongGues(){
  CurrentStreak = 0 ;
  AttemptsLeft -- ;
  document.getElementById("result").textContent = "Wrong!";
  updateStreaks()
  updateNumber()
  updateattempts()
  resettimer()
  if (AttemptsLeft == 0) {
    endGame()
  }
}

function updateStreaks(){
    document.getElementById("currentStreak").textContent = CurrentStreak
    document.getElementById("highestStreak").textContent = HighestStreak
}

function updateattempts(){
    document.getElementById("attemptsLeft").textContent = AttemptsLeft
}

function starttimer(){
    TimeLeft = 10
    document.getElementById("timer").textContent = TimeLeft
    timerInterval = setInterval( ()=>{
       TimeLeft -- ; 
    document.getElementById("timer").textContent = TimeLeft
       if (TimeLeft <= 0) {
        WrongGues()
       }
    },1000)
}

function resettimer(){
    clearInterval(timerInterval)
    starttimer()
}

function endGame(){
    clearInterval(timerInterval)
    document.getElementById("resetBtn").style.display = "block"
    document.getElementById("gameOverMessage").style.display = "block"
    document.getElementById("evenBtn").disabled = true
    document.getElementById("oddBtn").disabled = true
}

function resetGame(){
    CurrentNumber = 0
    CurrentStreak = 0
    HighestStreak = 0
    AttemptsLeft = 5.
    document.getElementById("resetBtn").style.display = "none"
    document.getElementById("gameOverMessage").style.display = "none"
    document.getElementById("evenBtn").disabled = false
    document.getElementById("oddBtn").disabled = false
    updateStreaks()
    updateNumber()
    updateattempts()
    resettimer()
}
