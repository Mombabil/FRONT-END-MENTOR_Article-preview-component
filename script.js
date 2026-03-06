const dataUser = document.querySelector(".data-user");

document.querySelectorAll(".show-links, .show-user").forEach((btn) => {
  btn.addEventListener("click", () => {
    dataUser.classList.toggle("active");
  });
});
