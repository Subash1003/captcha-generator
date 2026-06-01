let char="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890";
function random(){
    let s="";
    for(let i=1;i<=6;i++){
        let b=Math.floor(Math.random()*62);
        s=s+char[b];
    }
    document.getElementById("abc").value=s;
}

function compare(){
    let a=document.getElementById("abc").value
    let b=document.getElementById("xyz").value
    if(a==b){
        alert("Captcha valid Successfull.!")
        document.getElementById("xyz").value=""
    }
    else{
        alert("Invalid Captcha.")
        document.getElementById("xyz").value=""
    }
}

 random();