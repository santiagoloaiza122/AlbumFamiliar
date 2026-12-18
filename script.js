// AGREGA TUS FOTOGRAFÍAS AQUÍ.
// Copia cada imagen dentro de la carpeta "fotos" y escribe su nombre exacto.
// Ejemplo: { archivo: "fotos/abuela.jpg", titulo: "Un día especial", fecha: "Diciembre de 2026", descripcion: "Un recuerdo para siempre." }

const fotos = [
{
 archivo: "fotos/foto001.jpeg"
},
{
 archivo: "fotos/foto002.jpeg"
},
{
 archivo: "fotos/foto003.jpeg"
},
{
 archivo: "fotos/foto004.jpeg"
},
{
 archivo: "fotos/foto005.jpeg"
},
{
 archivo: "fotos/foto006.jpeg"
},
{
 archivo: "fotos/foto008.jpeg"
},
{
 archivo: "fotos/foto009.jpeg"
},
{
 archivo: "fotos/foto010.jpeg"
},
{
 archivo: "fotos/foto011.jpeg"
},
{
 archivo: "fotos/foto012.jpeg"
},
{
 archivo: "fotos/foto013.jpeg"
},
{
 archivo: "fotos/foto014.jpeg"
},
{
 archivo: "fotos/foto015.jpeg"
},
{
 archivo: "fotos/foto016.jpeg"
},
{
 archivo: "fotos/foto017.jpeg"
},
{
 archivo: "fotos/foto018.jpeg"
},
{
 archivo: "fotos/foto019.jpeg"
},
{
 archivo: "fotos/foto020.jpeg"
},
{
 archivo: "fotos/foto021.jpeg"
},
{
 archivo: "fotos/foto022.jpeg"
},
{
 archivo: "fotos/foto023.jpeg"
},
{
 archivo: "fotos/foto024.jpeg"
},
{
 archivo: "fotos/foto025.jpeg"
},
{
 archivo: "fotos/foto026.jpeg"
},
{
 archivo: "fotos/foto027.jpeg"
},
{
 archivo: "fotos/foto028.jpeg"
},
{
 archivo: "fotos/foto029.jpeg"
},
{
 archivo: "fotos/foto030.jpeg"
},
{
 archivo: "fotos/foto031.jpeg"
},
{
 archivo: "fotos/foto032.jpeg"
},
{
 archivo: "fotos/foto033.jpeg"
},
{
 archivo: "fotos/foto034.jpeg"
},
{
 archivo: "fotos/foto035.jpeg"
},
{
 archivo: "fotos/foto036.jpeg"
},
{
 archivo: "fotos/foto037.jpeg"
},
{
 archivo: "fotos/foto038.jpeg"
},
{
 archivo: "fotos/foto039.jpeg"
},
{
 archivo: "fotos/foto040.jpeg"
},
{
 archivo: "fotos/foto041.jpeg"
},
{
 archivo: "fotos/foto042.jpeg"
},
{
 archivo: "fotos/foto043.jpeg"
},
{
 archivo: "fotos/foto044.jpeg"
},
{
 archivo: "fotos/foto045.jpeg"
},
{
 archivo: "fotos/foto046.jpeg"
},
{
 archivo: "fotos/foto047.jpeg"
},
{
 archivo: "fotos/foto048.jpeg"
},
{
 archivo: "fotos/foto049.jpeg"
},
{
 archivo: "fotos/foto050.jpg"
},
{
 archivo: "fotos/foto052.jpg"
},
{
 archivo: "fotos/foto053.jpg"
},
{
 archivo: "fotos/foto054.jpg"
},
{
 archivo: "fotos/foto055.jpg"
},
{
 archivo: "fotos/foto056.jpg"
},
{
 archivo: "fotos/foto057.jpg"
},
{
 archivo: "fotos/foto058.jpg"
},
{
 archivo: "fotos/foto059.jpg"
},
{
 archivo: "fotos/foto060.jpg"
},
{
 archivo: "fotos/foto061.jpg"
},
{
 archivo: "fotos/foto062.jpg"
},
{
 archivo: "fotos/foto063.jpg"
},
{
 archivo: "fotos/foto064.jpg"
},
{
 archivo: "fotos/foto065.jpg"
},
{
 archivo: "fotos/foto066.jpg"
},
{
 archivo: "fotos/foto067.jpg"
},
{
 archivo: "fotos/foto068.jpg"
},
{
 archivo: "fotos/foto069.jpg"
},
{
 archivo: "fotos/foto070.jpg"
},
{
 archivo: "fotos/foto071.jpg"
},
{
 archivo: "fotos/foto072.jpg"
},
{
 archivo: "fotos/foto073.jpg"
},
{
 archivo: "fotos/foto074.jpg"
},
{
 archivo: "fotos/foto075.jpg"
},
{
 archivo: "fotos/foto076.jpg"
},
{
 archivo: "fotos/foto077.jpg"
},
{
 archivo: "fotos/foto088.jpg"
},
{
 archivo: "fotos/foto089.jpg"
},
{
 archivo: "fotos/foto090.jpg"
},
{
 archivo: "fotos/foto091.jpg"
},
{
 archivo: "fotos/foto092.jpg"
},
{
 archivo: "fotos/foto093.jpg"
},
{
 archivo: "fotos/foto094.jpg"
},
{
 archivo: "fotos/foto095.jpg"
},
{
 archivo: "fotos/foto096.jpg"
},
{
 archivo: "fotos/foto097.jpg"
},
{
 archivo: "fotos/foto098.jpg"
},
{
 archivo: "fotos/foto099.jpg"
},
{
 archivo: "fotos/foto100.jpg"
},
{
 archivo: "fotos/foto101.jpg"
},
{
 archivo: "fotos/foto102.jpg"
},
{
 archivo: "fotos/foto103.jpg"
},
{
 archivo: "fotos/foto104.jpg"
},
];

