const liItems = document.querySelectorAll(".subitem");

liItems.forEach(li => {
      li.addEventListener("click", () => {
            liItems.forEach(el => el.classList.remove("active"));
            li.classList.add("active");
      });
});
