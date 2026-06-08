// DOM Hook Selectors
const bookButton = document.getElementById('book-btn');
const quantityInput = document.getElementById('ticket-quantity');
const showtimeSelect = document.getElementById('showtime');
const receiptDisplay = document.getElementById('receipt-display');

const UNIT_TICKET_PRICE = 12; // Premium experience pricing

bookButton.addEventListener('click', () => {
    const seatsToBook = parseInt(quantityInput.value);
    const timeSelected = showtimeSelect.value;

    if (isNaN(seatsToBook) || seatsToBook <= 0) {
        receiptDisplay.style.display = 'block';
        receiptDisplay.innerHTML = `<p style="color: #e50914; font-weight:bold;">⚠️ Error: Please define an accurate seat allotment count.</p>`;
        return;
    }

    const calculatedTotal = seatsToBook * UNIT_TICKET_PRICE;

    // Output structure via Template Literals
    receiptDisplay.innerHTML = `
        <h4 style="color: #46d369; margin-bottom: 8px;">✔️ Reservation Completed Successfully</h4>
        <p style="font-size: 0.9rem; margin-bottom: 4px;">Theater Session: <strong>${timeSelected}</strong></p>
        <p style="font-size: 0.9rem; margin-bottom: 12px;">Total Box Seats Reserved: <strong>${seatsToBook}</strong></p>
        <p style="font-size: 1.1rem; color: #fff; font-weight: bold;">Grand Total: $${calculatedTotal}</p>
    `;

    receiptDisplay.style.display = 'block';
});