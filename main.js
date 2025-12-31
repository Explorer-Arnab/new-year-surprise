// CHANGE THIS ONLY
const CORRECT_PASSWORD = "goru";

let fakeErrorShown = false; // RESET every page load

document.getElementById("enterBtn").addEventListener("click", checkPassword);

function checkPassword() {
  const input = document
    .getElementById("password")
    .value
    .trim()
    .toLowerCase();

  const msg = document.getElementById("msg");

  // ❌ Wrong answer
  if (input !== CORRECT_PASSWORD) {
    msg.innerText = "ACCESS DENIED ❌";
    msg.className = "error";
    return;
  }

  // ⚠️ FIRST correct attempt → popup
  if (!fakeErrorShown) {
    fakeErrorShown = true;

    msg.innerText = "Please Try again...🙂🙂";
    msg.className = "warning";

    window.alert(
      "Toke esab ang bang patha66i bole tui rege rege answer dile hobe ? 🤭🤭\n\n" +
      "A66a aktu vlo mone arek bar same answer de 😌"
    );

    return;
  }

  // ✅ SECOND correct attempt
  msg.innerText = "ACCESS GRANTED ✔";
  msg.className = "success";

  setTimeout(() => {
    window.location.href = "terminal.html";
  }, 1500);
}
