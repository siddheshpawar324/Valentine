function reveal() {
  document.getElementById("hiddenMessage").style.display = "block";
}
function reveal() {
  document.getElementById("hiddenMessage").style.display = "block";
}

function sayYes() {
  document.querySelector(".buttons").style.display = "none";

  document.getElementById("response").innerText =
    "Yayyy 🥹💙 You just made me the happiest person ever!";

  setTimeout(function () {
    window.location.href = "memories.html";
  }, 1500); // 1.5 seconds delay
}

function moveNo() {
  var noBtn = document.querySelector(".no");

  var x = Math.floor(Math.random() * 150) - 75;
  var y = Math.floor(Math.random() * 80) - 40;

  noBtn.style.transform = "translate(" + x + "px, " + y + "px)";
}