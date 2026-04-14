 


document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  const dropdowns = document.querySelectorAll(".dropdown");

  const isMobile = () => window.innerWidth <= 768;

  // ================= HAMBURGER MENU =================
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      navLinks.classList.toggle("show-links");
      navToggle.classList.toggle("open");
      console.log("Hamburger toggled. Menu is now:", navLinks.classList.contains("show-links") ? "OPEN" : "CLOSED");
    });
  }

  // ================= CLOSE MENU ON LINK CLICK =================
  const regularLinks = navLinks.querySelectorAll("li:not(.dropdown) > a");
  regularLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (isMobile()) {
        navLinks.classList.remove("show-links");
      }
    });
  });

  // ================= DROPDOWN MENU =================
  dropdowns.forEach((dropdown) => {
    const dropdownLink = dropdown.querySelector("a");
    const dropdownMenu = dropdown.querySelector(".dropdown-menu");

    if (!dropdownLink) return;

    // MOBILE: Click to toggle
    dropdownLink.addEventListener("click", (e) => {
      if (!isMobile()) return;

      e.preventDefault();
      e.stopPropagation();

      // Close other dropdowns
      dropdowns.forEach((other) => {
        if (other !== dropdown) {
          other.classList.remove("active");
        }
      });

      // Toggle current
      dropdown.classList.toggle("active");
      console.log("Dropdown toggled on mobile. Dropdown is now:", dropdown.classList.contains("active") ? "OPEN" : "CLOSED");
    });

    // Stop propagation on dropdown menu
    if (dropdownMenu) {
      dropdownMenu.addEventListener("click", (e) => {
        e.stopPropagation();
      });
    }
  });

  // ================= CLOSE MENUS ON OUTSIDE CLICK =================
  document.addEventListener("click", (e) => {
    // Close if clicking outside nav
    if (!e.target.closest("nav")) {
      if (navLinks && navLinks.classList.contains("show-links")) {
        navLinks.classList.remove("show-links");
      }
      dropdowns.forEach((dropdown) => {
        dropdown.classList.remove("active");
      });
    }
  });

  // ================= HANDLE WINDOW RESIZE =================
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (!isMobile()) {
        if (navLinks) navLinks.classList.remove("show-links");
        dropdowns.forEach((dropdown) => {
          dropdown.classList.remove("active");
        });
      }
    }, 250);
  });
});

// ================= GALLERY FILTER =================
(function () {
  const buttons = document.querySelectorAll(".filter");
  const images = document.querySelectorAll(".gallery-grid img");

  if (!buttons.length || !images.length) return;

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      buttons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");

      images.forEach(img => {
        const category = img.dataset.category;
        img.style.display = (filter === "all" || category === filter) ? "block" : "none";
      });
    });
  });
})();

// ================= LIGHTBOX =================
(function () {
  const galleryImages = document.querySelectorAll(".gallery-grid img");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const closeBtn = document.querySelector(".close");

  if (!galleryImages.length || !lightbox) return;

  galleryImages.forEach(img => {
    img.addEventListener("click", () => {
      lightbox.classList.add("active");
      lightboxImg.src = img.src;
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      lightbox.classList.remove("active");
    });
  }

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove("active");
    }
  });
})();

