

const currentDay = new Date().getDay();
const heartLogoLink = document.querySelector(".logo-link");

if (heartLogoLink) {
    if (currentDay === 2 || currentDay === 4) {
        heartLogoLink.style.color = "#7bff47"; 
    } else {
        heartLogoLink.style.color = "#c3cbd8"; 
    }
}
