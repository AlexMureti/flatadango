// Simple test to make sure everything is working
const filmList = document.getElementById('films');
const movieDetails = document.getElementById('movie-details');

function renderMovie(movie) {
  const availableTickets = movie.capacity - movie.tickets_sold;
  movieDetails.innerHTML = `
    <h2>${movie.title}</h2>
    <img src="${movie.poster}" alt="${movie.title}" width="200">
    <p>${movie.description}</p>
    <p>Runtime: ${movie.runtime} minutes</p>
    <p>Showtime: ${movie.showtime}</p>
    <p>Available Tickets: ${availableTickets}</p>
    <button id="buy-ticket">${availableTickets > 0 ? 'Buy Ticket' : 'Sold Out'}</button>
  `;

  document.getElementById('buy-ticket').onclick = () => buyTicket(movie, availableTickets);
}

function buyTicket(movie, availableTickets) {
  if (availableTickets > 0) {
    movie.tickets_sold++;
    fetch(`http://localhost:3000/films/${movie.id}`, {
      method: 'PATCH',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ tickets_sold: movie.tickets_sold })
    })
    .then(() => renderMovie(movie));
  } else {
    alert('No tickets available!');
  }
}

function deleteFilm(id) {
  fetch(`http://localhost:3000/films/${id}`, { method: 'DELETE' })
    .then(() => loadFilms());
}

function loadFilms() {
  fetch('http://localhost:3000/films')
    .then(res => res.json())
    .then(films => {
      filmList.innerHTML = '';
      films.forEach(film => {
        const li = document.createElement('li');
        li.textContent = film.title;
        li.className = 'film item';
        if (film.capacity - film.tickets_sold === 0) {
          li.classList.add('sold-out');
        }

        // Show details on click
        li.onclick = () => renderMovie(film);

        // Add delete button
        const delBtn = document.createElement('button');
        delBtn.textContent = 'Delete';
        delBtn.onclick = (e) => {
          e.stopPropagation();
          deleteFilm(film.id);
        };

        li.appendChild(delBtn);
        filmList.appendChild(li);
      });
      if (films.length > 0) renderMovie(films[0]);
    });
}

loadFilms();
