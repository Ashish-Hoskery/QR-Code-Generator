function Generate() {
    const input = document.getElementById("ashish1").value.trim();

    if (input === "") {
        alert("Please enter some text or URL!");
        return;
    }

    // Remove existing QR code if present
    const qrContainer = document.getElementById("qr-container");
    qrContainer.innerHTML = ""; // clear previous QR code

    // Create a new image element
    const qrCode = document.createElement("img");
    qrCode.src = `https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(input)}&size=200x200`;

    // Append to QR container
    qrContainer.appendChild(qrCode);
}
