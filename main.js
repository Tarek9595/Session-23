//  temp => (16 - 29)
//  ON/Off
// Temp +
// Temp -
// Speed (1 , 2 , 3 , 3 , 2 , 1)

let toggle = false;
let temp = 16;
let fanForward = 1;
let fanRreverse = 1;

function toggleBtn() {
  if (!toggle) {
    toggle = true;
    console.log("Current fan temp is: " + temp);
    console.log("Current fan speed is: " + fanForward);
    console.log("Air Conditioner if On");
  } else {
    toggle = false;
    temp = 16;
    fanForward = 1;
    console.log("Air Conditioner if Off");
  }
}

function tempMaxToggle() {
  if (toggle) {
    if (temp >= 16 && temp < 29) {
      temp++;
    }
    console.log("Current fan temp is: " + temp);
  }
}
function tempMinToggle() {
  if (toggle) {
    if (temp > 16 && temp <= 29) {
      temp--;
    }
    console.log("Current fan temp is: " + temp);
  }
}
function fanToggle() {
  if (toggle) {
    fanForward += fanRreverse;
    if (fanForward === 3) {
      fanRreverse--;
    }
    if (fanForward === 1) {
      fanRreverse = 1;
    }
    console.log("Current fan speed is: " + fanForward);
  }
}
