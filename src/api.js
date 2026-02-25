
let page = 1;

export async function fetchImages(count = 4) {
  try {
    const response = await fetch(
      `https://picsum.photos/v2/list?page=${page}&limit=${count}`,
    );
    const data = await response.json();
    page++;
    return data;
  } catch (error) {
    console.error("Помилка при завантаженні картинок:", error);
    return [];
  }
}
