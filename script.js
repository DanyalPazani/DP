// CONTACT FORM ALERT (optional)
const form = document.getElementById("contactForm");

if(form){
  form.addEventListener("submit", (e) => {
    // Comment out the preventDefault when Formspree is active
    // e.preventDefault();
    alert("Thank you! Your message has been sent.");
    form.reset();
  });
}

const hamburger = document.querySelector('.hamburger');
const sidebar = document.querySelector('.sidebar');

hamburger.addEventListener('click', () => {
  if (sidebar.style.left === '0px') {
    sidebar.style.left = '-250px'; // hide
  } else {
    sidebar.style.left = '0px'; // show
  }
});

