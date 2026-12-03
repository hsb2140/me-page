
const artwork = document.querySelector(".decontextualized-image");

if (artwork) {
    const positions = [
        { top: "5%", left: "5%" },
        { top: "5%", right: "5%" },
        { bottom: "5%", left: "5%" },
        { bottom: "5%", right: "5%" },
        { top: "40%", left: "40%" }
    ];

    const randomIndex = Math.floor(Math.random() * positions.length);
    const chosenPosition = positions[randomIndex];

    artwork.style.position = "fixed";
    artwork.style.maxWidth = "45vw";
    artwork.style.maxHeight = "45vh";
    artwork.style.width = "auto";
    artwork.style.height = "auto";

  
    Object.assign(artwork.style, chosenPosition);
}
