const imagesDiv = document.querySelectorAll("section div");
function openImage(index) {
    // Réinitialisation
    imagesDiv.forEach(div => {
        div.classList.remove("divActive");
        const btns = div.querySelectorAll(
            ".btn-close, .btn-prev, .btn-next"
        );
        btns.forEach(btn => btn.remove());
    });
    const currentDiv = imagesDiv[index];
    currentDiv.classList.add("divActive");
    // Bouton fermer
    const closeBtn = document.createElement("button");
    closeBtn.classList.add("btn-close");
    closeBtn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
            <path d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z"/>
        </svg>
    `;
    // Bouton précédent
    const prevBtn = document.createElement("button");
    prevBtn.classList.add("btn-prev");
    prevBtn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
            <path d="M201.4 297.4C188.9 309.9 188.9 330.2 201.4 342.7L361.4 502.7C373.9 515.2 394.2 515.2 406.7 502.7C419.2 490.2 419.2 469.9 406.7 457.4L269.3 320L406.6 182.6C419.1 170.1 419.1 149.8 406.6 137.3C394.1 124.8 373.8 124.8 361.3 137.3L201.3 297.3z"/>
        </svg>
    `;
    // Bouton suivant
    const nextBtn = document.createElement("button");
    nextBtn.classList.add("btn-next");
    nextBtn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
            <path d="M439.1 297.4C451.6 309.9 451.6 330.2 439.1 342.7L279.1 502.7C266.6 515.2 246.3 515.2 233.8 502.7C221.3 490.2 221.3 469.9 233.8 457.4L371.2 320L233.9 182.6C221.4 170.1 221.4 149.8 233.9 137.3C246.4 124.8 266.7 124.8 279.2 137.3L439.2 297.3z"/>
        </svg>
    `;
    currentDiv.append(closeBtn, prevBtn, nextBtn);
    // Fermer
    closeBtn.addEventListener("click", e => {
        e.stopPropagation();
        currentDiv.classList.remove("divActive");
        closeBtn.remove();
        prevBtn.remove();
        nextBtn.remove();
    });
    // Photo précédente
    prevBtn.addEventListener("click", e => {
        e.stopPropagation();
        let prevIndex = index - 1;
        // Retour à la dernière image si on est sur la première
        if (prevIndex < 0) {
            prevIndex = imagesDiv.length - 1;
        }
        openImage(prevIndex);
    });
    // Photo suivante
    nextBtn.addEventListener("click", e => {
        e.stopPropagation();
        let nextIndex = index + 1;
        // Retour à la première image si on est sur la dernière
        if (nextIndex >= imagesDiv.length) {
            nextIndex = 0;
        }
        openImage(nextIndex);
    });
}

// Ouverture au clic
imagesDiv.forEach((div, index) => {
    div.addEventListener("click", () => {
        openImage(index);
    });
});