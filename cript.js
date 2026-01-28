const coffees = document.querySelectorAll(".coffee");

coffees.forEach(coffee => {
  coffee.addEventListener("click", () => {
    alert("☕ Thank you for choosing our coffee!");
  });
});
