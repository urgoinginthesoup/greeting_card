// finds the main card element in the HTML using its ID
const card = document.getElementById('birthdayCard');

// runs every time the card is clicked or tapped
function toggleCard() {
  // adds the 'is-open' class to trigger the CSS flip animation or triggers it to close i.e. get removed if the card is already open
  card.classList.toggle('is-open');
}