let noOfDrumBtns = document.querySelectorAll(".drum").length;


for (let i = 0; i < noOfDrumBtns; i++) {

  document.querySelectorAll(".drum")[i].addEventListener("click", function () {

    let buttonInnerHTML = this.innerHTML;

     switch (buttonInnerHTML) {
      case "w":
        let tom1 = new Audio("sounds/tom-1.mp3");
        tom1.play();

      break;

      case "a":
        let tom2 = new Audio("sounds/tom-2.mp3");
        tom2.play();

      break;

      case "s":
        let tom3 = new Audio("sounds/tom-3.mp3");
        tom3.play();
      
      break;

      case "d":
        let tom4 = new Audio("sounds/tom-4.mp3");
        tom4.play();

      break;


      case "j":
        let snare = new Audio("sounds/snare.mp3");
        snare.play();

      break;


      case "k":
        let crash = new Audio("sounds/crash.mp3");
        crash.play();

      break;

      case "l":
        let kickBass = new Audio("sounds/kick-bass.mp3");
        kickBass.play();

      break;

      default: console.log(buttonInnerHTML);

    }

  });
};


document.addEventListener("keypress", function(event) {
  let keyPresses = event.key;


  switch (keyPresses) {   
     case "w":
      let tom1 = new Audio("sounds/tom-1.mp3");
      tom1.play();

    break;

      case "a":
        let tom2 = new Audio("sounds/tom-2.mp3");
        tom2.play();

      break;

      case "s":
        let tom3 = new Audio("sounds/tom-3.mp3");
        tom3.play();
      
      break;

      case "d":
        let tom4 = new Audio("sounds/tom-4.mp3");
        tom4.play();

      break;


      case "j":
        let snare = new Audio("sounds/snare.mp3");
        snare.play();

      break;


      case "k":
        let crash = new Audio("sounds/crash.mp3");
        crash.play();

      break;

      case "l":
        let kickBass = new Audio("sounds/kick-bass.mp3");
        kickBass.play();

      break;

      default: console.log(event);

  }     
});


//**document.querySelector(".set").addEventListener("click", function () {alert("I got clicked!");});**//


//this.style.color = "white"


//let noOfDrumBtns = document.querySelectorAll(".drum").length;


//for (let i = 0; i < noOfDrumBtns; i++) {

  //document.querySelectorAll(".drum")[i].addEventListener("click", function () {

    //if (this.classList.contains("w")) {
      //let tom1 = new Audio("sounds/tom-1.mp3");
      //tom1.play();
    //}

  //});
//}

