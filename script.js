async function loadStarredRepositories() {
  const list = document.querySelector("#starred");
  const status = document.querySelector("#status");

  try {
    const response = await fetch("events.json");
    if (!response.ok) {
      throw new Error(`Could not load repository data (${response.status}).`);
    }

    const repositories = await response.json();
    for (const repository of repositories) {
      const item = document.createElement("li");
      item.textContent = `${repository.name} — starred ${repository.starred}`;
      list.append(item);
    }
    status.textContent = repositories.length ? "" : "No starred repositories yet.";
  } catch (error) {
    status.textContent = "Starred repositories could not be loaded.";
    console.error(error);
  }
}

loadStarredRepositories();
