
/* CITI GYM - JAVASCRIPT
   Activity filters and form confirmation messages */

document.addEventListener("DOMContentLoaded", function () {

    /* ACTIVITY FILTERS */

    const categoryFilter = document.getElementById("categoryFilter");
    const durationFilter = document.getElementById("durationFilter");
    const difficultyFilter = document.getElementById("difficultyFilter");
    const resetFilters = document.getElementById("resetFilters");
    const noResults = document.getElementById("noResults");
    const activities = document.querySelectorAll(".activity");

    function filterActivities() {

        const category = categoryFilter ? categoryFilter.value : "all";
        const duration = durationFilter ? durationFilter.value : "all";
        const difficulty = difficultyFilter ? difficultyFilter.value : "all";

        let visibleCount = 0;

        activities.forEach(function (activity) {

            const categoryMatches =
                category === "all" || category === activity.dataset.category;

            const durationMatches =
                duration === "all" || duration === activity.dataset.duration;

            const difficultyMatches =
                difficulty === "all" || difficulty === activity.dataset.difficulty;

            if (categoryMatches && durationMatches && difficultyMatches) {

                activity.hidden = false;
                visibleCount++;

            } else {

                activity.hidden = true;

            }

        });

        if (noResults) {
            noResults.hidden = visibleCount > 0;
        }

    }

    if (categoryFilter) {
        categoryFilter.addEventListener("change", filterActivities);
    }

    if (durationFilter) {
        durationFilter.addEventListener("change", filterActivities);
    }

    if (difficultyFilter) {
        difficultyFilter.addEventListener("change", filterActivities);
    }

    if (resetFilters) {

        resetFilters.addEventListener("click", function () {

            if (categoryFilter) categoryFilter.value = "all";
            if (durationFilter) durationFilter.value = "all";
            if (difficultyFilter) difficultyFilter.value = "all";

            filterActivities();

        });

    }

    if (activities.length > 0) {
        filterActivities();
    }


    /* PERSONAL TRAINING BOOKING FORM */

    const bookingForm = document.getElementById("bookingForm");
    const bookingResult = document.getElementById("bookingResult");

    if (bookingForm) {

        bookingForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (!bookingForm.checkValidity()) {

                bookingForm.reportValidity();
                return;

            }

            const name =
                document.getElementById("bookingName").value.trim();

            const trainingType =
                document.getElementById("bookingType").value;

            if (name === "" || trainingType === "") {

                bookingResult.textContent =
                    "Please complete all the required fields.";

                bookingResult.style.backgroundColor = "#fff0f0";
                bookingResult.style.color = "#8a2525";

                return;

            }

            bookingResult.textContent =
                "Thank you, " + name +
                ". Your training session request has been recorded on this page. " +
                "Please contact Citi Gym to confirm your booking.";

            bookingResult.style.backgroundColor = "#e8f5e9";
            bookingResult.style.color = "#245b2a";

            bookingForm.reset();

        });

    }


    /* CONTACT ENQUIRY FORM */

    const contactForm = document.getElementById("contactForm");
    const contactResult = document.getElementById("contactResult");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (!contactForm.checkValidity()) {

                contactForm.reportValidity();
                return;

            }

            const name =
                document.getElementById("contactName").value.trim();

            if (name === "") {

                contactResult.textContent = "Please enter your name.";

                contactResult.style.backgroundColor = "#fff0f0";
                contactResult.style.color = "#8a2525";

                return;

            }

            contactResult.textContent =
                "Thank you, " + name +
                ". Your enquiry has been completed on this page. " +
                "A member of the Citi Gym team would be in touch.";

            contactResult.style.backgroundColor = "#e8f5e9";
            contactResult.style.color = "#245b2a";

            contactForm.reset();

        });

    }

});
