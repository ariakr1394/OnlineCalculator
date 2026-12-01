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

});
