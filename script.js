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

  // Mobile Menu Toggle (Simplified for demonstration)
  const mobileBtn = document.querySelector(".mobile-menu-btn");
  if (mobileBtn) {
    mobileBtn.addEventListener("click", () => {
      alert(
        "Mobile menu navigation would open here. In a full implementation, this would trigger a slide-out overlay.",
      );
    });
  }

  // Payment Form Submission Simulation
  const paymentBtn = document.querySelector(".payment-form-card button");
  if (paymentBtn) {
    paymentBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const invoice = document.querySelector(
        'input[placeholder="INV-2023-XXXX"]',
      ).value;
      const amount = document.querySelector('input[placeholder="0.00"]').value;

      if (!invoice || !amount) {
        alert("Please fill in both the invoice number and amount.");
        return;
      }

      paymentBtn.innerHTML =
        '<i class="fa-solid fa-spinner fa-spin"></i> Processing...';
      paymentBtn.disabled = true;

      setTimeout(() => {
        alert(
          `Payment successful! Receipt for Invoice ${invoice} has been sent to your email.`,
        );
        paymentBtn.innerHTML = "Pay Securely Now";
        paymentBtn.disabled = false;
      }, 2000);
    });
  }

  // Tracking Button Simulation
  const trackingBtn = document.querySelector(".tracking-input-group button");
  if (trackingBtn) {
    trackingBtn.addEventListener("click", () => {
      const trackingId = document.querySelector(
        ".tracking-input-group input",
      ).value;
      if (trackingId.trim() === "") {
        alert("Please enter a valid tracking ID.");
        return;
      }
      alert(
        `Searching for shipment: ${trackingId}... (In a real app, this would query a database)`,
      );
    });
  }

  // Counter Animation Logic (Basic)
  const stats = document.querySelectorAll(".stat-item h3");
  const animateStats = () => {
    stats.forEach((stat) => {
      const target = parseInt(stat.innerText);
      if (isNaN(target)) return;

      let current = 0;
      const increment = target / 50;
      const updateCount = () => {
        if (current < target) {
          current += increment;
          stat.innerText =
            Math.ceil(current) + (stat.innerText.includes("+") ? "+" : "");
          setTimeout(updateCount, 20);
        } else {
          stat.innerText = target + (stat.innerText.includes("+") ? "+" : "");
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
