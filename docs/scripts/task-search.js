document.addEventListener("submit", (event) => {
  const form = event.target.closest(".nl-task-search");
  if (!form) return;

  const query = form.querySelector('input[name="q"]')?.value.trim();
  const searchInput = document.querySelector(".md-search__input");
  const searchToggle = document.getElementById("__search");
  const searchButton = document.querySelector('label[for="__search"]');
  if (!query || !searchInput || !searchToggle || !searchButton) return;

  event.preventDefault();
  if (!searchToggle.checked) searchButton.click();
  searchInput.value = query;
  searchInput.dispatchEvent(new Event("input", { bubbles: true }));
  searchInput.focus({ preventScroll: true });
});
