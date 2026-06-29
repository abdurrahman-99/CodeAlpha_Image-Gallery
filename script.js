let images = document.querySelectorAll('.gallery img');
images.forEach(img => {
  if (img.complete) {
    img.classList.add('loaded');
  } else {
    img.addEventListener('load', () => {
      img.classList.add('loaded');
    });
  }
});
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.getElementById('close-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const counter = document.getElementById('counter');
const searchInput = document.getElementById('search-input');
const themeToggle = document.getElementById('theme-toggle');
const imageUpload = document.getElementById('image-upload');
const galleryDiv = document.querySelector('.gallery');



let currIndex = 0;
images.forEach((img, index) => {
  img.addEventListener('click', () => {
    currIndex = index;
    showImage();
    lightbox.classList.add('active');
  });
});

function showImage() {
  lightboxImg.src = images[currIndex].src;
  counter.textContent = (currIndex + 1) + ' / ' + images.length;
}


closeBtn.addEventListener('click', () => {
  lightbox.classList.remove('active');
});

nextBtn.addEventListener('click', () => {
  currIndex = (currIndex + 1) % images.length;
  showImage();
});

prevBtn.addEventListener('click', () => {
  currIndex = (currIndex - 1 + images.length) % images.length;
  showImage();
});

const filterBtns = document.querySelectorAll('.filter-btn')
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');


    const category = btn.dataset.category;
    images.forEach(img => {
      if (category === 'all' || img.dataset.category === category) {
        img.classList.remove('hidden');
      }
      else {
        img.classList.add('hidden');
      }
    });
  });
});

searchInput.addEventListener('input', () => {
  const searchTerm = searchInput.value.toLowerCase();

  images.forEach(img => {
    const altText = (img.alt || '').toLowerCase();
    if (altText.includes(searchTerm)) {
      img.classList.remove('hidden');
    } else {
      img.classList.add('hidden');
    }
  });
});

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');

  if (document.body.classList.contains('dark-mode')) {
    themeToggle.textContent = '☀️ Light Mode';
  } else {
    themeToggle.textContent = '🌙 Dark Mode';
  }
});

lightboxImg.addEventListener('click', (e) => {
  e.stopPropagation(); // taake lightbox close na ho jaye galti se
  lightboxImg.classList.toggle('zoomed');
});

let touchStartX = 0;
let touchEndX = 0

lightboxImg.addEventListener('touchstart', (e) => {
   touchStartX = e.changedTouches[0].screenX;
});


lightboxImg.addEventListener('touchend', (e) => {
   touchEndX = e.changedTouches[0].screenX;
   handleSwipe();
});


function handleSwipe()
{
  const swipeThreshold = 50;

  if(touchEndX < touchStartX - swipeThreshold)
  {
    currIndex = (currIndex + 1) % images.length;
    showImage();
  }


if(touchEndX > touchStartX + swipeThreshold)
{
    currIndex = (currIndex - 1 + images.length) % images.length;
    showImage();
 
}
}

imageUpload.addEventListener('change', (e)=> {
  const files = e.target.files;

    for(let i = 0; i < files.length; i++)
    {
        const file = files[i];
        const reader = new FileReader();

        reader.onload = event => {
          const newImg = document.createElement('img');
          newImg.src = event.target.result;
          newImg.width = 200;
          newImg.dataset.category = 'people';
          newImg.classList.add('loaded');

          galleryDiv.appendChild(newImg);
          images = document.querySelectorAll('.gallery img');

          newImg.addEventListener('click', () => {
            currIndex = images.length - 1;
            showImage();
            lightbox.classList.add('active');
          });
        };

        reader.readAsDataURL(file);
    }
});