export const gallery = document.getElementById('gallery');
export const loadMoreBtn = document.getElementById('load-more');
export const clearBtn = document.getElementById('clear-gallery');
export const removeLastBtn = document.getElementById('remove-last');
export const reverseBtn = document.getElementById('reverse-gallery');

export function renderImages(images) {
    images.forEach(imgData => {
        const img = document.createElement('img');
        img.src = `https://picsum.photos/id/${imgData.id}/300/200`; 
        img.alt = `Photo by ${imgData.author}`;
        img.classList.add('gallery-item');
        gallery.appendChild(img);
    });
}

export function clearGalleryDOM() {
    gallery.innerHTML = '';
}

export function removeLastImageDOM() {
    const lastImg = gallery.lastElementChild;
    if (lastImg) {
        lastImg.remove();
    } else {
        alert("Галерея вже порожня!");
    }
}

export function reverseGalleryDOM() {
    const imagesArray = Array.from(gallery.children);
    if (imagesArray.length === 0) return;
    
    gallery.innerHTML = '';
    imagesArray.reverse().forEach(img => {
        gallery.appendChild(img);
    });
}

// Додаткова функція для керування станом кнопки під час завантаження
export function setLoadMoreState(isLoading) {
    if (isLoading) {
        loadMoreBtn.disabled = true;
        loadMoreBtn.textContent = 'Завантаження...';
    } else {
        loadMoreBtn.disabled = false;
        loadMoreBtn.textContent = 'Завантажити ще';
    }
}