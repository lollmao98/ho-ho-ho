const tree = document.getElementById("tree");
const hangBtn = document.getElementById("hangButton");
const cancelBtn = document.getElementById("cancelButton");
const hint = document.getElementById("hint");

const gifts = ["gift1.png", "gift2.png", "gift3.png"];
let isPlacing = false;

function setPlacing(active) {
    isPlacing = active;
    tree.classList.toggle("placing", active);
    hint.hidden = !active;
    cancelBtn.hidden = !active;
    hangBtn.hidden = active;
}
hangBtn.addEventListener("click", () => setPlacing(true));
cancelBtn.addEventListener("click", () => setPlacing(false));

tree.addEventListener("click", (e) => {
    if (!isPlacing) return;