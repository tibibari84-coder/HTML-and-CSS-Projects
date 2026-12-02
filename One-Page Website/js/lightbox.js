// Open the selected image in the modal and navigate the gallery.
const galleryButtons = Array.from(document.querySelectorAll(".gallery-image"));
const lightbox = document.getElementById("lightbox");
const largeImage = document.getElementById("lightbox-image");
const caption = document.getElementById("lightbox-caption");
const closeButton = document.getElementById("lightbox-close");
let currentIndex = 0;
let lastFocused = null;

function showImage(index) {
    currentIndex = (index + galleryButtons.length) % galleryButtons.length;
    const image = galleryButtons[currentIndex].querySelector("img");
    largeImage.src = image.src;
    largeImage.alt = image.alt;
    caption.textContent = image.alt + " (" + (currentIndex + 1) + " / " + galleryButtons.length + ")";
}

galleryButtons.forEach(function (button, index) {
    button.addEventListener("click", function () {
        lastFocused = button;
        showImage(index);
        lightbox.showModal();
        closeButton.focus();
    });
});

closeButton.addEventListener("click", function () { lightbox.close(); });
document.getElementById("lightbox-prev").addEventListener("click", function () { showImage(currentIndex - 1); });
document.getElementById("lightbox-next").addEventListener("click", function () { showImage(currentIndex + 1); });
lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) {
        const rect = lightbox.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right ||
            event.clientY < rect.top || event.clientY > rect.bottom) lightbox.close();
    }
});
lightbox.addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft") { event.preventDefault(); showImage(currentIndex - 1); }
    if (event.key === "ArrowRight") { event.preventDefault(); showImage(currentIndex + 1); }
});
lightbox.addEventListener("close", function () { if (lastFocused) lastFocused.focus(); });
