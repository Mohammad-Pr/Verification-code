
var gh = 30;
function spss(){
    gh = gh-1; 
    if(gh == 29){
    setInterval(spss,1000);
}
    gh = document.getElementById("spfff_id").innerHTML = gh;
if( gh == 0){
  gh = 0;
  clearInterval(spss,1000)

    alert("کد باطل شد")
}
}
function send(){
document.getElementById("ini1_id").innerHTML = "0";
document.getElementById("ini2_id").innerHTML = "0";
document.getElementById("ini3_id").innerHTML = "0";
document.getElementById("ini4_id").innerHTML = "0";
document.getElementById("ini5_id").innerHTML = "0";
document.getElementById("ini6_id").innerHTML = "0";
alert("با موفقیت ارسال شد");
}