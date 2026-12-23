// Récupérer les éléments HTML
const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const encodeBtn = document.getElementById("encodeBtn");
const decodeBtn = document.getElementById("decodeBtn");
const clearBtn = document.getElementById("clearBtn");
const copyBtn = document.getElementById("copyBtn");
const message = document.getElementById("message");

// Encoder le texte en Base64 (avec prise en charge des accents)
function encodeText(text) {
    const bytes = new TextEncoder().encode(text);
    let binary = "";

    bytes.forEach(byte => {
        binary += String.fromCharCode(byte);
    });

    return btoa(binary);
}

// Décoder le texte Base64
function decodeText(text) {
    const binary = atob(text);
    const bytes = Uint8Array.from(binary, char => char.charCodeAt(0));

    return new TextDecoder().decode(bytes);
}

// Bouton Encoder
encodeBtn.addEventListener("click", () => {
    try {
        outputText.value = encodeText(inputText.value);
        message.textContent = "Texte encodé avec succès.";
    } catch (error) {
        message.textContent = "Impossible d'encoder ce texte.";
    }
});

// Bouton Décoder
decodeBtn.addEventListener("click", () => {
    try {
        outputText.value = decodeText(inputText.value.trim());
        message.textContent = "Texte décodé avec succès.";
    } catch (error) {
        outputText.value = "";
        message.textContent = "Texte Base64 invalide.";
    }
});

// Bouton Effacer
clearBtn.addEventListener("click", () => {
    inputText.value = "";
    outputText.value = "";
    message.textContent = "";
});

// Copier le résultat
copyBtn.addEventListener("click", async () => {
    if (outputText.value === "") {
        message.textContent = "Aucun résultat à copier.";
        return;
    }

    try {
        await navigator.clipboard.writeText(outputText.value);
        message.textContent = "Résultat copié.";
    } catch (error) {
        outputText.select();
        document.execCommand("copy");
        message.textContent = "Résultat copié.";
    }
});
