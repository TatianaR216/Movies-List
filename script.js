//Home Alone 1: 103 mins
//Home Alone 2: 120 mins
//Krampus: 98 mins
//The Santa Clause 1: 108 mins
//Charlie Brown Christmas: 25 mins
//This Christmas: 117 mins
//Christmas with the Kranks: 98 mins
//Harry Potter (1st one): 152 mins 
//Arthur Christmas: 98 mins
//The Polar Express: 99 mins
//The Christmas Chronicles: 103 mins

//For each movie on this list, sort them from shortest to longest
//The bottom of the list should hold a tally of how many movies I have watched out of how many I wanted to watch in total
//If the box is checked, it tallies the total watched over the total movies listed
//Top of the page should show how many days until Christmas

//List of movies with runtime and if it was watched or not. False = not watched
const movies = [  
  { title: "Home Alone", runtime: 103, watched: false }, 
  { title: "Home Alone 2", runtime: 120, watched: false },
  { title: "Krampus", runtime: 98, watched: false },
  { title: "The Santa Clause", runtime: 108, watched: false },
  { title: "Charlie Brown Christmas", runtime: 25, watched: false },
  { title: "This Christmas", runtime: 117, watched: false },
  { title: "Christmas with the Kranks", runtime: 98, watched: false },
  { title: "Harry Potter and the Sorcerer's Stone", runtime: 152, watched: false },
  { title: "Arthur Christmas", runtime: 98, watched: false },
  { title: "The Polar Express", runtime: 99, watched: false },
  { title: "The Christmas Chronicles", runtime: 103, watched: false },
];

//Sort the movies from shortest time to longest. Putting "first.time - second.time" helps to sort them the way I want
movies.sort((first, second) => first.runtime - second.runtime);

//changing a movie from not watched to watched. 0 is the first movie on the list
movies[0].watched;
console.log(movies[0].watched); //this will return the false or "not watched" so that my tally can start with 11 movies to watch.

//this is where my tally coding starts
let toWatch = 0; 
let watched = 0;

//this pulls the html document/list
const movieList = document.getElementById("movie-list"); 
const movieCount = document.getElementById("movie-count");
//now I find which movies need to be watched

//next line means "for the current movie of all the movies" print the movie titles
for (const movie of movies) {
  console.log(movie.title);

const listItem = document.createElement("li");
const checkbox = document.createElement("input"); //tells the page to add a checkbox
checkbox.type = "checkbox";
checkbox.checked = movie.watched;
checkbox.addEventListener("change", () => { //makes the checkbox 
  movie.watched = checkbox.checked;
  watched = 0;
//CC Assisted
  for (const movie of movies) {
  if (movie.watched === true) {
    watched = watched + 1;
  }

movieCount.textContent = `Movies Watched: ${watched.toString().padStart(2, "0")}/11`; 
} //Tally
}); //closes this loop
const movieText = document.createElement("span");
listItem.appendChild(checkbox);
listItem.appendChild(movieText);
movieList.appendChild(listItem); //adds the child to the parent. ***CC Assisted***

movieText.textContent = `${movie.title}, runtime: ${movie.runtime} mins`; //makes the code show the time next to the movie on the list
  
if (movie.watched === false) {
  toWatch = toWatch + 1 
 }
else {
  watched = watched + 1;
}
};

console.log(toWatch); //Not sure if this is needed

const countdown = document.getElementById("countdown");
const today = new Date();
const christmas = new Date(today.getFullYear(), 11, 25);
const difference = christmas - today;
const daysUntilChristmas = Math.ceil(difference / 86400000);
countdown.textContent = `Days Until Christmas: ${daysUntilChristmas}`;
