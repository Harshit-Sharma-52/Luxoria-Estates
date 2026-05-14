import { apiPost } from '../services/api.js';

let bookingMonth = new Date().getMonth();
let bookingYear = new Date().getFullYear();
let selectedDay = null;
let selectedTime = null;

export function renderBookingCalendar() {
  const container = document.getElementById('bookingCalendar');
  if (!container) return;
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  container.innerHTML = `
    <div class="booking-calendar">
      <div class="booking-calendar-header">
        <span class="booking-calendar-month">${monthNames[bookingMonth]} ${bookingYear}</span>
        <div class="booking-calendar-nav">
          <button class="calendar-nav-btn" onclick="prevMonth()">‹</button>
          <button class="calendar-nav-btn" onclick="nextMonth()">›</button>
        </div>
      </div>
      <div class="calendar-weekdays">
        <span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
      </div>
      <div class="calendar-days" id="calendarDays"></div>
      <div style="margin-top: 20px;">
        <label style="display:block;color:var(--text-secondary);font-size:12px;text-transform:uppercase;letter-spacing:1px;margin-bottom:10px;font-weight:600;">Available Time Slots</label>
        <div class="time-slots" id="timeSlots"></div>
      </div>
      <button class="submit-btn" style="margin-top: 20px;" onclick="confirmBooking()">Confirm Booking</button>
    </div>`;
  renderCalendarDays();
  renderTimeSlots();
}

function renderCalendarDays() {
  const daysContainer = document.getElementById('calendarDays');
  if (!daysContainer) return;
  const firstDay = new Date(bookingYear, bookingMonth, 1).getDay();
  const daysInMonth = new Date(bookingYear, bookingMonth + 1, 0).getDate();
  const today = new Date();
  let html = '';
  for (let i = 0; i < firstDay; i++) html += '<div class="calendar-day other-month"></div>';
  for (let d = 1; d <= daysInMonth; d++) {
    const isPast = new Date(bookingYear, bookingMonth, d) < new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const isSelected = selectedDay === d;
    html += `<div class="calendar-day ${isPast ? 'disabled' : ''} ${isSelected ? 'selected' : ''}" onclick="${isPast ? '' : `selectCalendarDay(${d})`}">${d}</div>`;
  }
  daysContainer.innerHTML = html;
}

window.selectCalendarDay = function(day) {
  selectedDay = day;
  renderCalendarDays();
  renderTimeSlots();
};

function renderTimeSlots() {
  const container = document.getElementById('timeSlots');
  if (!container || !selectedDay) {
    if (container) container.innerHTML = '<div style="color:var(--text-dim);font-size:13px;padding:10px;">Please select a date first</div>';
    return;
  }
  const slots = ['09:00 AM', '10:00 AM', '11:00 AM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM'];
  container.innerHTML = slots.map(t => `<div class="time-slot ${selectedTime === t ? 'selected' : ''}" onclick="selectTimeSlot('${t}')">${t}</div>`).join('');
}

window.selectTimeSlot = function(time) {
  selectedTime = time;
  renderTimeSlots();
};

window.nextMonth = function() {
  bookingMonth++;
  if (bookingMonth > 11) { bookingMonth = 0; bookingYear++; }
  selectedDay = null;
  selectedTime = null;
  renderBookingCalendar();
};

window.prevMonth = function() {
  bookingMonth--;
  if (bookingMonth < 0) { bookingMonth = 11; bookingYear--; }
  selectedDay = null;
  selectedTime = null;
  renderBookingCalendar();
};

window.confirmBooking = function() {
  if (!selectedDay || !selectedTime) {
    alert('Please select a date and time slot.');
    return;
  }
  const name = document.getElementById('bookingName')?.value.trim();
  const email = document.getElementById('bookingEmail')?.value.trim();
  const phone = document.getElementById('bookingPhone')?.value.trim();
  const type = document.getElementById('bookingType')?.value || 'Property Purchase';
  const notes = document.getElementById('bookingNotes')?.value.trim() || '';
  if (!name || !email) { alert('Please fill in your name and email in the details form.'); return; }
  const dateStr = `${selectedDay}/${bookingMonth + 1}/${bookingYear}`;
  apiPost('booking', { name, email, phone, type, date: dateStr, time: selectedTime, notes }).then(result => {
    if (result.success) { alert(result.message); selectedDay = null; selectedTime = null; renderBookingCalendar(); }
    else { alert(result.error || 'Booking failed. Please call us at +377 97 700 000.'); }
  });
};
