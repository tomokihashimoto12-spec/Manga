// Function untuk toggle menu di mobile
function toggleMenu() {
    const menu = document.querySelector('.nav-menu');
    menu.classList.toggle('active');
}

// ====================================
// SLIDESHOW LOGIC
// ====================================

let slideIndex = 1; // Mulai dari slide pertama

// Menampilkan slide saat ini
function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("banner-slide");
    let dots = document.getElementsByClassName("dot");
    
    // Logika untuk loop maju/mundur
    if (n > slides.length) { slideIndex = 1; }
    if (n < 1) { slideIndex = slides.length; }

    // Sembunyikan semua slide
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    // Hapus class 'active-dot' dari semua dot
    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active-dot", "");
    }

    // Tampilkan slide saat ini
    slides[slideIndex - 1].style.display = "block";
    // Tandai dot yang aktif
    dots[slideIndex - 1].className += " active-dot";
}

// Fungsi untuk navigasi manual (panah)
function plusSlides(n) {
    showSlides(slideIndex += n);
    // Reset timer otomatis saat navigasi manual
    if (autoSlideTimer) {
        clearTimeout(autoSlideTimer);
        startAutoSlideshow();
    }
}

// Fungsi untuk navigasi dot
function currentSlide(n) {
    showSlides(slideIndex = n);
    // Reset timer otomatis saat navigasi manual
    if (autoSlideTimer) {
        clearTimeout(autoSlideTimer);
        startAutoSlideshow();
    }
}

let autoSlideTimer;

// Fungsi untuk memulai slideshow otomatis
function startAutoSlideshow() {
    let slides = document.getElementsByClassName("banner-slide");
    
    // Timer akan menjalankan fungsi yang memindahkan slide
    autoSlideTimer = setTimeout(function() {
        slideIndex++;
        if (slideIndex > slides.length) { slideIndex = 1; }
        showSlides(slideIndex);
        startAutoSlideshow(); // Lanjutkan loop
    }, 7000); // Ganti slide setiap 7 detik
}


// Inisialisasi: Tampilkan slide pertama dan mulai timer
document.addEventListener('DOMContentLoaded', () => {
    showSlides(slideIndex);
    startAutoSlideshow();
});


// === ELEMENT DASAR ===
const dialog = document.getElementById('loginDialog');
const loginBtn = document.getElementById('loginBtn');
const closeBtn = document.getElementById('closeBtn');
const chatbotContainer = document.querySelector('.chatbot-container');

// === TOGGLE MENU (mobile) ===
function toggleMenu() {
  const menu = document.querySelector('.nav-menu');
  menu.classList.toggle('active');
}

// === TOGGLE CHATBOT ===
function toggleChatbot() {
  chatbotContainer.classList.toggle('open');
  const body = chatbotContainer.querySelector('.chatbot-body');
  if (body) body.classList.toggle('active');
}

// === LOGIN DIALOG ===
if (loginBtn && dialog) {
  loginBtn.addEventListener('click', () => {
    dialog.showModal();
  });
}

if (closeBtn && dialog) {
  closeBtn.addEventListener('click', () => {
    dialog.close();
  });
}

if (dialog) {
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
}

