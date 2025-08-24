/* Slideshow Feature */
var slide_index = 0;
var slide_prev = 0;
var interval;
var slides = document.getElementsByClassName("slide_item");
var dots = document.getElementsByClassName("dot_nav");
carousel(slide_index);

function currentDiv(n) {
  slide_index = n;
  clearInterval(interval);
  carousel(n);

}

function carousel(index) {
  slides[slide_prev].style.display = "none";
  dots[slide_prev].style.filter = "grayscale(100%)";

  /*for (var i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";  
  }
  for (var i = 0; i < dots.length; i++) {
    dots[i].style.filter = "grayscale(100%)";
  }*/
  
  //animate({height: "20px"}
  
  slides[index].style.display = "block";
  dots[index].style.filter = "grayscale(0%)";
  slide_index = (index+1)%slides.length;
  slide_prev = index;
  interval=setTimeout(carousel, 5000, slide_index); 
  // Change image every 2 seconds
}

/* Back to Top Button */
function scrollToTop() {
  window.scrollTo(0,0);
}

var quoteList = [
  "The Earth is what we all have in common — Wendell Berry", 
  "Never doubt that a small group of thoughtful, committed citizens can change the world; indeed, it is the only thing that ever has — Margaret Mead", 
  "One of the first conditions of happiness is that the link between man and nature shall not be broken — Leo Tolstoy", 
  "The Earth will not continue to offer its harvest, except with faithful stewardship. We cannot say we love the land and then take steps to destroy it for use by future generations — John Paul II", 
  "A nation that destroys its soils destroys itself. Forests are the lungs of our land, purifying the air and giving fresh strength to our people — Franklin D. Roosevelt", 
];

var quote = document.getElementById("quote");
var quoteBtn = document.getElementById("quoteBtn");
var count = 0;

if (quoteBtn) {
  quoteBtn.addEventListener("click", displayQuote);
}

function displayQuote() {
  quote.innerHTML = quoteList[count];
  count++;
  if (count == quoteList.length) {
    count = 0;
  }
}
