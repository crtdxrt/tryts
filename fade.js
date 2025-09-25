// Smooth fade between pages
document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll("a");
  for (let link of links) {
    if (link.hostname === window.location.hostname) {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        document.body.classList.add("fade-out");
        setTimeout(() => {
          window.location = this.href;
        }, 500);
      });
    }
  }
});