// === BUTTON AKSI MANGA (opsional) ===
document.addEventListener('DOMContentLoaded', () => {
  const addToLibraryBtn = document.querySelector('.add-to-library');
  const startReadingBtn = document.querySelector('.start-reading');

  if (addToLibraryBtn) {
    addToLibraryBtn.addEventListener('click', () => {
      alert('Manga ditambahkan ke Library!');
    });
  }

  if (startReadingBtn) {
    startReadingBtn.addEventListener('click', () => {
      alert('Mulai membaca chapter pertama...');
    });
  }

  // === CHATBOT FUNCTIONALITY ===
  const chatMessages = document.getElementById("chatMessages");
  const chatInput = document.getElementById("chatInput");
  const sendBtn = document.getElementById("sendBtn");

  if (chatMessages && chatInput && sendBtn) {
    sendBtn.addEventListener("click", sendMessage);
    chatInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") sendMessage();
    });
  }

  function sendMessage() {
    const message = chatInput.value.trim();
    if (message === "") return;

    // Pesan user
    const userMsg = document.createElement("p");
    userMsg.classList.add("chatbot-message", "outgoing");
    userMsg.textContent = message;
    chatMessages.appendChild(userMsg);

    chatInput.value = "";
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // Balasan otomatis bot
    setTimeout(() => {
      const botReply = getBotReply(message);
      chatMessages.appendChild(botReply);
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 600);
  }

// === BALASAN BOT OTOMATIS ===
  function getBotReply(msg) {
    msg = msg.toLowerCase();

    const botMsg = document.createElement("div");
    botMsg.classList.add("chatbot-message", "incoming");

    if (msg.includes("ナルト")) {
      botMsg.innerHTML = `
       ナルトは利用可能です！ 🎉<br>
       Click the button below to read the chapter👇<br>
        <a href="http://127.0.0.1:5500/Chapter.html#" target="_blank" class="chat-link-btn">
          📖 NARUTO のページを開く。く
        </a>
      `;
      return botMsg;
    }

    if (msg.includes("Uzumaki Naruto")) {
      botMsg.innerHTML = `
      あなたはナルトのキャラクターについて尋ねているので、ナルトの漫画を探しているに違いありません。 <br>
       Click the button below to read the chapter👇<br>
        <a href="http://127.0.0.1:5500/Chapter.html#" target="_blank" class="chat-link-btn">
          📖 NARUTO のページを開く。く
        </a>
      `;
      return botMsg;
    }

    if (msg.includes("one piece")) {
      botMsg.innerHTML = `
       ワンピースは利用可能です！ 🎉<br>
       Click the button below to read the chapter👇<br>
        <a href="http://127.0.0.1:5500/One%20piece.html" target="_blank" class="chat-link-btn">
          📖 One Piece のページを開く。く
        </a>
      `;
      return botMsg;
    }
      if (msg.includes("Monkey D Luffy")) {
      botMsg.innerHTML = `
       ワンピースは利用可能です！ 🎉<br>
       Click the button below to read the chapter👇<br>
        <a href="http://127.0.0.1:5500/One%20piece.html" target="_blank" class="chat-link-btn">
          📖 One Piece のページを開く。く
        </a>
      `;
      return botMsg;
    }
     if (msg.includes("luffy")) {
      botMsg.innerHTML = `
       ワンピースは利用可能です！ 🎉<br>
       Click the button below to read the chapter👇<br>
        <a href="http://127.0.0.1:5500/One%20piece.html" target="_blank" class="chat-link-btn">
          📖 One Piece のページを開く。く
        </a>
      `;
      return botMsg;
    }
        if (msg.includes("onepiece chapter 1")) {
      botMsg.innerHTML = `
       ワンピースは利用可能です！ 🎉<br>
       Click the button below to read the chapter👇<br>
        <a href="https://manga.line.me/book/viewer?id=B00163516313#//" target="_blank" class="chat-link-btn">
          📖 One Piece のページを開く。く
        </a>
      `;
      return botMsg;
    }
    if (msg.includes("son goku")) {
      botMsg.innerHTML = `
       ドラゴンボールは利用可能です！ 🎉<br>
       Click the button below to read the chapter👇<br>
        <a href="http://127.0.0.1:5500/Dragonball.html#" target="_blank" class="chat-link-btn">
          📖 DragonBall のページを開く。く
        </a>
      `;
      return botMsg;
    }

    if (msg.includes("dragonball")) {
      botMsg.innerHTML = `
       ドラゴンボールは利用可能です！ 🎉<br>
       Click the button below to read the chapter👇<br>
        <a href="http://127.0.0.1:5500/Dragonball.html#" target="_blank" class="chat-link-btn">
          📖 DragonBall のページを開く。く
        </a>
      `;
      return botMsg;
    }
    if (msg.includes("momotaro")) {
      botMsg.innerHTML = `
       ももたろは利用可能です！ 🎉<br>
       Click the button below to read the chapter👇<br>
        <a href="http://127.0.0.1:5500/Momotaro.html" target="_blank" class="chat-link-btn">
          📖  ももたろのページを開く。く
        </a>
      `;
      return botMsg;
    }
     if (msg.includes("momovsoni")) {
      botMsg.innerHTML = `
       ももたろは利用可能です！ 🎉<br>
       Click the button below to read the chapter👇<br>
        <a href="http://127.0.0.1:5500/Momotaro.html" target="_blank" class="chat-link-btn">
          📖  ももたろのページを開く。く
        </a>
      `;
      return botMsg;
    }
       if (msg.includes("home")) {
          // Pindah langsung ke Home.html
        window.location.href = "http://127.0.0.1:5500/Home.html";
        return;
        }
    if (msg.includes("genre")) {
          // Pindah langsung ke genre.html
        window.location.href = "http://127.0.0.1:5500/Genre.html";
        return;
        }

  

    if (msg.includes("hello") || msg.includes("hi")) {
      botMsg.textContent = "こんにちは！ 読みたい漫画のタイトルを入力してください。 😄";
      return botMsg;
    }

    botMsg.textContent = "ごめんなさい、その漫画はまだ認識できません😅 例えば、「ナルト」と入力してみてください。";
    return botMsg;
  }
});
