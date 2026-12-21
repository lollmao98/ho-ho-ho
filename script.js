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

    const msg = prompt("Write a message for this gift:");
    if (!msg) return;

    const rect = tree.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    const img = document.createElement("img");
    img.src = gifts[Math.floor(Math.random() * gifts.length)];
    img.className = "gift";
    img.style.left = x + "%";
    img.style.top = y + "%";

    img.addEventListener("click", () => alert(msg));

    tree.appendChild(img);
    setPlacing(false);
});