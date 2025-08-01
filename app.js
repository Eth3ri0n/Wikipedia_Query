queryForm.addEventListener("submit", _handleFormSubmit_);

loading.style.display = "none";

function _handleFormSubmit_(_event) {
  _event.preventDefault();
  if (queryInput.value.trim() === "") {
    errorMessage.classList.toggle("hidden", false);
    return;
  } else {
    errorMessage.classList.toggle("hidden", true);
    loading.style.display = "flex";
    resultsContainer.innerHTML = "";
    _wikiApiCall_(queryInput.value.trim());
  }
}

async function _wikiApiCall_(_queryInput_) {
  const url = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(_queryInput_)}&format=json&origin=*`;
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const data = await response.json();
    _displayResults_(data.query.search);
  } catch (_error) {
    errorMessage.textContent = `${_error.message}`;
    loading.style.display = "none";
    console.error("Fetch error:", error);
  }
}

function _displayResults_(results) {
  resultsContainer.innerHTML = "";
  if (results.length === 0) {
    resultsContainer.innerHTML = "<p>No results found.</p>";
    loading.style.display = "none";
    return;
  }
  
  results.forEach(result => {
    const resultItem = document.createElement("div");
    resultItem.classList.add("result-item");
    
    const title = document.createElement("h2");
    title.textContent = result.title;
    title.classList.add("result-title");
    
    const snippet = document.createElement("p");
    snippet.innerHTML = result.snippet + "...";
    snippet.classList.add("result-snippet");
    
    const link = document.createElement("a");
    link.href = `https://en.wikipedia.org/wiki/${encodeURIComponent(result.title)}`;
    link.target = "_blank";
    link.textContent = "Read more";
    link.classList.add("result-link");
    
    resultItem.appendChild(title);
    resultItem.appendChild(snippet);
    resultItem.appendChild(link);
    
    resultsContainer.appendChild(resultItem);
  });
  loading.style.display = "none";
}

