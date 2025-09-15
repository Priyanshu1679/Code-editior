let modebtn = document.querySelector("#mode");

let currmode = "light";// dark 

modebtn.addEventListener("click", () => {
  
  if(currmode === "light"){
    currmode = "dark";
    document.querySelector("body").style.background = "black";
  }
  else{
    currmode = "light";
    document.querySelector("body").style.background = "white";
  }
 
  console.log(currmode);

})

