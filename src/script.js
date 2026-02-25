
import { fetchImages } from "./api.js";
import {
  renderImages,
  clearGallery,
  removeLastImage,
  reverseGallery,
  shuffleGallery,
} from "./gallery.js";

const loadMoreBtn = document.getElementById("loadMore");
const clearBtn = document.getElementById("clearGallery");
const removeLastBtn = document.getElementById("removeLast");
const reverseBtn = document.getElementById("reverseGallery");
const shuffleBtn = document.getElementById("shuffleGallery");

// Початкове завантаження
fetchImages().then(renderImages);

loadMoreBtn.addEventListener("click", async () => {
  const newImages = await fetchImages();
  renderImages(newImages);
});

clearBtn.addEventListener("click", clearGallery);
removeLastBtn.addEventListener("click", removeLastImage);
reverseBtn.addEventListener("click", reverseGallery);
shuffleBtn.addEventListener("click", shuffleGallery);
