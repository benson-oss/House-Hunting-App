// Toggle login/register simulation
document.querySelector("#auth form").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Login/Register functionality coming soon!");
});

// Landlord dashboard form submission
document.querySelector("#landlord form").addEventListener("submit", function(e) {
  e.preventDefault();

  const houseTitle = e.target.querySelector("input[placeholder='House Title']").value;
  const location = e.target.querySelector("input[placeholder='Location']").value;
  const price = e.target.querySelector("input[placeholder='Price']").value;
  const bedrooms = e.target.querySelector("input[placeholder='Bedrooms']").value;
  const landlordName = e.target.querySelector("input[placeholder='Landlord Name']").value;
  const landlordPhone = e.target.querySelector("input[placeholder='Landlord Phone']").value;
  const caretakerName = e.target.querySelector("input[placeholder='Caretaker Name']").value;
  const caretakerPhone = e.target.querySelector("input[placeholder='Caretaker Phone']").value;

  alert(
    `Rental Posted!\n\n` +
    `Title: ${houseTitle}\nLocation: ${location}\nPrice: ${price}\nBedrooms: ${bedrooms}\n` +
    `Landlord: ${landlordName} (${landlordPhone})\nCaretaker: ${caretakerName} (${caretakerPhone})`
  );

  e.target.reset();
});

// Search bar simulation
document.querySelector("#home .search-bar button").addEventListener("click", function() {
  const searchInput = document.querySelector("#home .search-bar input").value;
  const priceRange = document.querySelector("#home .search-bar select:nth-of-type(1)").value;
  const bedrooms = document.querySelector("#home .search-bar select:nth-of-type(2)").value;
  const houseType = document.querySelector("#home .search-bar select:nth-of-type(3)").value;

  alert(
    `Searching rentals...\n\n` +
    `Location: ${searchInput}\nPrice Range: ${priceRange}\nBedrooms: ${bedrooms}\nHouse Type: ${houseType}`
  );
});

// Admin dashboard simulation
document.querySelector("#admin").addEventListener("click", function() {
  alert("Admin dashboard features coming soon!");
});






