// Get modal elements
const modal = document.getElementById("albumModal");
const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalArtist = document.getElementById("modal-artist");
const closeBtn = document.querySelector(".close");

// Attach click event to each album
document.querySelectorAll(".album").forEach(album => {
    album.addEventListener("click", () => {
        const imgSrc = album.querySelector("img").src;
        const title = album.querySelector("h4").innerText;
        const artist = album.querySelector("p").innerText;

        // Update modal content
        modalImg.src = imgSrc;
        modalTitle.innerText = title;
        modalArtist.innerText = artist;

        // Show modal
        modal.style.display = "block";
    });
});

// Close modal when clicking on close button
closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

// Close modal when clicking outside the modal content
window.addEventListener("click", event => {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});
