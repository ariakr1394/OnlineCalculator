function main() {
    let fn = "";
    let sn = "";
    let op = "";
    let ke = ""; 
    let oc = false;
    let nt = false;
    let ob = false;
    let ot = "";

    let buttons = document.querySelectorAll("button");

    buttons.forEach(function(button) {
        button.addEventListener("click", function() {
            ke = this.id;
            
            if(ke == "+" || ke == "-" || ke == "*" || ke == "/" || ke == "%" || ke == "x2"){
                if(!nt && fn != ""){
                    oc = true;
                    if(ke == "+") ot = "+";
                    else if(ke == "-") ot = "-";
                    else if(ke == "*") ot = "×";
                    else if(ke == "/") ot = "÷";
                    else if(ke == "%") ot = "%";
                    else if(ke == "x2") ot = "x²";
                    document.getElementById("display").innerHTML = ot;
                    ot = "";
                    op = ke;
                }
            }
            if(ke == "." && (oc ? sn.includes(".") : fn.includes("."))){
                return;
            }
            if((ke <= "9" && ke >= "0") || ke == "."){
                if(!oc && !nt && !ob){
                    fn += ke;
                    document.getElementById("display").innerHTML = fn;

                }
            }
            if((ke <= "9" && ke >= "0") || ke == "." ){
                if(oc){
                    sn += ke;
                    document.getElementById("display").innerHTML = sn;
                    nt = true;
                }
            }
            if(nt && ke == "enter"){
                let fnn = Number(fn);
                let snn = Number(sn);
                switch(op){
                    case "+":
                        fnn = fnn + snn;
                        fn = String(fnn);
                        document.getElementById("display").innerHTML = fn;
                        sn = "";
                        op = "";
                        oc = false;
                        nt = false;
                        ob = false;
                        break;
                    case "-":
                        fnn = fnn - snn;
                        fn = String(fnn);
                        document.getElementById("display").innerHTML = fn;
                        sn = "";
                        op = "";
                        oc = false;
                        nt = false;
                        ob = false;
                        break;
                    case "*":
                        fnn = fnn * snn;
                        fn = String(fnn);
                        document.getElementById("display").innerHTML = fn;
                        sn = "";
                        op = "";
                        oc = false;
                        nt = false;
                        ob = false;
                        break;
                    case "/":
                        fnn = fnn / snn;
                        fn = String(fnn);
                        document.getElementById("display").innerHTML = fn;
                        sn = "";
                        op = "";
                        oc = false;
                        nt = false;
                        ob = false;
                        break;
                    case "%":
                        fnn = fnn * snn / 100;
                        fn = String(fnn);
                        document.getElementById("display").innerHTML = fn;
                        sn = "";
                        op = "";
                        oc = false;
                        nt = false;
                        ob = false;
                        break;
                    case "x2":
                        fnn = fnn ** snn;
                        fn = String(fnn);
                        document.getElementById("display").innerHTML = fn;
                        sn = "";
                        op = "";
                        oc = false;
                        nt = false;
                        ob = false;
                        break;
                }
            }
            if(ke == "clear"){
                document.getElementById("display").innerHTML = "";
                fn = "";
                sn = "";
                op = "";
                oc = false;
                nt = false;
                ob = false;
            }
            if(ke == "backspace"){
                if(nt && sn != ""){
                    sn = sn.slice(0, -1);
                    document.getElementById("display").innerHTML = sn;
                }
                else if(!nt && oc){
                    op = "";
                    oc = false;
                    ob = true;
                    document.getElementById("display").innerHTML = "";
                }
                else if(!nt && fn != "" && !ob){
                    fn = fn.slice(0, -1);
                    document.getElementById("display").innerHTML = fn;
                }
                
            }
            console.log(`
                Clicked key: ${ke}
                First Number: ${fn}
                Second Number: ${sn}
                Oprator: ${op}
            `)
        });
    });
}

main();