// ================= MAP INITIALIZATION =================
if (typeof L !== "undefined" && document.getElementById("map")) {
  const map = L.map('map').setView([7.9465, -1.0232], 7);

  L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; OpenStreetMap & CARTO'
  }).addTo(map);

  const places = [
    { name: "Kwame Nkrumah Mausoleum", coords: [5.5470, -0.2012], img: "images/kwame.jpg", desc: "Memorial dedicated to Ghana's first president." },
    { name: "Larabanga Mosque", coords: [9.2351, -1.8611], img: "images/larabanga.jpg", desc: "One of the oldest mosques in West Africa." },
    { name: "Kakum National Park", coords: [5.4167, -1.3167], img: "images/kakum2.jpg", desc: "Famous rainforest canopy walkway." },
    { name: "Cape Coast Castle", coords: [5.1053, -1.2466], img: "images/capecoast.jpg", desc: "Historic slave trade fortress." },
    { name: "Wli Waterfalls", coords: [7.1366, 0.5906], img: "images/wli.jpg", desc: "Highest waterfall in West Africa." }
  ];

  places.forEach(place => {
    L.marker(place.coords).addTo(map).bindPopup(`
      <div style="max-width:220px;">
        <img src="${place.img}" style="width:100%;height:120px;object-fit:cover;border-radius:10px;margin-bottom:8px;">
        <h4>${place.name}</h4>
        <p>${place.desc}</p>
      </div>
    `);
  });

  const list = document.getElementById("locationList");
  const searchBox = document.getElementById("searchBox");

  if (list) {
    function renderList(data) {
      list.innerHTML = "";
      data.forEach(place => {
        const li = document.createElement("li");
        li.textContent = place.name;
        li.addEventListener("click", () => map.flyTo(place.coords, 12, { duration: 1.5 }));
        list.appendChild(li);
      });
    }
    renderList(places);

    if (searchBox) {
      searchBox.addEventListener("input", (e) => {
        const filtered = places.filter(p => p.name.toLowerCase().includes(e.target.value.toLowerCase()));
        renderList(filtered);
      });
    }
  }
}










const buttons = document.querySelectorAll(".filter-btn");
const items = document.querySelectorAll(".gallery-item");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {

    buttons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    let filter = btn.textContent.toLowerCase();

    items.forEach(item => {
      if (filter === "all") {
        item.style.display = "block";
      } else {
        item.style.display =
          item.classList.contains(filter) ? "block" : "none";
      }
    });

  });
});






const timelineItems = document.querySelectorAll(".timeline-item");

function revealTimeline() {
  const trigger = window.innerHeight * 0.85;

  timelineItems.forEach(item => {
    const top = item.getBoundingClientRect().top;

    if (top < trigger) {
      item.classList.add("show");
    }
  });
}

window.addEventListener("scroll", revealTimeline);









// ================= MAP INIT =================
if (typeof L !== "undefined" && document.getElementById("map")) {
const map = L.map('map').setView([7.9465, -1.0232], 7);

// Dark theme tiles (cinematic look)
L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
  attribution: '&copy; OpenStreetMap & CARTO'
}).addTo(map);
// ================= DATA =================
const places = [
  {
    name: "Kwame Nkrumah Mausoleum",
    coords: [5.5470, -0.2012],
    img: "images/kwame.jpg",
    desc: "Memorial dedicated to Ghana’s first president."
  },
  {
    name: "Larabanga Mosque",
    coords: [9.2351, -1.8611],
    img: "images/larabanga.jpg",
    desc: "One of the oldest mosques in West Africa."
  },
  {
    name: "Kakum National Park",
    coords: [5.4167, -1.3167],
    img: "images/kakum2.jpg",
    desc: "Famous rainforest canopy walkway."
  },
  {
    name: "Cape Coast Castle",
    coords: [5.1053, -1.2466],
    img: "images/capecoast.jpg",
    desc: "Historic slave trade fortress."
  },
  {
    name: "Wli Waterfalls",
    coords: [7.1366, 0.5906],
    img: "images/wli.jpg",
    desc: "Highest waterfall in West Africa."
  }
];

// ================= MARKERS =================
const markers = [];

places.forEach(place => {

  const marker = L.marker(place.coords, {
    icon: L.divIcon({
      className: '',
      html: '<div class="glow-marker"></div>',
      iconSize: [14, 14],
      iconAnchor: [7, 7]
    })
  }).addTo(map);

  // Popup with image card
  marker.bindPopup(`
    <div style="max-width:220px;">
      <img src="${place.img}" style="width:100%;height:120px;object-fit:cover;border-radius:10px;margin-bottom:8px;">
      <h4>${place.name}</h4>
      <p>${place.desc}</p>
    </div>
  `);

  // Smooth fly-to effect
  marker.on('click', () => {
    map.flyTo(place.coords, 12, { duration: 1.5 });
  });

  marker.placeData = place;
  markers.push(marker);
});

