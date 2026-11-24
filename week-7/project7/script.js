"use strict";

const chefs = [
  { name: "Chef A", specialty: "Italian cuisine", location: "New York" },
  { name: "Chef B", specialty: "French cuisine", location: "Paris" },
  { name: "Chef C", specialty: "Japanese cuisine", location: "Tokyo" }
];

function retrieveChef(index, delay) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(chefs[index]), delay);
  });
}

// AI-assisted refactor: async/await replaces Promise.allSettled().
// A single shared variable stores the most recently retrieved chef.
let currentChef;

async function displayChefs() {
  const requests = [
    retrieveChef(0, 600),
    retrieveChef(1, 900),
    retrieveChef(2, 1200)
  ];

  for (const request of requests) {
    currentChef = await request;
  }

  // OBSERVED FAILURE: chef1, chef2, and chef3 all show Chef C.
  // The shared currentChef is overwritten for each resolved request.
  // The DOM is then updated after all requests finish, using only the
  // last assigned chef instead of a different chef for each element.
  // This behavior is intentionally LEFT UNFIXED for Assignment 7.2.
  for (let index = 1; index <= 3; index++) {
    const el = document.getElementById(`chef${index}`);
    el.innerHTML = `<h2>${currentChef.name}</h2>
                    <p>Specialty: ${currentChef.specialty}</p>
                    <p>Location: ${currentChef.location}</p>`;
  }
}

displayChefs().catch((error) => console.error("Chef retrieval failed:", error));
