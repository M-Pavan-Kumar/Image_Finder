const form = document.getElementById("form");
const srchinp = document.getElementById("srch-inp");
const imgecontainer = document.getElementById("images-container");
const loadMoreBtn = document.getElementById("load-more-btn");
const errormessage = document.getElementById("message-area");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");

const access_key = "VvFC12MmY3vYaZH3s01h_2t2oiViBG_uCGRVkxvcKKE";
// const query = "flower";
let page = 1;
let query = "";
per_page = 20;

function showMessage(msg, color = "red") {
  imgecontainer.innerHTML = "";
  errormessage.textContent = msg;
  errormessage.style.color = color;
  errormessage.style.fontSize = "18px";
  errormessage.style.textAlign = "center";
  errormessage.style.marginTop = "20px";
  loadMoreBtn.style.display = "none";
}

// function showLoading() {
//   errormessage.textContent = " Fetching images... Please wait.";
//   errormessage.style.color = "blue";
//   errormessage.style.fontSize = "18px";
//   errormessage.style.textAlign = "center";
//   errormessage.style.marginTop = "20px";
// }

function showLoading() {
  // imgecontainer.innerHTML = "";
  const oldLoader = document.querySelector(".loader-container");
  if (oldLoader) oldLoader.remove();
  const loaderDiv = document.createElement("div");
  loaderDiv.classList.add("loader-container");
  loaderDiv.innerHTML = `
    <div class="loader"></div>
    <p style="color:red; font-size:16px; text-align:center; margin-top:10px;">Fetching images...</p>
  `;
  imgecontainer.insertAdjacentElement("afterend", loaderDiv);
}

function clearMessage() {
  errormessage.textContent = "";
  errormessage.removeAttribute("style");

  const loader = document.querySelector(".loader-container");
  if (loader) loader.remove();
}

async function fetchdata(query, page) {
  try {
    clearMessage();
    showLoading();
    const url = `https://api.unsplash.com/search/photos?client_id=${access_key}&query=${query}&page=${page}&per_page=${per_page}`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Error Status is : ${response.status}`);
    }
    const data = await response.json();
    console.log(data);
    // console.log(data.results[0]);
    if (page === 1) {
      imgecontainer.innerHTML = "";
    }
    if (data.results.length > 0) {
      clearMessage();
      fetchImages(data.results);
      loadMoreBtn.style.display = "block";
    } else {
      if (page === 1) {
        showMessage(
          `No results found for "${query}". Try another search.`,
          "orange"
        );
      }
      loadMoreBtn.style.display = "none";
    }
  } catch (err) {
    console.log(`Fetch error : ${err}`);
    showMessage(`Fetch error: ${err.message}`);
  }
}

function fetchImages(images) {
  // imgecontainer.innerHTML = "";
  images.forEach((item) => {
    // console.log(item);
    // console.log(item.alt_description)
    const gridItem = document.createElement("div");
    gridItem.classList.add("grid-item");
    const img = document.createElement("img");
    img.src = item.urls.small;
    img.alt = item.alt_description;
    gridItem.appendChild(img);
    imgecontainer.appendChild(gridItem);
  });
}

function validateInput(input) {
  const trimmed = input.trim();

  if (trimmed === "") {
    showMessage("Please enter a search term.");
    return false;
  }

  if (!isNaN(trimmed)) {
    showMessage("Search term cannot be only numbers.");
    return false;
  }

  if (trimmed.length < 3) {
    showMessage("Search term must be at least 3 characters long.");
    return false;
  }
  clearMessage();
  return true;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  query = srchinp.value;
  if (validateInput(query)) {
    page = 1;
    fetchdata(query, page);
  }
});

loadMoreBtn.addEventListener("click", () => {
  page++;
  fetchdata(query, page);
});


imgecontainer.addEventListener("click", (event) => {
  if (event.target.tagName === "IMG") {
    const clickedImage = event.target;
    lightboxImage.src = clickedImage.src;
    lightboxCaption.textContent = clickedImage.alt || "No description available.";
    lightbox.classList.remove("hidden");
  }
});

lightboxClose.addEventListener("click", () => {
  lightbox.classList.add("hidden");
});

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    lightbox.classList.add("hidden");
  }
});