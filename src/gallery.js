
const gallery = document.getElementById("gallery");
export let allImages = [];

export function renderImages(images) {
  images.forEach((img) => {
    const imageElement = document.createElement("img");
    imageElement.src = `https://picsum.photos/300/200?random=${Date.now() + Math.random()}`;
    imageElement.alt = img.author;
    gallery.appendChild(imageElement);
    allImages.push(imageElement);
  });
}

export function clearGallery() {
  gallery.innerHTML = "";
  allImages = [];
}

export function removeLastImage() {
  const lastImage = allImages.pop();
  if (lastImage) gallery.removeChild(lastImage);
}

export function reverseGallery() {
  allImages.reverse();
  gallery.innerHTML = "";
  allImages.forEach((img) => gallery.appendChild(img));
}

export function shuffleGallery() {
  for (let i = allImages.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [allImages[i], allImages[j]] = [allImages[j], allImages[i]];
  }
  gallery.innerHTML = "";
  allImages.forEach((img) => gallery.appendChild(img));
}
