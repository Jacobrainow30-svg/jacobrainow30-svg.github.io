

let players = [
    {
        name: "Maggie Steffens",
        position: "Attacker",
        team: "United States"
    },
    {
        name: "Ashleigh Johnson",
        position: "Goalkeeper",
        team: "United States"
    },
    {
        name: "Nikola Jaksic",
        position: "Utility",
        team: "Serbia"
    }
];



let editingPlayer = -1;



function displayPlayers() {

    let list = document.getElementById("playerList");

    if (list == null) {
        return;
    }

    list.innerHTML = "";

    for (let i = 0; i < players.length; i++) {

        let player = players[i];

        let entry = document.createElement("div");

        entry.className = "player-entry";

        entry.innerHTML =
            "<h3>" + player.name + "</h3>" +
            "<p>Position: " + player.position + "</p>" +
            "<p>Team: " + player.team + "</p>" +
            "<button onclick='editPlayer(" + i + ")'>EDIT</button>" +
            "<button onclick='removePlayer(" + i + ")'>REMOVE</button>";

        list.appendChild(entry);
    }
}




function addPlayer() {

    let name = document.getElementById("playerName").value;
    let position = document.getElementById("playerPosition").value;
    let team = document.getElementById("playerTeam").value;

    if (name == "" || position == "" || team == "") {

        alert("Please fill in all three boxes.");

    } else {

        let newPlayer = {
            name: name,
            position: position,
            team: team
        };

        if (editingPlayer == -1) {

            players.push(newPlayer);

        } else {

            players[editingPlayer] = newPlayer;

            editingPlayer = -1;
        }

        displayPlayers();

        document.getElementById("playerName").value = "";
        document.getElementById("playerPosition").value = "";
        document.getElementById("playerTeam").value = "";

        document.getElementById("playerSubmitButton").innerHTML =
            "ADD PLAYER";
    }
}




function editPlayer(number) {

    editingPlayer = number;

    document.getElementById("playerName").value =
        players[number].name;

    document.getElementById("playerPosition").value =
        players[number].position;

    document.getElementById("playerTeam").value =
        players[number].team;

    document.getElementById("playerSubmitButton").innerHTML =
        "SAVE CHANGES";
}




function removePlayer(number) {

    let confirmRemove = confirm("Remove this player?");

    if (confirmRemove == true) {

        for (let i = number; i < players.length - 1; i++) {

            players[i] = players[i + 1];
        }

        players.length = players.length - 1;

        if (editingPlayer == number) {

            editingPlayer = -1;

            document.getElementById("playerName").value = "";
            document.getElementById("playerPosition").value = "";
            document.getElementById("playerTeam").value = "";

            document.getElementById("playerSubmitButton").innerHTML =
                "ADD PLAYER";
        }

        displayPlayers();
    }
}




displayPlayers();




let questions = [

    {
        question: "How many players are in the pool for one team?",
        answer1: "5",
        answer2: "7",
        answer3: "9",
        correct: 1
    },

    {
        question: "What is the eggbeater used for?",
        answer1: "Staying elevated",
        answer2: "Passing",
        answer3: "Shooting",
        correct: 0
    },

    {
        question: "How long is a typical shot clock?",
        answer1: "15 seconds",
        answer2: "20 seconds",
        answer3: "30 seconds",
        correct: 2
    },

    {
        question: "Which position protects the goal?",
        answer1: "Center",
        answer2: "Goalkeeper",
        answer3: "Driver",
        correct: 1
    },

    {
        question: "What is an assist?",
        answer1: "A blocked shot",
        answer2: "A foul",
        answer3: "A pass leading to a goal",
        correct: 2
    }

];




let currentQuestion = 0;
let score = 0;
let answered = false;



function showQuestion() {

    let question = questions[currentQuestion];

    document.getElementById("question").innerHTML =
        question.question;

    document.getElementById("answer1").innerHTML =
        question.answer1;

    document.getElementById("answer2").innerHTML =
        question.answer2;

    document.getElementById("answer3").innerHTML =
        question.answer3;

    document.getElementById("feedback").innerHTML = "";

    document.getElementById("nextButton").hidden = true;

    answered = false;
}




function checkAnswer(choice) {

    if (answered == true) {
        return;
    }

    answered = true;

    let correctAnswer = questions[currentQuestion].correct;

    if (choice == correctAnswer) {

        score = score + 1;

        document.getElementById("feedback").innerHTML =
            "Correct! Good job.";

    } else {

        document.getElementById("feedback").innerHTML =
            "Incorrect. Try the next question.";
    }

    document.getElementById("score").innerHTML =
        "Score: " + score;

    document.getElementById("nextButton").hidden = false;
}



function nextQuestion() {

    currentQuestion = currentQuestion + 1;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        finishQuiz();
    }
}




function finishQuiz() {

    document.getElementById("question").innerHTML =
        "Quiz Completed!";

    document.getElementById("answer1").hidden = true;
    document.getElementById("answer2").hidden = true;
    document.getElementById("answer3").hidden = true;

    document.getElementById("nextButton").hidden = true;

    document.getElementById("feedback").innerHTML =
        "You scored " + score + " out of " + questions.length + "!";

    document.getElementById("restartButton").hidden = false;
}




function restartQuiz() {

    currentQuestion = 0;
    score = 0;

    document.getElementById("score").innerHTML = "Score: 0";

    document.getElementById("answer1").hidden = false;
    document.getElementById("answer2").hidden = false;
    document.getElementById("answer3").hidden = false;

    document.getElementById("restartButton").hidden = true;

    showQuestion();
}




if (document.getElementById("question") != null) {

    showQuestion();

}
