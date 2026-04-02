import { fetchImagesData } from './api.js';
import { 
    loadMoreBtn, 
    clearBtn, 
    removeLastBtn, 
    reverseBtn, 
    renderImages, 
    clearGalleryDOM, 
    removeLastImageDOM, 
    reverseGalleryDOM,
    setLoadMoreState
} from './ui.js';

let currentPage = 1; 
const limit = 4;    

async function fetchImages() {
    try {
        setLoadMoreState(true); // Вмикаємо стан завантаження
        
        // Отримуємо дані через API модуль
        const data = await fetchImagesData(currentPage, limit);
        
        // Малюємо інтерфейс через UI модуль
        renderImages(data);
        
        currentPage++;
    } catch (error) {
        console.error("Сталася помилка:", error);
        alert("Не вдалося завантажити зображення. Перевірте консоль.");
    } finally {
        setLoadMoreState(false); // Вимикаємо стан завантаження
    }
}

// Додаємо слухачів подій
loadMoreBtn.addEventListener('click', fetchImages);

clearBtn.addEventListener('click', () => {
    clearGalleryDOM(); 
    currentPage = 1;  // Скидаємо сторінку при очищенні
});

removeLastBtn.addEventListener('click', removeLastImageDOM);

reverseBtn.addEventListener('click', reverseGalleryDOM);

// Запускаємо при завантаженні сторінки
document.addEventListener('DOMContentLoaded', fetchImages);