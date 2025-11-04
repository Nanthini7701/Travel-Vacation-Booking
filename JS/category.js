const favButtons=document.querySelectorAll('.fav');
const bookButtons=document.querySelectorAll('.card-info button');
let favCount=0,cartCount=0;
const favCountEl=document.getElementById('favCount');
const cartCountEl=document.getElementById('cartCount');

// Heart favorites
favButtons.forEach(btn=>{
  btn.addEventListener('click',()=>{
    btn.classList.toggle('active');
    if(btn.classList.contains('active')) favCount++;
    else favCount--;
    favCountEl.textContent=favCount;
  });
});

// Cart add
bookButtons.forEach(btn=>{
  btn.addEventListener('click',()=>{
    cartCount++;
    cartCountEl.textContent=cartCount;
  });
});

// Filter functionality
const tripFilters=document.querySelectorAll('.filterTrip');
const stayFilters=document.querySelectorAll('.filterStay');
const cards=document.querySelectorAll('.card');

function applyFilters(){
  const selectedTrips=[...tripFilters].filter(cb=>cb.checked).map(cb=>cb.value);
  const selectedStay=[...stayFilters].find(r=>r.checked)?.value || "all";

  cards.forEach(card=>{
    const trip=card.dataset.trip;
    const stay=card.dataset.stay;
    const matchesTrip=selectedTrips.length===0 || selectedTrips.includes(trip);
    const matchesStay=(selectedStay==="all") || (selectedStay===stay);
    if(matchesTrip && matchesStay){ card.style.display="block"; }
    else{ card.style.display="none"; }
  });
}

tripFilters.forEach(f=>f.addEventListener('change',applyFilters));
stayFilters.forEach(f=>f.addEventListener('change',applyFilters));

// Search functionality
const searchInput=document.getElementById('searchInput');
searchInput.addEventListener('input',()=>{
  const term=searchInput.value.toLowerCase();
  cards.forEach(card=>{
    const title=card.querySelector('h4').textContent.toLowerCase();
    card.style.display=title.includes(term)?"block":"none";
  });
});