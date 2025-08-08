document.addEventListener("DOMContentLoaded", 
    function () {
    const watchButton = document.getElementById("watchButton");
    const videoPopup = document.getElementById("videoPopup");
    const closePopup = document.getElementById("closePopup");
    const trailerVideo = document.getElementById("trailerVideo");

    watchButton.addEventListener("click", function () {
    videoPopup.classList.remove("hidden");
    trailerVideo.play();
    });

    closePopup.addEventListener("click", function () {
    trailerVideo.pause();
    trailerVideo.currentTime = 0;
    videoPopup.classList.add("hidden");
    });
});