const gallery = document.getElementById("gallery");
const photoCount = document.getElementById("photoCount");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
let currentIndex = 0;

function renderGallery() {
  photoCount.textContent = `${fotos.length} ${fotos.length === 1 ? "fotografía" : "fotografías"}`;
  if (fotos.length === 0) {
    gallery.innerHTML = `<div class="empty">Tu álbum está listo para recibir recuerdos.<br>Agrega tus fotos en la carpeta <strong>fotos</strong> y regístralas en <strong>script.js</strong>.</div>`;
    return;
  }

  gallery.innerHTML = "";
  fotos.forEach((foto, index) => {
    const card = document.createElement("figure");
    card.className = "photo-card";
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", `Ver ${foto.titulo}`);
    const img = document.createElement("img");
    img.src = foto.archivo;
    img.alt = foto.titulo;
    img.loading = "lazy";
    button.appendChild(img);
    button.addEventListener("click", () => openPhoto(index));

    const caption = document.createElement("figcaption");
    const title = document.createElement("strong");
    title.textContent = foto.titulo;
    const date = document.createElement("span");
    date.textContent = foto.fecha || "";
    caption.append(title, date);
    card.append(button, caption);
    gallery.appendChild(card);
  });
}

function openPhoto(index) {
  currentIndex = index;
  const foto = fotos[currentIndex];
  lightboxImage.src = foto.archivo;
  lightboxImage.alt = foto.titulo;
  document.getElementById("lightboxTitle").textContent = foto.titulo;
  document.getElementById("lightboxDate").textContent = foto.fecha || "";
  document.getElementById("lightboxDescription").textContent = foto.descripcion || "";
  lightbox.showModal();
}
function changePhoto(step) {
  if (!fotos.length) return;
  openPhoto((currentIndex + step + fotos.length) % fotos.length);
}
document.getElementById("closeLightbox").addEventListener("click", () => lightbox.close());
document.getElementById("previousPhoto").addEventListener("click", () => changePhoto(-1));
document.getElementById("nextPhoto").addEventListener("click", () => changePhoto(1));
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});
document.addEventListener("keydown", (event) => {
  if (!lightbox.open) return;
  if (event.key === "ArrowLeft") changePhoto(-1);
  if (event.key === "ArrowRight") changePhoto(1);
});





// Deslizar el dedo para cambiar de fotografía
let touchStartX = 0;
let touchStartY = 0;

lightbox.addEventListener("touchstart", (event) => {
  touchStartX = event.changedTouches[0].screenX;
  touchStartY = event.changedTouches[0].screenY;
}, { passive: true });

lightbox.addEventListener("touchend", (event) => {
  const touchEndX = event.changedTouches[0].screenX;
  const touchEndY = event.changedTouches[0].screenY;

  const differenceX = touchStartX - touchEndX;
  const differenceY = touchStartY - touchEndY;

  // Solo cambiar si el movimiento es principalmente horizontal
  if (Math.abs(differenceX) > 50 &&
      Math.abs(differenceX) > Math.abs(differenceY)) {

    if (differenceX > 0) {
      changePhoto(1); // Deslizar hacia la izquierda
    } else {
      changePhoto(-1); // Deslizar hacia la derecha
    }
  }
}, { passive: true });






renderGallery();
