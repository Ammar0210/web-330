/*
  Pragmatic JavaScript
  Programming Assignment / WEB330 Assignment 8.2

  Author: Ammar Ahmed
  Date: November 30, 2026
  Filename: script.js
*/

"use strict";

// Keep the movie catalog local to the lookup; no movie object is stored globally.
function fetchMovie(title) {
  const movies = [
  {
    title: "Inception",
    director: "Christopher Nolan",
    year: 2010,
    synopsis: "A skilled thief enters other people's dreams and faces a mission that challenges his sense of reality."
  },
  {
    title: "Interstellar",
    director: "Christopher Nolan",
    year: 2014,
    synopsis: "A team of explorers travels through space in search of a new home for humanity."
  },
  {
    title: "The Matrix",
    director: "Lana and Lilly Wachowski",
    year: 1999,
    synopsis: "A computer hacker discovers that the world he knows is a simulation and joins a fight for freedom."
  },
  {
    title: "Spirited Away",
    director: "Hayao Miyazaki",
    year: 2001,
    synopsis: "A young girl enters a spirit world and must find the courage to rescue her parents."
  },
  {
    title: "Casablanca",
    director: "Michael Curtiz",
    year: 1942,
    synopsis: "In wartime Morocco, a nightclub owner is forced to choose between love and doing what is right."
  }
  ];

  // A Promise simulates the asynchronous movie retrieval in the assignment.
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const movie = movies.find(
        (item) => item.title.toLowerCase() === title.trim().toLowerCase()
      );

      if (movie) {
        resolve(movie);
      } else {
        reject(new Error(`No movie found for "${title}". Please try another title.`));
      }
    }, 500);
  });
}

function displayMovie(movie) {
  // The result is passed in directly; no shared variable is read.
  document.getElementById("movie-title").textContent = movie.title;
  document.getElementById("movie-director").textContent = `Director: ${movie.director}`;
  document.getElementById("movie-year").textContent = `Release year: ${movie.year}`;
  document.getElementById("movie-synopsis").textContent = movie.synopsis;
}

document.getElementById("movie-form").addEventListener("submit", async (event) => {
  event.preventDefault();

  const title = document.getElementById("title-input").value.trim();
  const movieInfo = document.getElementById("movie-info");
  const errorMessage = document.getElementById("error-message");
  const submitButton = event.currentTarget.querySelector('button[type="submit"]');

  errorMessage.textContent = "";
  movieInfo.hidden = true;

  if (!title) {
    errorMessage.textContent = "Please enter a movie title.";
    return;
  }

  // Disable overlapping submissions while a lookup is in progress.
  submitButton.disabled = true;
  submitButton.textContent = "Searching...";

  try {
    // REPAIR: await the lookup before using the result.
    // The faulty flow displayed shared state before the lookup finished.
    const movie = await fetchMovie(title);
    displayMovie(movie);
    movieInfo.hidden = false;
  } catch (error) {
    errorMessage.textContent = error.message;
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Search";
  }
});
