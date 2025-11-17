// REAL room data with Pexels photos (non-AI)
const ROOMS = [
  {
    id: 1,
    name: "Standard Single",
    type: "single",
    capacity: 1,
    price: 79,
    amenities: ["Wi-Fi", "Desk", "City view"],
    image:
      "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=1200"
  },
  {
    id: 2,
    name: "Deluxe Double",
    type: "double",
    capacity: 2,
    price: 129,
    amenities: ["King bed", "Wi-Fi", "Smart TV"],
    image:
      "https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=1200"
  },
  {
    id: 3,
    name: "Family Suite",
    type: "suite",
    capacity: 4,
    price: 199,
    amenities: ["2 bedrooms", "Living area", "Mini-kitchen"],
    image:
      "https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=1200"
  },
  {
    id: 4,
    name: "Executive Suite",
    type: "suite",
    capacity: 2,
    price: 249,
    amenities: ["Workspace", "City skyline view", "Lounge access"],
    image:
      "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=1200"
  },
  {
    id: 5,
    name: "Twin Room",
    type: "double",
    capacity: 2,
    price: 109,
    amenities: ["Two single beds", "Wi-Fi", "Coffee station"],
    image:
      "https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg?auto=compress&cs=tinysrgb&w=1200"
  }
];

document.addEventListener("DOMContentLoaded", () => {
  // NAV + SECTIONS
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll(".section");

  // HERO / SEARCH
  const searchForm = document.getElementById("search-form");
  const roomResults = document.getElementById("room-results");
  const noRoomsText = document.getElementById("no-rooms");

  // BOOKING
  const bookingSection = document.getElementById("booking-section");
  const bookingForm = document.getElementById("booking-form");
  const bookingMessage = document.getElementById("booking-message");
  const bookingRoomIdInput = document.getElementById("bookingRoomId");
  const bookingCheckIn = document.getElementById("bookingCheckIn");
  const bookingCheckOut = document.getElementById("bookingCheckOut");
  const bookingGuests = document.getElementById("bookingGuests");
  const selectedRoomSummary = document.getElementById("selected-room-summary");
  const summaryNights = document.getElementById("summary-nights");
  const summaryRate = document.getElementById("summary-rate");
  const summaryTotal = document.getElementById("summary-total");

  // ADMIN
  const adminLoginForm = document.getElementById("admin-login-form");
  const adminLoginMsg = document.getElementById("admin-login-message");
  const adminDashboard = document.getElementById("admin-dashboard");
  const refreshReservationsBtn = document.getElementById("refreshReservations");
  const reservationTableBody = document.getElementById("reservation-table-body");
  const noReservationsText = document.getElementById("no-reservations");

  const statTotalReservations = document.getElementById(
    "stat-total-reservations"
  );
  const statTotalRevenue = document.getElementById("stat-total-revenue");
  const statUpcoming = document.getElementById("stat-upcoming");

  // FOOTER YEAR
  document.getElementById("year").textContent = new Date().getFullYear();

  // INITIAL RENDER: show all rooms
  renderRooms(ROOMS);

  // NAVIGATION HANDLING
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const targetId = link.dataset.target;

      navLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");

      sections.forEach((section) => {
        if (section.id === targetId) {
          section.classList.add("section--active");
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else if (section.id !== "hero-section") {
          section.classList.remove("section--active");
        } else if (targetId === "hero-section") {
          section.classList.add("section--active");
        }
      });
    });
  });

  // ROOM SEARCH
  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const checkIn = document.getElementById("checkIn").value;
    const checkOut = document.getElementById("checkOut").value;
    const guests = parseInt(document.getElementById("guests").value, 10) || 1;
    const roomType = document.getElementById("roomType").value;

    if (!checkIn || !checkOut) {
      alert("Please select both check-in and check-out dates.");
      return;
    }

    if (new Date(checkIn) >= new Date(checkOut)) {
      alert("Check-out date must be after the check-in date.");
      return;
    }

    const results = ROOMS.filter((room) => {
      const capacityOk = room.capacity >= guests;
      const typeOk = roomType === "any" ? true : room.type === roomType;
      return capacityOk && typeOk;
    });

    renderRooms(results);

    // Show Rooms section after search
    switchToSection("rooms-section");
  });

  function renderRooms(rooms) {
    roomResults.innerHTML = "";

    if (!rooms.length) {
      noRoomsText.classList.remove("hidden");
      return;
    }

    noRoomsText.classList.add("hidden");

    rooms.forEach((room) => {
      const card = document.createElement("article");
      card.className = "room-card";

      const amenitiesHtml = room.amenities
        .slice(0, 3)
        .map((a) => `<span><i class="fa-solid fa-circle-check"></i>${a}</span>`)
        .join("");

      card.innerHTML = `
        <div class="room-card__image" style="background-image:url('${room.image}')"></div>
        <div class="room-card__body">
          <h3 class="room-card__title">${room.name}</h3>
          <div class="room-card__meta">
            <span>${room.capacity} guest${room.capacity > 1 ? "s" : ""}</span>
            <span class="badge">${room.type.toUpperCase()}</span>
          </div>
          <div class="room-card__amenities">
            ${amenitiesHtml}
          </div>
          <p class="room-card__price">From $${room.price} / night</p>
          <div class="room-card__actions">
            <button class="btn btn-outline btn-sm" disabled>
              <i class="fa-solid fa-circle-info"></i> Details
            </button>
            <button class="btn btn-primary btn-sm book-btn" data-room-id="${room.id}">
              <i class="fa-solid fa-calendar-check"></i> Book now
            </button>
          </div>
        </div>
      `;

      roomResults.appendChild(card);
    });
  }

  // Helper: switch section
  function switchToSection(id) {
    sections.forEach((s) => {
      if (s.id === id) s.classList.add("section--active");
      else if (s.id !== "hero-section") s.classList.remove("section--active");
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.dataset.target === id);
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Delegate click for "Book now"
  roomResults.addEventListener("click", (e) => {
    const button = e.target.closest(".book-btn");
    if (!button) return;

    const roomId = parseInt(button.dataset.roomId, 10);
    const room = ROOMS.find((r) => r.id === roomId);
    if (!room) return;

    openBookingForRoom(room);
  });

  function openBookingForRoom(room) {
    bookingRoomIdInput.value = room.id;
    bookingGuests.value = room.capacity;

    selectedRoomSummary.innerHTML = `
      <h2>${room.name}</h2>
      <p><strong>Type:</strong> ${room.type.toUpperCase()}</p>
      <p><strong>Capacity:</strong> ${room.capacity} guest${room.capacity > 1 ? "s" : ""}</p>
      <p><strong>Base price:</strong> $${room.price} / night</p>
    `;
    selectedRoomSummary.classList.remove("hidden");

    const searchCheckIn = document.getElementById("checkIn").value;
    const searchCheckOut = document.getElementById("checkOut").value;
    if (searchCheckIn) bookingCheckIn.value = searchCheckIn;
    if (searchCheckOut) bookingCheckOut.value = searchCheckOut;

    updatePriceSummary();

    switchToSection("booking-section");
    resetBookingMessage();
  }

  function resetBookingMessage() {
    bookingMessage.textContent = "";
    bookingMessage.className = "status-message";
  }

  bookingCheckIn.addEventListener("change", updatePriceSummary);
  bookingCheckOut.addEventListener("change", updatePriceSummary);

  function updatePriceSummary() {
    const roomId = parseInt(bookingRoomIdInput.value, 10);
    const room = ROOMS.find((r) => r.id === roomId);
    if (!room) {
      summaryNights.textContent = "–";
      summaryRate.textContent = "$–";
      summaryTotal.textContent = "$–";
      return;
    }

    const nights = calculateNights(bookingCheckIn.value, bookingCheckOut.value);
    if (!nights) {
      summaryNights.textContent = "–";
      summaryRate.textContent = `$${room.price}`;
      summaryTotal.textContent = "$–";
      return;
    }

    const total = nights * room.price;
    summaryNights.textContent = nights;
    summaryRate.textContent = `$${room.price}`;
    summaryTotal.textContent = `$${total}`;
  }

  // BOOKING FORM SUBMIT
  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const roomId = parseInt(bookingRoomIdInput.value, 10);
    const room = ROOMS.find((r) => r.id === roomId);
    if (!room) {
      showBookingMessage("Please select a room from the Rooms page first.", true);
      return;
    }

    const name = document.getElementById("guestName").value.trim();
    const email = document.getElementById("guestEmail").value.trim();
    const checkIn = bookingCheckIn.value;
    const checkOut = bookingCheckOut.value;
    const guests = parseInt(bookingGuests.value, 10) || 1;
    const specialRequests = document
      .getElementById("specialRequests")
      .value.trim();

    if (!checkIn || !checkOut) {
      showBookingMessage("Please choose both check-in and check-out dates.", true);
      return;
    }

    if (new Date(checkIn) >= new Date(checkOut)) {
      showBookingMessage(
        "Check-out date must be after the check-in date.",
        true
      );
      return;
    }

    if (guests > room.capacity) {
      showBookingMessage(
        `Maximum capacity for this room is ${room.capacity} guest${
          room.capacity > 1 ? "s" : ""
        }.`,
        true
      );
      return;
    }

    const nights = calculateNights(checkIn, checkOut);
    const totalPrice = nights * room.price;

    const reservation = {
      id: Date.now(),
      name,
      email,
      roomName: room.name,
      roomId: room.id,
      checkIn,
      checkOut,
      guests,
      specialRequests,
      totalPrice
    };

    saveReservation(reservation);
    updatePriceSummary();
    showBookingMessage(
      `Reservation confirmed for ${name}! Total: $${totalPrice} (${nights} night${
        nights > 1 ? "s" : ""
      }).`,
      false
    );

    bookingForm.reset();
    bookingRoomIdInput.value = "";
    summaryNights.textContent = "–";
    summaryRate.textContent = "$–";
    summaryTotal.textContent = "$–";
  });

  function showBookingMessage(message, isError) {
    bookingMessage.textContent = message;
    bookingMessage.className =
      "status-message " +
      (isError ? "status-message--error" : "status-message--success");
  }

  function calculateNights(checkIn, checkOut) {
    if (!checkIn || !checkOut) return 0;
    const inDate = new Date(checkIn);
    const outDate = new Date(checkOut);
    const diff = outDate.getTime() - inDate.getTime();
    const nights = Math.round(diff / (1000 * 60 * 60 * 24));
    return nights > 0 ? nights : 0;
  }

  // LOCAL STORAGE HELPERS
  function getReservations() {
    try {
      const raw = localStorage.getItem("hotelReservations");
      return raw ? JSON.parse(raw) : [];
    } catch (err) {
      console.error("Error reading reservations:", err);
      return [];
    }
  }

  function saveReservation(reservation) {
    const reservations = getReservations();
    reservations.push(reservation);
    localStorage.setItem("hotelReservations", JSON.stringify(reservations));
  }

  function deleteReservation(id) {
    const reservations = getReservations().filter((r) => r.id !== id);
    localStorage.setItem("hotelReservations", JSON.stringify(reservations));
  }

  // ADMIN LOGIN
  adminLoginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("adminUser").value.trim();
    const password = document.getElementById("adminPass").value.trim();

    if (username === "admin" && password === "admin123") {
      adminLoginMsg.textContent = "Login successful.";
      adminLoginMsg.className =
        "status-message status-message--success";
      adminDashboard.classList.remove("hidden");
      loadReservationsIntoTable();
    } else {
      adminLoginMsg.textContent = "Invalid credentials.";
      adminLoginMsg.className = "status-message status-message--error";
      adminDashboard.classList.add("hidden");
    }
  });

  // ADMIN TABLE + STATS
  function loadReservationsIntoTable() {
    const reservations = getReservations();
    reservationTableBody.innerHTML = "";

    if (!reservations.length) {
      noReservationsText.classList.remove("hidden");
    } else {
      noReservationsText.classList.add("hidden");
    }

    let totalRevenue = 0;
    let upcomingCount = 0;
    const today = new Date();

    reservations.forEach((res) => {
      totalRevenue += res.totalPrice || 0;

      if (new Date(res.checkIn) > today) {
        upcomingCount++;
      }

      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${res.name}</td>
        <td>${res.email}</td>
        <td>${res.roomName}</td>
        <td>${res.checkIn}</td>
        <td>${res.checkOut}</td>
        <td>${res.guests}</td>
        <td>${res.totalPrice}</td>
        <td>
          <button class="btn btn-outline btn-sm delete-res-btn" data-id="${res.id}">
            Delete
          </button>
        </td>
      `;
      reservationTableBody.appendChild(tr);
    });

    statTotalReservations.textContent = reservations.length;
    statTotalRevenue.textContent = `$${totalRevenue}`;
    statUpcoming.textContent = upcomingCount;
  }

  refreshReservationsBtn.addEventListener("click", () => {
    loadReservationsIntoTable();
  });

  reservationTableBody.addEventListener("click", (e) => {
    const btn = e.target.closest(".delete-res-btn");
    if (!btn) return;

    const id = Number(btn.dataset.id);
    if (confirm("Delete this reservation?")) {
      deleteReservation(id);
      loadReservationsIntoTable();
    }
  });
});
