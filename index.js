const photos = [
    { src: "first.jpg", caption: "Първа среща" },
    { src: "special.jpg", caption: "Специален момент" },
    { src: "fun.jpg", caption: "Още един специален момент" },
    { src: "funMore1.jpg", caption: "И още един :))))))" }
];

let current = 0;

function showPhoto(index) {
    const gallery = document.getElementById('gallery');
    gallery.innerHTML = `
        <div class="photo">
            <img src="${photos[index].src}" alt="Photo ${index + 1}">
            <span>${photos[index].caption}</span>
        </div>
    `;
}

document.getElementById('prevBtn').onclick = function() {
    current = (current - 1 + photos.length) % photos.length;
    showPhoto(current);
};

document.getElementById('nextBtn').onclick = function() {
    current = (current + 1) % photos.length;
    showPhoto(current);
};

// Show first photo on load
showPhoto(current);