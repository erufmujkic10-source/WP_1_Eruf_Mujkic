const tacno = {
    q1: ["b"],
    q2: ["a", "b", "d"],
    q3: ["b"],
    q4: ["a", "b", "c"],
    q5: ["b"]
};
const ukupno = Object.keys(tacno).length;
const rezultat = document.getElementById("result");
let zadnjiRezultat = "";

function provjeri() {
    let bodovi = 0;
    document.querySelectorAll(".question-block").forEach(blok => {
        const q = blok.dataset.q;
        const odabrano = Array.from(blok.querySelectorAll("input:checked")).map(i => i.value);
        const ok = odabrano.length === tacno[q].length && odabrano.every(v => tacno[q].includes(v));
        if (ok) bodovi++;
        blok.classList.toggle("correct", ok);
        blok.classList.toggle("wrong", !ok);
        blok.querySelectorAll(".opt").forEach(o => {
            const v = o.querySelector("input").value;
            o.classList.toggle("is-right", tacno[q].includes(v));
        });
    });
    zadnjiRezultat = "Osvojili ste " + bodovi + " od " + ukupno + " poena!";
    rezultat.textContent = zadnjiRezultat;
    rezultat.classList.add("show");
}

document.getElementById("checkBtn").addEventListener("click", provjeri);

document.getElementById("resetBtn").addEventListener("click", () => {
    document.getElementById("quizForm").reset();
    document.querySelectorAll(".question-block").forEach(b => b.classList.remove("correct", "wrong"));
    document.querySelectorAll(".opt").forEach(o => o.classList.remove("is-right"));
    rezultat.textContent = "";
    rezultat.classList.remove("show");
    zadnjiRezultat = "";
});

window.sadrzajZaMail = function () {
    let t = "\n";
    document.querySelectorAll(".question-block").forEach(blok => {
        const odg = Array.from(blok.querySelectorAll("input:checked"))
            .map(i => i.parentElement.textContent.trim()).join(", ");
        t += blok.querySelector("legend").textContent.trim() + "\n  Odgovor: " + (odg || "-") + "\n";
    });
    if (zadnjiRezultat) t += "\n" + zadnjiRezultat + "\n";
    return t;
};
