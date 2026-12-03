document.addEventListener("keydown", function(event) {

    const key = event.key;

    if (key >= "0" && key <= "9") {
        document.getElementById(key).click();
    }

    else if (["+", "-", "*", "/"].includes(key)) {
        document.getElementById(key).click();
    }

    else if (key === "Enter") {
        document.getElementById("enter").click();
    }
    
    else if (key === "Escape") {
        document.getElementById("clear").click();
    }

    else if (key === ".") {
        document.getElementById(".").click();
    }

    else if (key === "Backspace") {
        document.getElementById("backspace").click();
    }

    else if (key === "%") {
        document.getElementById("%").click();
    }
    else if (key === "^") {
        document.getElementById("x2").click();
    }

});
