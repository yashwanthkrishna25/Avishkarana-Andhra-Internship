// ==========================================================================
// Day 4: JavaScript Basics - Interactive Ticket Form
// ==========================================================================

// 1. Select the elements from our HTML page
const bookButton = document.getElementById('book-btn');
const quantityInput = document.getElementById('ticket-quantity');

// Hardcoded price per ticket for our movie ($10 per ticket)
const TICKET_PRICE = 10;

// 2. Add an Event Listener to detect when the user clicks the button
bookButton.addEventListener('click', function() {
    
    // 3. Get the current value from the input field and turn it into a number
    const numberOfTickets = parseInt(quantityInput.value);

    // 4. Basic Validation: Ensure the user is entering a valid number of tickets
    if (isNaN(numberOfTickets) || numberOfTickets <= 0) {
        alert("Please enter a valid number of tickets (minimum 1).");
        return; // Stops the function from running further
    }

    // 5. Calculate the total price
    const totalCost = numberOfTickets * TICKET_PRICE;

    // 6. Day 4 Interaction: Display the output using a standard alert popup
    alert("You have selected " + numberOfTickets + " ticket(s).\nTotal Cost: $" + totalCost);
});