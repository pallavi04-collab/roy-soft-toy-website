// Welcome alert when page loads
alert("Welcome to Roy Soft Toy Store! 🧸 Enjoy shopping!");

// Select all table rows
var rows = document.querySelectorAll("table tr");

// Loop through each row (except header)
for (var i = 1; i < rows.length; i++) {
    var discountCell = rows[i].cells[3];

    // Check discount value
    if (discountCell.innerText.includes("%")) {
        discountCell.style.color = "green";
        discountCell.style.fontWeight = "bold";
    } else {
        discountCell.style.color = "red";
        discountCell.style.fontWeight = "bold";
    }
}
// Simple welcome effect
window.onload = function () {
    console.log("Roy Soft Toy Store Loaded 🎬");
};

// Hover sound-like effect (visual)
let cards = document.querySelectorAll(".card");

cards.forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.boxShadow = "0 0 20px #e50914";
    });

    card.addEventListener("mouseleave", () => {
        card.style.boxShadow = "none";
    });
});


// Console message
console.log("Roy Soft Toy Store website loaded successfully");
