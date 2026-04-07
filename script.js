function repeatText() {
    let input = document.querySelector("#input").value;
    let count = Number(document.querySelector("#count").value);
    let output = document.querySelector("#output");

    if (input === "" || count <= 0) {
        alert("Please enter valid data!");
        return;
    }

    let result = "";

    for (let i = 0; i < count; i++) {
        result += input + "\n";
    }

    if (count > 100000) {
    alert("Max limit is 10000!");
    return;
    }

    output.innerText = result;
}

function clearText(){
    document.querySelector("#output").innerHTML = "";
    document.querySelector(".btn-success").innerText = "Copy Text";
}

function copyText() {
    let output = document.querySelector("#output").innerText;

    navigator.clipboard.writeText(output)
        .then(() => {
            document.querySelector(".btn-success").innerText = "Copied! ✅";
        })
        .catch(() => {
            document.querySelector(".btn-success").innerText = "Copied! ❌";
        });
}