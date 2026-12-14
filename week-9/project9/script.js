/*
  WEB330-308E Enterprise JavaScript II – Assignment 9.2
  Author: Ammar Ahmed
  Date: December 3, 2026
  AI-guided introductory async/await example
*/
"use strict";

// A function scope keeps the catalog and DOM references out of global scope.
(() => {
  const books = [
    { code: "BK-101", title: "The River Map", author: "Jordan Lee", genre: "Adventure", availability: "Available" },
    { code: "BK-102", title: "A Quiet Observatory", author: "Morgan Reed", genre: "Science Fiction", availability: "Checked out" },
    { code: "BK-103", title: "The Garden Journal", author: "Casey Brooks", genre: "Nonfiction", availability: "Available" }
  ];

  const form = document.getElementById("book-form");
  const codeInput = document.getElementById("book-code");
  const searchButton = document.getElementById("search-button");
  const message = document.getElementById("message");
  const result = document.getElementById("book-result");

  // Promise simulates the delay of a server response.
  function fetchBook(code) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const book = books.find(item => item.code === code.toUpperCase());
        if (book) {
          resolve(book);
        } else {
          reject(new Error(`No book was found for code ${code}.`));
        }
      }, 600);
    });
  }

  function displayBook(book) {
    // The resolved book is passed directly, never read from shared async state.
    document.getElementById("book-title").textContent = book.title;
    document.getElementById("book-author").textContent = book.author;
    document.getElementById("book-genre").textContent = book.genre;
    document.getElementById("book-availability").textContent = book.availability;
    result.hidden = false;
  }

  form.addEventListener("submit", async event => {
    event.preventDefault();
    const code = codeInput.value.trim();
    result.hidden = true;
    message.className = "message";

    if (!code) {
      message.textContent = "Please enter a book code.";
      message.classList.add("error");
      return;
    }

    searchButton.disabled = true;
    searchButton.textContent = "Searching...";
    message.textContent = "Searching the catalog...";

    try {
      // The next line cannot run until the Promise resolves.
      const book = await fetchBook(code);
      displayBook(book);
      message.textContent = "Book found successfully.";
      message.classList.add("success");
    } catch (error) {
      message.textContent = error.message;
      message.classList.add("error");
    } finally {
      // Re-enable the form whether the request succeeded or failed.
      searchButton.disabled = false;
      searchButton.textContent = "Find Book";
    }
  });
})();
