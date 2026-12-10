
document.getElementById("pdfBtn").addEventListener("click", () => window.print());

document.body.insertAdjacentHTML("beforeend", `
    <div id="mailModal" class="modal">
        <div class="modal-content">
            <h3>Pošalji mailom</h3>
            <input type="email" id="mailInput" placeholder="vas@email.com" />
            <div class="modal-buttons">
                <button id="mailSend">Pošalji</button>
                <button id="mailCancel">Poništi</button>
            </div>
        </div>
    </div>`);

const mailModal = document.getElementById("mailModal");
const mailInput = document.getElementById("mailInput");

document.getElementById("mailBtn").addEventListener("click", () => {
    mailModal.style.display = "block";
    mailInput.value = "";
    mailInput.focus();
});

document.getElementById("mailCancel").addEventListener("click", () => {
    mailModal.style.display = "none";
});

window.addEventListener("click", e => {
    if (e.target === mailModal) mailModal.style.display = "none";
});

document.getElementById("mailSend").addEventListener("click", () => {
    const email = mailInput.value.trim();
    if (!email || !mailInput.checkValidity()) {
        alert("Unesite ispravnu e-mail adresu.");
        return;
    }

    let tekst = "Pozdrav,\n\nŠaljem Vam sadržaj sa stranice: " + document.title + ".\n";
    const kolone = document.querySelectorAll(".column");
    if (typeof window.sadrzajZaMail === "function") {
        tekst += window.sadrzajZaMail();
    } else if (kolone.length) {
        kolone.forEach(k => {
            tekst += "\n" + k.querySelector("h2").textContent + ":\n";
            k.querySelectorAll(".task").forEach(t => { tekst += "- " + t.textContent + "\n"; });
        });
    } else {
        tekst += "\n(Snimite ploču kao PDF ili sliku pa je priložite ovoj poruci.)\n";
    }

    window.location.href = "mailto:" + encodeURIComponent(email) +
        "?subject=" + encodeURIComponent(document.title) +
        "&body=" + encodeURIComponent(tekst);
    mailModal.style.display = "none";
});
