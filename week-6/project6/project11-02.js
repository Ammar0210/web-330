"use strict";
/*    JavaScript 7th Edition
      Chapter 11
      Project 11-02

      Project to city and state information from a provided postal code
      Author: Ammar Ahmed
      Date: 2026-11-23 

      Filename: project11-02.js
*/

let postalCode = document.getElementById("postalCode");
let place = document.getElementById("place");
let region = document.getElementById("region");
let country = document.getElementById("country");

// Look up a postal code when the user leaves the Postal Code field.
postalCode.onblur = function() {
   // Read the values entered in the form.
   let codeValue = postalCode.value.trim();
   let countryValue = country.value;

   // Clear any result from the previous lookup.
   place.value = "";
   region.value = "";

   if (codeValue === "") {
      return;
   }

   // Fetch the place and region associated with the selected postal code.
   fetch(`https://api.zippopotam.us/${countryValue}/${encodeURIComponent(codeValue)}`)
      .then(response => {
         if (!response.ok) {
            throw new Error(`Postal code lookup failed: HTTP ${response.status}`);
         }
         return response.json();
      })
      .then(json => {
         if (!json.places || json.places.length === 0) {
            throw new Error("No place information found for this postal code.");
         }
         place.value = json.places[0]["place name"];
         region.value = json.places[0]["state abbreviation"];
      })
      .catch(error => {
         console.log(error);
      });
};
