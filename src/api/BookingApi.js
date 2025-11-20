// Pretend this is your backend (Flask/Express/etc.)

const SERVICES = [
  { id: "massage", name: "Deep Tissue Massage", durationMinutes: 60 },
  { id: "facial", name: "Aromatherapy Facial", durationMinutes: 45 },
  { id: "hot_stone", name: "Hot Stone Therapy", durationMinutes: 60 },
];

const THERAPISTS = [
  { id: "t1", name: "Sarah", services: ["massage", "hot_stone"] },
  { id: "t2", name: "Michael", services: ["massage", "facial"] },
  { id: "t3", name: "Lynn", services: ["facial", "hot_stone"] },
];

// In-memory bookings store: [{date, time, therapistId}]
let BOOKINGS = [
  {
    date: "2025-11-19",
    time: "09:00",
    therapistId: "t1",
    serviceId: "massage",
    clientName: "Amina",
  },
];

const WORKING_HOURS = {
  start: "09:00",
  end: "17:00",
  slotMinutes: 30,
};

function generateTimeSlots() {
  const slots = [];
  const [sh, sm] = WORKING_HOURS.start.split(":").map(Number);
  const [eh, em] = WORKING_HOURS.end.split(":").map(Number);

  let current = sh * 60 + sm;
  const end = eh * 60 + em;

  while (current + WORKING_HOURS.slotMinutes <= end) {
    const h = String(Math.floor(current / 60)).padStart(2, "0");
    const m = String(current % 60).padStart(2, "0");
    slots.push(`${h}:${m}`);
    current += WORKING_HOURS.slotMinutes;
  }
  return slots;
}

export function fetchServices() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(SERVICES), 300);
  });
}

export function fetchTherapistsForService(serviceId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(THERAPISTS.filter((t) => t.services.includes(serviceId)));
    }, 300);
  });
}

export function fetchAvailableSlots({ date, therapistId }) {
  return new Promise((resolve) => {
    const allSlots = generateTimeSlots();
    const taken = BOOKINGS.filter(
      (b) => b.date === date && b.therapistId === therapistId
    ).map((b) => b.time);

    const available = allSlots.filter((slot) => !taken.includes(slot));
    setTimeout(() => resolve(available), 300);
  });
}

export function createBooking(payload) {
  return new Promise((resolve, reject) => {
    const { date, time, therapistId } = payload;

    const clash = BOOKINGS.find(
      (b) => b.date === date && b.time === time && b.therapistId === therapistId
    );

    if (clash) {
      return setTimeout(
        () => reject(new Error("That slot was just taken. Please pick another.")),
        400
      );
    }

    BOOKINGS.push(payload);
    setTimeout(() => resolve(payload), 400);
  });
}
