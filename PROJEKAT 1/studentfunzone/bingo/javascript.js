const tabela = document.getElementById("bingoTable");
const poruka = document.getElementById("bingoMsg");
const polja = Array.from(tabela.querySelectorAll("td"));
const STORAGE = "bingoOznacena";

function pogodak() {
    const m = polja.map(td => td.classList.contains("marked"));
    const linije = [];
    for (let i = 0; i < 5; i++) {
        linije.push([0, 1, 2, 3, 4].map(j => i * 5 + j));
        linije.push([0, 1, 2, 3, 4].map(j => j * 5 + i));
    }
    linije.push([0, 6, 12, 18, 24], [4, 8, 12, 16, 20]);
    return linije.filter(l => l.every(k => m[k]));
}

function osvjezi() {
    polja.forEach(td => td.classList.remove("win"));
    const linije = pogodak();
    linije.forEach(l => l.forEach(k => polja[k].classList.add("win")));
    poruka.textContent = linije.length ? "BINGO! Imate 5 u nizu!" : "";
    poruka.classList.toggle("show", linije.length > 0);
    try {
        localStorage.setItem(STORAGE, JSON.stringify(
            polja.map((td, i) => td.classList.contains("marked") ? i : -1).filter(i => i >= 0)));
    } catch (e) {}
}

polja.forEach(td => {
    td.setAttribute("tabindex", "0");
    td.addEventListener("click", () => {
        if (td.classList.contains("free")) return;
        td.classList.toggle("marked");
        osvjezi();
    });
    td.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); td.click(); }
    });
});

document.getElementById("resetBtn").addEventListener("click", () => {
    polja.forEach(td => { if (!td.classList.contains("free")) td.classList.remove("marked"); });
    osvjezi();
});

try {
    (JSON.parse(localStorage.getItem(STORAGE)) || []).forEach(i => polja[i] && polja[i].classList.add("marked"));
} catch (e) {}
osvjezi();

window.sadrzajZaMail = function () {
    let t = "\nBingo kartica (x = označeno):\n";
    polja.forEach((td, i) => {
        t += (td.classList.contains("marked") ? "[x] " : "[ ] ") + td.textContent + "\n";
    });
    if (pogodak().length) t += "\nBINGO! 5 u nizu!\n";
    return t;
};
