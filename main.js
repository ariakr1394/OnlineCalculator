function main() {
    let fn = "";
    let sn = "";
    let op = "";
    let ke = "";
    let oc = false;
    let nt = false;
    let fi = false;
    let re;

    let buttons = document.querySelectorAll("button");

    buttons.forEach(function(button) {
        button.addEventListener("click", function() {
            ke = this.id;
            
            if(ke == "+" || ke == "-" || ke == "*" || ke == "/"){
                if(!nt && !fi && fn != ""){
                    oc = true;
                    document.getElementById("display").innerHTML = ke;
                    op = ke;
                }
            }
            if(!oc && ke <= "9" && ke >= "0" && !fi){
                fn += ke;
                document.getElementById("display").innerHTML = fn;
            }
            if(oc && ke <= "9" && ke >= "0" && !fi){
                sn += ke;
                document.getElementById("display").innerHTML = sn;
                nt = true;
            }
            if(nt && ke == "enter"){
                fi = true;
                let fnn = Number(fn);
                let snn = Number(sn);
                switch(op){
                    case "+":
                        re = fnn + snn;
                        document.getElementById("display").innerHTML = ` = ${String(re)}`;
                        break;
                    case "-":
                        re = fnn - snn;
                        document.getElementById("display").innerHTML = ` = ${String(re)}`;
                        break;
                    case "*":
                        re = fnn * snn;
                        document.getElementById("display").innerHTML = ` = ${String(re)}`;
                        break;
                    case "/":
                        re = fnn / snn;
                        document.getElementById("display").innerHTML = ` = ${String(re)}`;
                        break;
                }
            }
            if(fi && ke == "clear"){
                document.getElementById("display").innerHTML = "";
                fn = "";
                sn = "";
                op = "";
                oc = false;
                nt = false;
                fi = false;
                re = 0;
            }
        });
    });
}

main();
