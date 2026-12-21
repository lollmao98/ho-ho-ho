const firebaseConfig = {
  apiKey: "AIzaSyBTsYZ9v3maI-48cC9v8Hht0GgD3MkcvfM",
  authDomain: "noelle-57b16.firebaseapp.com",
  databaseURL: "https://noelle-57b16-default-rtdb.firebaseio.com",
  projectId: "noelle-57b16",
  storageBucket: "noelle-57b16.firebasestorage.app",
  messagingSenderId: "770533287305",
  appId: "1:770533287305:web:18a89cba00936d8e67ed58"
};

firebase.initializeApp(firebaseConfig);
const notebook = firebase.database().ref("gifts");

const tree = document.getElementById("tree");
const hangBtn = document.getElementById("hangButton");
const cancelBtn = document.getElementById("cancelButton");
const hint = document.getElementById("hint");
const picker = document.getElementById("picker");

const gifts = ["gift1.png", "gift2.png", "gift3.png"];
let isPlacing = false;

function setPlacing(active) {
    isPlacing = active;
    tree.classList.toggle("placing", active);
    hint.hidden = !active;
    picker.hidden = !active;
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

    const selected = document.querySelector('input[name="giftChoice"]:checked');
    const img = document.createElement("img");
    img.src = selected ? selected.value : gifts[0];
    img.className = "gift";
    img.style.left = x + "%";
    img.style.top = y + "%";

    img.addEventListener("click", () => alert(msg));

    tree.appendChild(img);
    setPlacing(false);
});