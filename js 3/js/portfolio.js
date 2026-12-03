
const today = new Date();
const day = today.getDay(); // Sunday = 0, Monday = 1, ... Saturday = 6

const dailyHeading = document.getElementById("daily-heading");
const dailyMessage = document.getElementById("daily-message");

if (day === 0) {
    dailyHeading.textContent = "Sunday";
    dailyMessage.textContent = "Yay its Sunday";
} else if (day === 1) {
    dailyHeading.textContent = "Monday";
    dailyMessage.textContent = "Boo its Sunday";
} else if (day === 2) {
    dailyHeading.textContent = "Tuesday";
    dailyMessage.textContent = "Class today";
} else if (day === 3) {
    dailyHeading.textContent = "Wednesday";
    dailyMessage.textContent = "Yay its Hump Day";
} else if (day === 4) {
    dailyHeading.textContent = "Thursday";
    dailyMessage.textContent = "Class today";
} else if (day === 5) {
    dailyHeading.textContent = "Friday";
    dailyMessage.textContent = "Yay its Friday!";
} else if (day === 6) {
    dailyHeading.textContent = "Saturday";
    dailyMessage.textContent = "Yay its Saturday";
}
