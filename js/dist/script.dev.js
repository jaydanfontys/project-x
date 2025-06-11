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
  //Make sure the book doesn't go in the 6th dimension (outside of the pagenumbers available)
  if (pagenumber >= 0 && pagenumber <= amount_of_pages) {
    //Play sound of the page flipping
    var sound_pageflip = new Audio("project-x/sounds/page-flip.wav");
    sound_pageflip.play(); //Actually open the pages to navigate to the selected page

    page_elements.forEach(function (page_element, index) {
      if (index + 1 <= pagenumber) {
        page_element.classList.add("turned");
        setTimeout(function () {
          page_element.style.zIndex = index; //Make sure the z-index is correct for the side it is on
        }, 250);
      } else {
        page_element.classList.remove("turned");
        setTimeout(function () {
          page_element.style.zIndex = amount_of_pages - index; //Make sure the z-index is correct for the side it is on
        }, 250);
      }
    }); //Set the selected page as the current page

    current_open_page = pagenumber; // Update active thumb indicator

    thumbs.forEach(function (t) {
      return t.classList.remove('active');
    });
    thumbs[pagenumber].classList.add('active');
    console.log("Navigation to page ".concat(pagenumber));
  }
};

var thumbs = document.querySelectorAll('.thumb');
thumbs.forEach(function (thumb) {
  thumb.addEventListener('click', function (e) {
    e.preventDefault(); // Prevent default anchor behavior

    var pageNumber = parseInt(thumb.getAttribute('data-page'));
    thumbs.forEach(function (t) {
      return t.classList.remove('active');
    });
    thumb.classList.add('active');
    navigate_to_page(pageNumber);
  });
});
//# sourceMappingURL=script.dev.js.map
