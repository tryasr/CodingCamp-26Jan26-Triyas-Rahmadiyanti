// FUNGSI UTAMA - PINDAH HALAMAN

function showPage(pageId) {
  // 1. Sembunyikan semua halaman
  const pages = document.querySelectorAll('.page');
  pages.forEach(function(page) {
    page.classList.remove('active');
  });

  // 2. Tampilkan halaman yang dipilih
  const selectedPage = document.getElementById(pageId);
  if (selectedPage) {
    selectedPage.classList.add('active');
  }

  // 3. Update active state di menu navbar
  updateActiveMenu(pageId);

  // 4. Scroll ke atas dengan smooth
  setTimeout(function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, 100);

  // 5. Simpan halaman terakhir di browser
  localStorage.setItem('lastPage', pageId);
}


// SCROLL KE SECTION

function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  
  if (section) {
    // Scroll smooth ke section
    section.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });

    // Update active menu
    updateActiveMenu(sectionId);

    // Simpan section terakhir
    localStorage.setItem('lastSection', sectionId);
  }
}


// UPDATE MENU NAVBAR

function updateActiveMenu(pageId) {
  const menuLinks = document.querySelectorAll('.menu a');

  // Hapus active dari semua menu
  menuLinks.forEach(function(link) {
    link.classList.remove('active');
  });

  // Tambahkan active ke menu yang sesuai
  menuLinks.forEach(function(link) {
    const onclick = link.getAttribute('onclick');
    if (onclick && onclick.includes(pageId)) {
      link.classList.add('active');
    }
  });
}


// DETEKSI SCROLL - UPDATE NAVBAR OTOMATIS

function handleScrollNavbar() {
  const pages = document.querySelectorAll('.page');
  const scrollPosition = window.scrollY + 100; // Offset 100px dari atas
  
  let currentPage = '';
  
  pages.forEach(function(page) {
    const pageTop = page.offsetTop;
    const pageHeight = page.offsetHeight;
    
    // Cek apakah scroll position ada di dalam section ini
    if (scrollPosition >= pageTop && scrollPosition < pageTop + pageHeight) {
      currentPage = page.id;
    }
  });
  
  // Update navbar jika ada perubahan section
  if (currentPage) {
    updateActiveMenu(currentPage);
    localStorage.setItem('lastPage', currentPage);
  }
}

// Throttle function untuk optimasi performa
let scrollTimeout;
function throttleScroll() {
  if (scrollTimeout) {
    return;
  }
  
  scrollTimeout = setTimeout(function() {
    handleScrollNavbar();
    scrollTimeout = null;
  }, 100); // Update setiap 100ms
}

// ANIMASI TEXT REVEAL
function animateWelcomeText() {
  const textElement = document.getElementById('welcome-text');
  if (!textElement) return;
  
  const fullText = textElement.textContent;
  
  textElement.textContent = '';
  textElement.style.display = 'inline-block';
  
  let index = 0;
  const speed = 80; // Milliseconds per character
  
  function typeCharacter() {
    if (index < fullText.length) {
      textElement.textContent += fullText.charAt(index);
      index++;
      setTimeout(typeCharacter, speed);
    }
  }
  
  typeCharacter();
}


// SIMPAN NAMA PENGUNJUNG
function saveName(e) {
  e.preventDefault();
  const input = document.getElementById('visitor-name');
  const name = (input && input.value || '').trim();
  if (!name) return;
  localStorage.setItem('visitorName', name);
  setWelcomeName(name);
  const modal = document.getElementById('name-modal');
  if (modal) modal.style.display = 'none';
}

function setWelcomeName(name) {
  const el = document.getElementById('welcome-text');
  if (el) el.textContent = `Hi ${name}, Welcome To Kaia Bakery`;
}

function initNameModal() {
  const stored = localStorage.getItem('visitorName');
  const modal = document.getElementById('name-modal');
  if (stored) {
    setWelcomeName(stored);
    if (modal) modal.style.display = 'none';
  } else {
    if (modal) modal.style.display = 'flex';
    const input = document.getElementById('visitor-name');
    if (input) input.focus();
  }
}


// HANDLE MESSAGE FORM SUBMIT
function handleMessageSubmit(e) {
  e.preventDefault();
  
  // Ambil data dari form
  const nama = document.getElementById('name').value;
  const tanggalLahir = document.getElementById('date').value;
  const jenisKelamin = document.querySelector('input[name="gender"]:checked') ? 
                       document.querySelector('input[name="gender"]:checked').value : '';
  const pesan = document.getElementById('message-text').value;
  
  // Ambil waktu saat ini
  const currentTime = new Date().toLocaleString();
  
  // Tampilkan di output box
  const outputBox = document.querySelector('.output-box');
  if (outputBox) {
    outputBox.innerHTML = `
      <p><strong>Current time</strong> : ${currentTime}</p>
      <p><strong>Nama</strong> : ${nama}</p>
      <p><strong>Tanggal Lahir</strong> : ${tanggalLahir}</p>
      <p><strong>Jenis Kelamin</strong> : ${jenisKelamin}</p>
      <p><strong>Pesan</strong> : ${pesan}</p>
    `;
  }
  
  // Reset form setelah submit
  const messageForm = document.getElementById('messageForm');
  if (messageForm) {
    messageForm.reset();
  }
}


// JALANKAN SAAT HALAMAN DIMUAT
document.addEventListener('DOMContentLoaded', function() {
  // Delay animasi 500ms setelah load
  setTimeout(function() {
    animateWelcomeText();
  }, 500);
  
  const lastPage = localStorage.getItem('lastPage') || 'home';
  showPage(lastPage);

  const lastSection = localStorage.getItem('lastSection') || 'home';
  scrollToSection(lastSection);

  initNameModal();
  
  // Tambahkan event listener untuk message form
  const messageForm = document.getElementById('messageForm');
  if (messageForm) {
    messageForm.addEventListener('submit', handleMessageSubmit);
  }
  
  // TAMBAHAN: Event listener untuk scroll
  window.addEventListener('scroll', throttleScroll);
  
  // Jalankan sekali saat load untuk set navbar yang benar
  handleScrollNavbar();
});


// KEYBOARD NAVIGATION
document.addEventListener('keydown', function(e) {
  const pages = ['home', 'profile', 'porto', 'message'];
  const activePage = document.querySelector('.page.active');

  if (!activePage) return;

  const currentIndex = pages.indexOf(activePage.id);

  // Arrow Right = Halaman Berikutnya
  if (e.key === 'ArrowRight' && currentIndex < pages.length - 1) {
    showPage(pages[currentIndex + 1]);
  }

  // Arrow Left = Halaman Sebelumnya
  if (e.key === 'ArrowLeft' && currentIndex > 0) {
    showPage(pages[currentIndex - 1]);
  }

  // Home Key = Kembali ke Home
  if (e.key === 'Home') {
    e.preventDefault();
    showPage('home');
  }
});

// FUNGSI CLEAR DATA
function clearVisitorData() {
  localStorage.removeItem('visitorName');
  localStorage.removeItem('lastSection');
  localStorage.removeItem('lastPage');
  location.reload();
}

function clearAllStorage() {
  localStorage.clear();
  location.reload();
}


window.addEventListener('scroll', () => {
  let current = '';
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.menu a');

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    
    // Check jika posisi scroll berada di dalam section tersebut
    // Angka 150 adalah offset agar pergantian menu terasa lebih natural
    if (pageYOffset >= (sectionTop - 150)) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').includes(current)) {
      link.classList.add('active');
    }
  });
});