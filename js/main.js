/**
 * Viettel Loa Thông Báo Thanh Toán Tendoo - Interactive Logic
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileMenu();
  initFaqAccordion();
  initVideoModal();
  initImageZoom();
});

/* 1. Header Scroll state */
function initHeaderScroll() {
  const header = document.getElementById('siteHeader');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

/* 2. Mobile Navigation Menu Toggle */
function initMobileMenu() {
  const btn = document.getElementById('mobileMenuBtn');
  const menu = document.getElementById('navMenu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    menu.classList.toggle('open');
    const icon = btn.querySelector('i');
    if (icon) {
      if (menu.classList.contains('open')) {
        icon.className = 'fas fa-times';
      } else {
        icon.className = 'fas fa-bars';
      }
    }
  });

  const links = menu.querySelectorAll('.nav-link');
  links.forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      const icon = btn.querySelector('i');
      if (icon) icon.className = 'fas fa-bars';
    });
  });
}

/* 3. FAQ Accordion Expand/Collapse */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const header = item.querySelector('.faq-header');
    const body = item.querySelector('.faq-body');

    if (header && body) {
      header.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        faqItems.forEach(otherItem => {
          otherItem.classList.remove('active');
          const otherBody = otherItem.querySelector('.faq-body');
          if (otherBody) otherBody.style.maxHeight = '0px';
        });

        if (!isActive) {
          item.classList.add('active');
          body.style.maxHeight = body.scrollHeight + 'px';
        }
      });
    }
  });
}

/* 4. Real Audio File Player for Voice Demos */
function playAudioFile(audioPath, toastMessage) {
  if (toastMessage) {
    showToast(toastMessage);
  }

  if (window.currentAudioSample) {
    window.currentAudioSample.pause();
    window.currentAudioSample = null;
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }

  try {
    const audio = new Audio(audioPath);
    window.currentAudioSample = audio;
    audio.play().catch(err => {
      console.warn('Audio play error:', err);
    });
  } catch (e) {
    console.error('Audio play exception:', e);
  }
}

