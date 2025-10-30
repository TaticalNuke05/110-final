  document.addEventListener("DOMContentLoaded", function () {
    const toggleButton = document.querySelector(".tab-toggle");
        const tabContent = document.querySelector(".tab-content");

        toggleButton.addEventListener("click", function () {
    tabContent.style.display =
  tabContent.style.display === "flex" ? "none" : "flex";
});
});