// ================= SIDEBAR LIST =================
const list = document.getElementById("locationList");
const searchBox = document.getElementById("searchBox");

if (list) {
  function renderList(data) {
    list.innerHTML = "";

    data.forEach(place => {
      const li = document.createElement("li");
      li.textContent = place.name;

      li.addEventListener("click", () => {
        map.flyTo(place.coords, 12, { duration: 1.5 });
      });

      list.appendChild(li);
    });
  }

  renderList(places);

  if (searchBox) {
    searchBox.addEventListener("input", (e) => {
      const value = e.target.value.toLowerCase();

      const filtered = places.filter(p =>
        p.name.toLowerCase().includes(value)
      );

      renderList(filtered);
    });
  }
}
}










// ================= FILTER SYSTEM =================
const filters = document.querySelectorAll(".filter");
const images = document.querySelectorAll(".gallery-grid img");

filters.forEach(btn => {
  btn.addEventListener("click", () => {

    // active button style
    filters.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const category = btn.dataset.filter;

    images.forEach(img => {
      const match = img.dataset.category;

      if (category === "all" || category === match) {
        img.style.display = "block";
      } else {
        img.style.display = "none";
      }
    });

  });
});



// ================= SAFE GALLERY FILTER =================
(function () {

  const buttons = document.querySelectorAll(".filter");
  const images = document.querySelectorAll(".gallery-grid img");

  if (!buttons.length || !images.length) return;

  buttons.forEach(button => {
    button.addEventListener("click", () => {

      const filter = button.dataset.filter;

      // active button
      buttons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");

      images.forEach(img => {
        const category = img.dataset.category;

        if (filter === "all" || category === filter) {
          img.style.display = "block";
        } else {
          img.style.display = "none";
        }
      });

    });
  });

})();

(function () {

  const galleryImages = document.querySelectorAll(".gallery-grid img");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const closeBtn = document.querySelector(".close");

  if (!galleryImages.length || !lightbox) return;

  galleryImages.forEach(img => {
    img.addEventListener("click", () => {
      lightbox.style.display = "flex";
      lightboxImg.src = img.src;
    });
  });

  closeBtn.addEventListener("click", () => {
    lightbox.style.display = "none";
  });

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      lightbox.style.display = "none";
    }
  });

})();





const landmarks = [
  "Cape Coast Castle", 
  "Kakum National Park", 
  "Kwame Nkrumah Mausoleum", 
  "Wli Waterfalls", 
  "Larabanga Mosque"
];

const landmarkForm = document.getElementById("landmarkForm");
const landmarkResponse = document.getElementById("landmarkResponse");

if (landmarkForm && landmarkResponse) {
  landmarkForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const randomLandmark = landmarks[Math.floor(Math.random() * landmarks.length)];
    landmarkResponse.innerText =
      `Thank you for your suggestion! While we review it, consider visiting ${randomLandmark}.`;
    e.target.reset();
  });
}








const newsletterForm = document.getElementById("newsletterForm");
const newsletterResponse = document.getElementById("newsletterResponse");

if (newsletterForm && newsletterResponse) {
  newsletterForm.addEventListener("submit", function(e) {
    e.preventDefault();
    fetch(e.target.action, {
      method: "POST",
      body: new FormData(e.target),
      headers: { 'Accept': 'application/json' }
    }).then(() => {
      newsletterResponse.innerText = "Subscribed successfully!";
      e.target.reset();
    }).catch(() => {
      newsletterResponse.innerText = "Subscription failed.";
    });
  });
}