function playAudioSample(text) {
  showToast(text);

  if (window.currentAudioSample) {
    window.currentAudioSample.pause();
    window.currentAudioSample = null;
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }

  try {
    const ttsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=vi&client=tw-ob&q=${encodeURIComponent(text)}`;
    const audio = new Audio(ttsUrl);
    window.currentAudioSample = audio;

    audio.play().catch(() => {
      speakWebSpeech(text);
    });
  } catch (e) {
    speakWebSpeech(text);
  }
}

function speakWebSpeech(text) {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'vi-VN';
    utterance.rate = 0.9;
    utterance.pitch = 1.0;

    const voices = window.speechSynthesis.getVoices();
    const viVoice = voices.find(v =>
      v.lang.toLowerCase().startsWith('vi') ||
      v.name.toLowerCase().includes('vietnam') ||
      v.name.toLowerCase().includes('hoaimy') ||
      v.name.toLowerCase().includes('an')
    );
    if (viVoice) {
      utterance.voice = viVoice;
    }

    window.speechSynthesis.speak(utterance);
  }
}

function showToast(message) {
  const toast = document.getElementById('audioToast');
  const toastText = document.getElementById('audioToastText');
  if (!toast || !toastText) return;

  toastText.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 4000);
}

/* 5. Contact Modal & Google Sheets Integration */
// Google Apps Script Web App URL
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzz_6y9wq2Ze2m_cD8ZrXjzkObzPzH4kNMRZwIiYyTky28rtMlJXERyAh78Ph0WBe5d/exec';

function openOrderModal(productName, price) {
  const modal = document.getElementById('orderModal');
  const titleEl = document.getElementById('modalProductName');
  const priceEl = document.getElementById('modalProductPrice');

  if (modal && titleEl && priceEl) {
    if (productName) {
      titleEl.textContent = 'Liên hệ mua: ' + productName;
      priceEl.textContent = price ? 'Sản phẩm: ' + price : 'Nhân viên Viettel Telecom sẽ tư vấn và hỗ trợ giao hàng tận nơi.';
    } else {
      titleEl.textContent = 'Liên hệ mua hàng & Tư vấn';
      priceEl.textContent = 'Liên hệ trực tiếp qua Zalo hoặc số điện thoại để nhân viên Viettel hỗ trợ ngay lập tức';
    }
    modal.classList.add('open');
  }
}

function closeOrderModal() {
  const modal = document.getElementById('orderModal');
  if (modal) {
    modal.classList.remove('open');
  }
}

// Flag chống gửi trùng
let _isSubmitting = false;

function handleFormSubmit(event) {
  event.preventDefault();

  // Nếu đang trong quá trình gửi thì bỏ qua hoàn toàn
  if (_isSubmitting) return;
  _isSubmitting = true;

  const phone = document.getElementById('custPhone').value;
  const nameInput = document.getElementById('custName');
  const addressInput = document.getElementById('custAddress');
  const productName = document.getElementById('modalProductName')?.textContent || 'Tư vấn chung';
  const submitBtn = event.target.querySelector('button[type="submit"]');

  const name = nameInput ? nameInput.value : '';
  const address = addressInput ? addressInput.value : '';
  const displayName = name ? `bạn ${name}` : 'bạn';

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Đang gửi...';
  }

  const finishSubmit = () => {
    _isSubmitting = false; // Mở khóa sau khi hoàn tất
    alert(`Cảm ơn ${displayName} (${phone}) đã gửi yêu cầu! Nhân viên Viettel Telecom sẽ gọi lại tư vấn trong ít phút.`);
    closeOrderModal();
    event.target.reset();
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Gửi yêu cầu gọi lại';
    }
  };

  if (GOOGLE_SCRIPT_URL && GOOGLE_SCRIPT_URL.trim() !== '') {
    const timestamp = new Date().toLocaleString('vi-VN');
    const reqId = 'REQ_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7);
    const getUrl = `${GOOGLE_SCRIPT_URL}?reqId=${encodeURIComponent(reqId)}&timestamp=${encodeURIComponent(timestamp)}&phone=${encodeURIComponent(phone)}&name=${encodeURIComponent(name)}&address=${encodeURIComponent(address)}&product=${encodeURIComponent(productName)}`;

    // Gửi fetch GET duy nhất một lần
    fetch(getUrl, { mode: 'no-cors' }).catch(() => { });

    setTimeout(() => finishSubmit(), 600);
  } else {
    setTimeout(() => finishSubmit(), 400);
  }
}

/* 6. Video Modal */
function initVideoModal() {
  const playBtn = document.getElementById('playHeroVideoBtn');
  if (playBtn) {
    playBtn.addEventListener('click', () => {
      openVideoModal();
    });
  }
}

function openVideoModal() {
  const modal = document.getElementById('videoModal');
  const video = document.getElementById('heroVideoPlayer');
  if (modal) {
    modal.classList.add('open');
    if (video) {
      video.currentTime = 0;
      video.play().catch(() => { });
    }
  }
}

function closeVideoModal() {
  const modal = document.getElementById('videoModal');
  const video = document.getElementById('heroVideoPlayer');
  if (modal) {
    if (video) {
      video.pause();
    }
    modal.classList.remove('open');
  }
}

function switchMainVideo(src, btnEl) {
  const video = document.getElementById('mainVideoPlayer');
  if (video) {
    video.src = src;
    video.currentTime = 0;
    video.play().catch(() => { });
  }

  const tabs = document.querySelectorAll('.video-tab-btn');
  tabs.forEach(tab => tab.classList.remove('active'));
  if (btnEl) {
    btnEl.classList.add('active');
  }
}

/* 8. Lightbox Image Preview Modal */
function openPosterModal(imgSrc) {
  const modal = document.getElementById('posterModal');
  const modalImg = document.getElementById('posterModalImg');
  if (modal && modalImg) {
    modalImg.src = imgSrc;
    modal.classList.add('open');
  }
}

function closePosterModal() {
  const modal = document.getElementById('posterModal');
  if (modal) {
    modal.classList.remove('open');
  }
}

// Close modals when clicking backdrop
document.addEventListener('click', (e) => {
  const orderModal = document.getElementById('orderModal');
  const videoModal = document.getElementById('videoModal');
  const posterModal = document.getElementById('posterModal');

  if (e.target === orderModal) {
    closeOrderModal();
  }
  if (e.target === videoModal) {
    closeVideoModal();
  }
  if (e.target === posterModal) {
    closePosterModal();
  }
});

/* 7. Interactive Hover Magnifier / Zoom Lens */
function initImageZoom() {
  const wrapper = document.getElementById('heroZoomWrapper');
  const img = document.getElementById('heroZoomImg');

  if (!wrapper || !img) return;

  wrapper.addEventListener('mousemove', (e) => {
    const rect = wrapper.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    img.style.transformOrigin = `${x}% ${y}%`;
  });

  wrapper.addEventListener('mouseleave', () => {
    img.style.transformOrigin = 'center center';
  });
}
