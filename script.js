// Auto and normal floors
const automaticFloors = [1, 6, 13];
const normalFloors = Array.from({length: 14}, (_, i) => i+1).filter(f => !automaticFloors.includes(f));

// Create 24 time slots
const timeSlots = Array.from({length: 24}, (_, i) => {
  let start = `${String(i).padStart(2,'0')}:00`;
  let end = `${String((i+1)%24).padStart(2,'0')}:00`;
  return `${start} - ${end}`;
});

// Elements
const dateSelect = document.getElementById('dateSelect');
const autoFloorSelect = document.getElementById('autoFloorSelect');
const normalFloorSelect = document.getElementById('normalFloorSelect');
const slotsContainer = document.getElementById('slotsContainer');
const machineInfo = document.getElementById('machineInfo');

const infoModal = document.getElementById('infoModal');
const bookingDetails = document.getElementById('bookingDetails');
const closeModal = document.getElementById('closeModal');

// Populate date dropdown - today & tomorrow
const today = new Date();
for (let i = 0; i < 2; i++) {
  const date = new Date(today);
  date.setDate(today.getDate() + i);
  const option = document.createElement('option');
  option.value = date.toISOString().split('T')[0];
  option.textContent = date.toDateString();
  dateSelect.appendChild(option);
}

// Populate floors
automaticFloors.forEach(floor => {
  let opt = document.createElement('option');
  opt.value = floor;
  opt.textContent = `Floor ${floor}`;
  autoFloorSelect.appendChild(opt);
});
normalFloors.forEach(floor => {
  let opt = document.createElement('option');
  opt.value = floor;
  opt.textContent = `Floor ${floor}`;
  normalFloorSelect.appendChild(opt);
});

function loadSlots(type, floor) {
  slotsContainer.innerHTML = '';
  machineInfo.textContent = '';

  if (!dateSelect.value || !floor) return;

  machineInfo.textContent = `${type} - Floor ${floor}`;

  timeSlots.forEach(slotTime => {
    const slotBtn = document.createElement('div');
    slotBtn.classList.add('slot');
    const slotId = `${dateSelect.value}-${type}-${floor}-${slotTime}`;

    // Get booking info if exists
    const bookData = localStorage.getItem(slotId);
    if (bookData) {
      slotBtn.classList.add('booked');
    }

    slotBtn.textContent = slotTime;
    // Handle both booking and viewing info
    slotBtn.onclick = () => {
      if (slotBtn.classList.contains('booked')) {
        // Show booking info
        const info = JSON.parse(localStorage.getItem(slotId));
        let html = "";
        if (info && info.name && info.mobile) {
          html += `<b>Name:</b> ${info.name}<br>`;
          html += `<b>Mobile:</b> ${info.mobile}`;
        } else {
          html += "No info available.";
        }
        bookingDetails.innerHTML = html;
        infoModal.style.display = 'block';
      } else {
        // Book slot, prompt for details
        showBookingForm(slotId, slotBtn);
      }
    };
    slotsContainer.appendChild(slotBtn);
  });
}

// Booking with name and mobile
function showBookingForm(slotId, slotBtn) {
  // Use prompt for simplicity (for a simple modal, expand this function)
  let name = prompt("Enter your name:");
  if (!name) return;
  let mobile = prompt("Enter your mobile number:");
  if (!mobile) return;
  // Save details
  localStorage.setItem(slotId, JSON.stringify({name, mobile}));
  slotBtn.classList.add('booked');
}

// Modal close handler
closeModal.onclick = () => {
  infoModal.style.display = 'none';
};
window.onclick = (event) => {
  if (event.target === infoModal) {
    infoModal.style.display = 'none';
  }
};

// Events
autoFloorSelect.addEventListener('change', () => {
  normalFloorSelect.value = '';
  if (autoFloorSelect.value) loadSlots('Automatic Washing Machine', parseInt(autoFloorSelect.value));
});
normalFloorSelect.addEventListener('change', () => {
  autoFloorSelect.value = '';
  if (normalFloorSelect.value) loadSlots('Normal Washing Machine', parseInt(normalFloorSelect.value));
});
dateSelect.addEventListener('change', () => {
  if (autoFloorSelect.value) {
    loadSlots('Automatic Washing Machine', parseInt(autoFloorSelect.value));
  } else if (normalFloorSelect.value) {
    loadSlots('Normal Washing Machine', parseInt(normalFloorSelect.value));
  }
});





