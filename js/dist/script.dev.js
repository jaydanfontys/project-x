"use strict";

//Determine some porperties that we need in the navigation and calculation
var current_open_page = 0;
console.log(document.querySelectorAll("#book>.page"));
var page_elements = document.querySelectorAll("#book>.page");
var amount_of_pages = page_elements.length; // console.log(page_elements,current_open_page,amount_of_pages)
//Make the correct order (z-index) of all the pages rendered

page_elements.forEach(function (page_element, index) {
  page_element.style.zIndex = amount_of_pages - index;
}); //Clicking on the website, makes the pages move. Left side is previous, right side is next

document.body.addEventListener("click", function (click_event) {
  //center of the page
  var center_page = window.innerWidth / 2;
  var clicked_x_position = click_event.clientX; //Check position left or side side of center screen

  if (clicked_x_position <= center_page) {
    //Clicked on the left side, so previous
    navigate_to_page(current_open_page - 1);
  } else {
    //Clicked on the right side, so next
    navigate_to_page(current_open_page + 1);
  }
}); //Navigating by using the arrows and numbers on your keyboard

document.body.addEventListener("keyup", function (key_event) {
  var pressed_key = key_event.key;

  switch (true) {
    //Navigation with numbers
    case parseInt(pressed_key) >= 0 || parseInt(pressed_key) <= amount_of_pages:
      navigate_to_page(parseInt(pressed_key));
      break;
    //Navigation with left and right arrow keys

    case pressed_key == "ArrowLeft":
      navigate_to_page(current_open_page - 1);
      break;

    case pressed_key == "ArrowRight":
      navigate_to_page(current_open_page + 1);
      break;
  }

  console.log(pressed_key);
}); // //Old way of defining a function
// function navigate_to_page(pagenumber){
// }
//New way of defining a function

var navigate_to_page = function navigate_to_page(pagenumber) {
  if (pagenumber >= 0 && pagenumber <= amount_of_pages) {
    // Play sound of the page flipping
    var sound_pageflip = new Audio("./sounds/page-flip.mp3");
    sound_pageflip.volume = 1; // Set volume to 50%
    // Add debugging and error handling for sound playback

    console.log("Attempting to play sound...");
    sound_pageflip.addEventListener('canplaythrough', function () {
      console.log("Sound is ready to play");
    });
    sound_pageflip.addEventListener('error', function (e) {
      console.error("Error loading sound:", e);
    }); // Try to play the sound

    var playPromise = sound_pageflip.play();

    if (playPromise !== undefined) {
      playPromise.then(function () {
        console.log("Sound started playing successfully"); // Stop the sound after the page transition completes (400ms)

        setTimeout(function () {
          sound_pageflip.pause();
          sound_pageflip.currentTime = 1;
        }, 400);
      })["catch"](function (error) {
        console.error("Sound playback failed:", error);
      });
    } // Actually open the pages to navigate to the selected page


    page_elements.forEach(function (page_element, index) {
      var pageNum = parseInt(page_element.getAttribute('data-page'));

      if (pageNum < pagenumber) {
        page_element.classList.add("turned");
        setTimeout(function () {
          page_element.style.zIndex = index;
        }, 250);
      } else {
        page_element.classList.remove("turned");
        setTimeout(function () {
          page_element.style.zIndex = amount_of_pages - index;
        }, 250);
      }
    }); // Set the selected page as the current page

    current_open_page = pagenumber; // Update active thumb indicator

    var _thumbs = document.querySelectorAll('.thumb');

    _thumbs.forEach(function (thumb) {
      var thumbPage = parseInt(thumb.getAttribute('data-page'));

      if (thumbPage === pagenumber) {
        thumb.classList.add('active');
      } else {
        thumb.classList.remove('active');
      }
    }); // Add or remove first-page class based on current page


    var bookContainer = document.querySelector('.book-container');

    if (pagenumber === 0) {
      // Only add floating effect on cover page
      bookContainer.classList.add('first-page');
    } else {
      bookContainer.classList.remove('first-page');
    }

    console.log("Navigation to page ".concat(pagenumber));
  }
}; // Map of page IDs to their page numbers


var pageMap = {
  'cover': 0,
  'chapter0': 1,
  'chapter1': 2,
  'chapter2': 3,
  'chapter3': 4,
  'chapter4': 5,
  'chapter5': 6,
  'end': 7
}; // Add click handlers for navigation arrows

document.querySelector('.nav-arrow.left').addEventListener('click', function () {
  navigate_to_page(current_open_page - 1);
});
document.querySelector('.nav-arrow.right').addEventListener('click', function () {
  navigate_to_page(current_open_page + 1);
}); // Remove the click event listeners from thumbnails

var thumbs = document.querySelectorAll('.thumb');
thumbs.forEach(function (thumb) {
  // Remove any existing click listeners
  var newThumb = thumb.cloneNode(true);
  thumb.parentNode.replaceChild(newThumb, thumb);
});
//# sourceMappingURL=script.dev.js.map
