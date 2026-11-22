// SELECT ALL NAVIGATION BUTTONS

const navLinks = document.querySelectorAll(".nav-link");

// SELECT ALL PAGE SECTIONS

const pages = document.querySelectorAll(".page");

// SELECT THE TOP HEADING

const pageHeading = document.getElementById("pageHeading");

// FUNCTION TO CHANGE PAGES

function showPage(pageID){

    // Find the page that should be displayed

    const selectedPage = document.getElementById(pageID);

    // Stop if the requested page does not exist

    if (!selectedPage || !selectedPage.classList.contains("page")){
        retuen;
    }

    // Hide all pages

    pages.forEach(function(page) {
        page.classList.remove("active");
    });

    // Remove active state from all buttons

    navLinks.forEach(function(link) {
        link.classList.remove("active");
    });

    // Display the selected page

    selectedPage.classList.add("active");

    // Highlight the corresponding navigation button

    navLinks.forEach(function(link) {

        if (link.dataset.page === pageId ) {

            link.classList.add("active");

            // Update the top heading
            pageHeading.textContent = link.textContent.trim();
        }
    });

}

// ADD CLICK EVENTS TO NAVIGATION BUTTONS

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        const pageName = link.dataset.page;

        showPage(pageName);
    });
});

// EXPLORE COURSES BUTTON

const exploreButton = document.getElementById("exploreButton");

exploreButton.addEventListener("click", function() {

    showPage("courses");
});


