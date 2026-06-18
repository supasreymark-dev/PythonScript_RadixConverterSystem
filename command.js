document.getElementById("convertBtn").addEventListener("click", convertBinaryToHex);

function convertBinaryToHex() {

    let input = document.getElementById("binaryInput").value.trim();

    // ❌ must not be empty
    if (input === "") {
        alert("Please enter a binary number");
        return;
    }

    // ❌ must NOT mix spaces and hyphens
    if (input.includes(" ") && input.includes("-")) {
        alert("Do not mix spaces and hyphens in the same input");
        return;
    }

    // detect separator type
    let cleaned = input;

    // remove allowed separators
    cleaned = cleaned.replace(/[\s-]/g, "");

    // ❌ only 0 and 1 allowed
    if (!/^[01]+$/.test(cleaned)) {
        alert("The number you typed is not a binary");
        return;
    }

    // 🔧 AUTO PAD to make length divisible by 4
    while (cleaned.length % 4 !== 0) {
        cleaned = "0" + cleaned;
    }

    // convert to hex
    const hexadecimal = "0x" + parseInt(cleaned, 2)
        .toString(16)
        .toUpperCase();

    document.getElementById("hexOutput").value = hexadecimal;
}