// Initialize AOS Animation Library
document.addEventListener("DOMContentLoaded", () => {
  AOS.init({
    duration: 1000,
    once: true,
    offset: 100,
  });

  // Header Scroll Effect
  const header = document.getElementById("header");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  // Mobile Menu Logic
  const mobileBtn = document.querySelector(".mobile-menu-btn");
  const closeBtn = document.querySelector(".close-menu");
  const mobileOverlay = document.querySelector(".mobile-menu-overlay");
  const mobileLinks = document.querySelectorAll(".mobile-nav-links a");

  if (mobileBtn && mobileOverlay) {
    mobileBtn.addEventListener("click", () => {
      mobileOverlay.classList.add("active");
      document.body.style.overflow = "hidden"; // Prevent scrolling
    });
  }

  if (closeBtn && mobileOverlay) {
    closeBtn.addEventListener("click", () => {
      mobileOverlay.classList.remove("active");
      document.body.style.overflow = "auto";
    });
  }

  mobileLinks.forEach(link => {
    link.addEventListener("click", () => {
      mobileOverlay.classList.remove("active");
      document.body.style.overflow = "auto";
    });
  });

  // Payment Form Submission Simulation
  const invoiceForm = document.getElementById("invoiceForm");
  if (invoiceForm) {
    invoiceForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const paymentBtn = invoiceForm.querySelector("button[type='submit']");
      const invoice = invoiceForm.querySelector('input[placeholder="INV-2023-XXXX"]').value;

      paymentBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Memproses...';
      paymentBtn.disabled = true;

      setTimeout(() => {
        alert(
          `Pembayaran berhasil! Tanda terima untuk Faktur ${invoice} telah dikirim ke email Anda.`,
        );
        paymentBtn.innerHTML = "Bayar Aman Sekarang";
        paymentBtn.disabled = false;
        invoiceForm.reset();
      }, 2000);
    });
  }

  // Tracking Button Simulation
  const trackingBtn = document.querySelector(".tracking-input-group button");
  if (trackingBtn) {
    trackingBtn.addEventListener("click", () => {
      const trackingId = document.querySelector(".tracking-input-group input").value;
      if (trackingId.trim() === "") {
        alert("Silakan masukkan nomor pelacakan yang valid.");
        return;
      }
      trackingBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Mencari...';
      trackingBtn.disabled = true;

      setTimeout(() => {
        alert(`Mencari kiriman: ${trackingId}... (Dalam aplikasi nyata, ini akan menghubungkan ke database)`);
        trackingBtn.innerHTML = "Lacak Sekarang";
        trackingBtn.disabled = false;
      }, 1500);
    });
  }

  // Counter Animation Logic
  const stats = document.querySelectorAll(".stat-item h3");
  const animateStats = () => {
    stats.forEach((stat) => {
      const text = stat.innerText;
      const hasPlus = text.includes("+");
      const hasJt = text.includes("jt");
      const hasRb = text.includes("rb");
      
      let targetValue = parseFloat(text.replace(/[+jt rb]/g, ""));
      if (isNaN(targetValue)) return;

      let current = 0;
      const duration = 2000; // 2 seconds
      const steps = 50;
      const increment = targetValue / steps;
      const stepTime = duration / steps;

      const updateCount = () => {
        if (current < targetValue) {
          current += increment;
          let displayNumber = Math.ceil(current);
          let displaySuffix = (hasJt ? "jt" : (hasRb ? "rb" : "")) + (hasPlus ? "+" : "");
          stat.innerText = displayNumber + displaySuffix;
          setTimeout(updateCount, stepTime);
        } else {
            let displaySuffix = (hasJt ? "jt" : (hasRb ? "rb" : "")) + (hasPlus ? "+" : "");
            stat.innerText = targetValue + displaySuffix;
        }
      };
      updateCount();
    });
  };

  // Intersection Observer for stats
  const statsSection = document.querySelector(".stats");
  if (statsSection) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          animateStats();
          observer.unobserve(statsSection);
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(statsSection);
  }
});
