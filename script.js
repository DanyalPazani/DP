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
