let inp=document.getElementById("inp").value;
function clickno(val){
    document.getElementById("inp").value+=val;

}
function AllClear(){
    document.getElementById("inp").value="";
}
function equal(){
    let text=document.getElementById("inp").value;
    let result=eval(text);
    document.getElementById("inp").value=result;
}
// function deletee(){
// document.getElementById("inp").value = document.getElementById("inp").value.slice(0,-1);

// }
