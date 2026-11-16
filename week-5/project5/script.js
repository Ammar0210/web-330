/*
  Pragmatic JavaScript
  Chapter 2
  Programming Assignment: Callback Functions

  Author: Ammar Ahmed
  Date: November 16, 2026
  Filename: script.js
*/

"use strict";

// An in-memory object array representing the restaurant's tables.
// Reservations do not persist after a browser refresh.
let tables = [
  { tableNumber: 1, capacity: 2, isReserved: false },
  { tableNumber: 2, capacity: 2, isReserved: false },
  { tableNumber: 3, capacity: 4, isReserved: true },
  { tableNumber: 4, capacity: 4, isReserved: false },
  { tableNumber: 5, capacity: 4, isReserved: false },
  { tableNumber: 6, capacity: 6, isReserved: true },
  { tableNumber: 7, capacity: 6, isReserved: false },
  { tableNumber: 8, capacity: 8, isReserved: false }
];

/**
 * Reserve a table with an asynchronous success callback.
 * @param {number} tableNumber - Table number requested.
 * @param {Function} callback - Receives a message and an error flag.
 * @param {number} time - Delay in milliseconds before success is reported.
 */
function reserveTable(tableNumber, callback, time) {
  const table = tables.find(function (item) {
    return item.tableNumber === Number(tableNumber);
  });

  // Unavailable or nonexistent tables return an error immediately.
  if (!table) {
    callback("Table " + tableNumber + " does not exist. Choose a number from 1 to 8.", true);
    return;
  }

  if (table.isReserved) {
    callback("Sorry, Table " + tableNumber + " is already reserved. Please choose another table.", true);
    return;
  }

  // Mark it reserved BEFORE waiting to prevent duplicate bookings.
  table.isReserved = true;
  setTimeout(function () {
    callback("Success! Table " + tableNumber + " is now reserved.", false);
  }, time);
}

const reservationForm = document.getElementById("reservationForm");
const nameInput = document.getElementById("name");
const numberInput = document.getElementById("tableNumber");
const reserveButton = document.getElementById("reserveButton");
const messageElement = document.getElementById("message");
const availabilityGrid = document.getElementById("availabilityGrid");

// Keep status messages safe by inserting plain text, not raw HTML.
function showMessage(text, status) {
  messageElement.textContent = text;
  messageElement.className = "feedback " + status;
}

// Show the current state of each table and let users select a table.
function renderTables() {
  availabilityGrid.replaceChildren();

  tables.forEach(function (table) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "table-option" + (table.isReserved ? " is-reserved" : "");
    button.disabled = table.isReserved;
    button.setAttribute("aria-label", "Table " + table.tableNumber + ", seats " + table.capacity + ", " + (table.isReserved ? "reserved" : "available"));
    button.setAttribute("aria-pressed", String(!table.isReserved && Number(numberInput.value) === table.tableNumber));
    button.innerHTML = '<span class="table-icon" aria-hidden="true">✧</span>' +
      '<span class="table-name">TABLE ' + table.tableNumber + '</span>' +
      '<span class="table-capacity">' + table.capacity + ' SEATS</span>' +
      '<span class="table-status">' + (table.isReserved ? 'RESERVED' : 'AVAILABLE') + '</span>';

    button.addEventListener("click", function () {
      numberInput.value = table.tableNumber;
      renderTables();
      numberInput.focus();
    });
    availabilityGrid.appendChild(button);
  });
}

numberInput.addEventListener("input", renderTables);

// When the form is submitted, call reserveTable with a callback that
// updates the webpage with either a success or an error message.
reservationForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const customerName = nameInput.value.trim();
  const selectedNumber = Number(numberInput.value);

  if (!customerName) {
    showMessage("Please enter your name to make a reservation.", "error");
    nameInput.focus();
    return;
  }

  if (!numberInput.value || !Number.isInteger(selectedNumber)) {
    showMessage("Please enter a valid whole-number table number.", "error");
    numberInput.focus();
    return;
  }

  showMessage("Checking availability for Table " + selectedNumber + "…", "pending");
  reserveButton.disabled = true;

  reserveTable(selectedNumber, function (resultMessage, isError) {
    showMessage(isError ? resultMessage : "Thank you, " + customerName + "! " + resultMessage, isError ? "error" : "success");
    reserveButton.disabled = false;
    renderTables();
  }, 1000);

  // Immediately reflect newly reserved tables while the callback waits.
  renderTables();
});

renderTables();
