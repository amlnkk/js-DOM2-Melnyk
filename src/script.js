const gallery = document.getElementById("gallery");
const loadMoreBtn = document.getElementById("loadMore");
const clearBtn = document.getElementById("clearGallery");
const removeLastBtn = document.getElementById("removeLast");
const reverseBtn = document.getElementById("reverseGallery");
const shuffleBtn = document.getElementById("shuffleGallery");

let allImages = []; // Масив для збереження елементів <img>
let page = 1; // Щоб отримувати різні картинки при наступних запитах

// Функція для отримання картинок з API
async function fetchImages(count = 4) {
  try {
    const response = await fetch(
      `https://picsum.photos/v2/list?page=${page}&limit=${count}`
    );
    const data = await response.json();
    page++; // Наступна сторінка для нових картинок
    return data;
  } catch (error) {
    console.error("Помилка при завантаженні картинок:", error);
    return [];
  }
}

// Функція для відображення картинок на сторінці
function renderImages(images) {
  images.forEach((img) => {
    const imageElement = document.createElement("img");
    // Генеруємо унікальний URL з random, щоб картинки не повторювалися
    imageElement.src = `https://picsum.photos/300/200?random=${
      Date.now() + Math.random()
    }`;
    imageElement.alt = img.author;
    gallery.appendChild(imageElement);
    allImages.push(imageElement);
  });
}

// Початкове завантаження 4 картинок
fetchImages().then(renderImages);

// Кнопка "Завантажити ще 4 картинки"
loadMoreBtn.addEventListener("click", async () => {
  const newImages = await fetchImages();
  renderImages(newImages);
});

// Кнопка "Очистити галерею"
clearBtn.addEventListener("click", () => {
  gallery.innerHTML = "";
  allImages = [];
});

// Кнопка "Видалити останню картинку"
removeLastBtn.addEventListener("click", () => {
  const lastImage = allImages.pop();
  if (lastImage) gallery.removeChild(lastImage);
});

// Кнопка "Перевернути галерею"
reverseBtn.addEventListener("click", () => {
  allImages.reverse();
  gallery.innerHTML = "";
  allImages.forEach((img) => gallery.appendChild(img));
});

// Кнопка "Перемішати галерею"
shuffleBtn.addEventListener("click", () => {
  for (let i = allImages.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [allImages[i], allImages[j]] = [allImages[j], allImages[i]];
  }
  gallery.innerHTML = "";
  allImages.forEach((img) => gallery.appendChild(img));
});
