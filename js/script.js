const ratingSection = document.querySelector(".rating-section");

let userRating = null;

ratingSection.addEventListener("click", (e) => {
  if (e.target.className === "rating-btn") {
    const clickedBtn = e.target;

    // clean btn styling
    const ratingBtns = document.querySelectorAll(".rating-section .rating-btn");
    ratingBtns.forEach((btn) => btn.removeAttribute("style"));

    clickedBtn.style["background-color"] = "#fc7614";
    clickedBtn.style.color = "#262e38";

    userRating = Number(clickedBtn.textContent);
  }
});

// || Submit Rating
const container = document.querySelector(".container");
const submitBtn = document.querySelector(".submit-btn");

submitBtn.addEventListener("click", function () {
  container.innerHTML = `
      <div class="thanks-state">
        <img
          src="./images/illustration-thank-you.svg"
          alt="a phone and a credit card denoting online payment"
          width="144"
          height="96"
        />
        <p class="text-preset-5-regular user-rating-text">
          You selected <span id="user-rating">${userRating}</span> out of 5
        </p>
        <!-- Add rating here -->
        <h2 class="text-preset-2">Thank you!</h2>
        <p class="text-preset-5-regular thanks-text">
          We appreciate you taking the time to give a rating. If you ever need
          more support, don’t hesitate to get in touch!
        </p>
      </div>
    </div>

  `;
});
