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
            if(ke == "." && (oc ? sn.includes(".") : fn.includes("."))){
                return;
            }
            if(ke <= "9" && ke >= "0" || ke == "." ){
                if(!fi && !oc){
                    fn += ke;
                    document.getElementById("display").innerHTML = fn;
                }
            }
            if(ke <= "9" && ke >= "0" || ke == "." ){
                if(!fi && oc){
                    sn += ke;
                    document.getElementById("display").innerHTML = sn;
                    nt = true;
                }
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
            if(ke == "clear"){
                document.getElementById("display").innerHTML = "";
                fn = "";
                sn = "";
                op = "";
                oc = false;
                nt = false;
                fi = false;
                re = 0;
            }
            if(ke == "backspace" && !fi){
                if(!nt && fn != ""){
                    fn = fn.slice(0, -1);
                    document.getElementById("display").innerHTML = fn;
                }
                else if(nt && sn != ""){
                    sn = sn.slice(0, -1);
                    document.getElementById("display").innerHTML = sn;
                }
                else if(!oc){
                    return;
                }
                
            }
        });
    });
}

main();
