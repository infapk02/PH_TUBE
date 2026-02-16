// show loader
const showLoader = () => {
  const loader = document.getElementById("loader");
  loader.classList.remove("hidden");
  loader.classList.add("flex");
};

// hide loader
const hideLoader = () => {
  const loader = document.getElementById("loader");
  loader.classList.remove("flex");
  loader.classList.add("hidden");
};

// set active button
const setActiveButton = (id) => {
  const buttons = document.querySelectorAll(".category-btn");

  buttons.forEach((btn) => {
    btn.classList.remove("bg-red-500", "text-white");
    btn.classList.add("bg-gray-300", "text-gray-800");
  });

  const activeBtn = document.getElementById(id);

  activeBtn.classList.remove("bg-gray-300", "text-gray-800");
  activeBtn.classList.add("bg-red-500", "text-white");
};

// get category buttons
const loadCategoryButtons = () => {
  fetch(`https://openapi.programming-hero.com/api/phero-tube/categories`)
    .then((res) => res.json())
    .then((data) => displayCategoryButtons(data.categories));
};

// get video by title
const search = document.getElementById("search");
search.addEventListener("keyup", (e) => {
  const title = e.target.value;
  showLoader();
  fetch(
    `https://openapi.programming-hero.com/api/phero-tube/videos?title=${title}`,
  )
    .then((res) => res.json())
    .then((data) => {
      displayAllVideos(data.videos);
      hideLoader();
    });
});

const getVideoById = (id) => {
  showLoader();
  fetch(`https://openapi.programming-hero.com/api/phero-tube/video/${id}`)
    .then((res) => res.json())
    .then((data) => {
      displayModal(data);
      hideLoader();
    });
};

// get all videos
const getVideos = () => {
  showLoader();
  fetch("https://openapi.programming-hero.com/api/phero-tube/videos")
    .then((res) => res.json())
    .then((videos) => {
      displayAllVideos(videos.videos);
      hideLoader();
    });
};

// get videos by categories
const getVideosByCategories = (id) => {
  showLoader();
  fetch(`https://openapi.programming-hero.com/api/phero-tube/category/${id}`)
    .then((res) => res.json())
    .then((data) => {
      displayAllVideos(data.category);
      hideLoader();
    });
};

// displayModal
const displayModal = (videoDetails) => {
  console.log(videoDetails);
  const videoDetailsModal = document.getElementById("videoDetailsModal");
  const videoDetailsContainer = document.getElementById(
    "videoDetailsContainer",
  );

  const video = videoDetails.video;
  videoDetailsContainer.innerHTML = `
      <div class="w-full">
      <!-- image -->
      <div class="w-full">
        <img
          class="w-full h-56 rounded-lg object-cover"
          src="${video.thumbnail}"
          alt="thumbnail-image"
        />
      </div>

      <!-- title -->
      <h3 class="leading-tight text-base font-medium mt-2">
        ${video.title}
      </h3>

      <!-- profile & text -->
      <div class="mt-3 w-full">
        <div class="w-full flex gap-2">
          
          <!-- profile -->
          <div class="w-10 h-10 rounded-full shrink-0">
            <img
              class="w-full h-full object-cover rounded-full"
              src="${video.authors[0].profile_picture}"
              alt="profile-image"
            />
          </div>

          <div>
            <!-- author -->
            <div class="flex items-center gap-1">
              <p class="text-sm text-gray-400">
                ${video.authors[0].profile_name}
              </p>

              ${
                video.authors[0].verified
                  ? `<i class="fa-solid fa-certificate text-blue-400 text-xs"></i>`
                  : ""
              }
            </div>

            <!-- views -->
            <p class="text-gray-400 text-sm">
              ${video.others.views} views
            </p>
          </div>
        </div>

        <!-- description -->
        <div class="text-gray-500 mt-3">
          ${video.description || "No description available"}
        </div>
      </div>
    </div>
  `;

  videoDetailsModal.showModal();
};

// display all videos
const displayAllVideos = (videos) => {
  const videoCardContainer = document.getElementById("videoCardContainer");
  videoCardContainer.innerHTML = ``;
  if (videos.length !== 0) {
    videos.forEach((video) => {
      videoCardContainer.innerHTML += `
      <!-- video card -->
      <div class="w-full" id="${video.video_id}">
        <!-- image -->
        <div class="w-full">
          <img
            class="w-full h-64 sm:h-52 xl:h-56 rounded-lg object-cover"
            src="${video.thumbnail}"
            alt="thumbnail-image"
          />
        </div>
        <!-- text -->
        <div class="mt-3 w-full">
          <!-- profile & title -->
          <div class="w-full flex gap-2">
            <!-- profile -->
            <div class="w-10 h-10 rounded-full shrink-0">
              <img
                class="w-full h-full object-cover rounded-full"
                src="${video.authors[0].profile_picture}"
                alt="profile-image"
              />
            </div>
            <!-- title -->
            <div>
              <h3 class="leading-tight text-base font-medium">
                ${video.title}
              </h3>

              <!-- author & views -->
              <div class="mt-1">
                <!-- author  -->
                <div class="flex items-center gap-0.5">
                  <p class="text-sm text-gray-400">${video.authors[0].profile_name}</p>
                  <i
                    class="${video.authors[0].verified ? "fa-solid fa-certificate text-blue-400 text-xs mt-1" : ""}"
                  ></i>
                </div>
                <!-- views -->
                <div>
                  <p class="text-gray-400 text-sm">${video.others.views}</p>
                </div>
              </div>
            </div>
          </div>
          <button id="${video.video_id}" onclick="getVideoById(this.id)" class="w-full rounded-md font-medium bg-blue-500 text-white my-3 py-2 capitalize">see details</button>
        </div>
      </div>
    `;
    });
  } else {
    videoCardContainer.innerHTML = `
      <div class="col-span-10 py-16 flex flex-col justify-center items-center">
        <img src="./img/Icon.png" alt="no-video-icon">
        <h3 class="text-lg font-medium mt-3">Oops!! Sorry, There is no content here</h3>
      </div>
    `;
  }
};

// display category buttons
const displayCategoryButtons = (categories) => {
  const categoriesContainer = document.getElementById("categoriesContainer");
  categories.forEach((category) => {
    const div = document.createElement("div");
    div.innerHTML = `<button
        onclick="getVideosByCategories(${category.category_id}); setActiveButton(${category.category_id});"
        id="${category.category_id}"
        class="category-btn px-3 py-1.5 bg-gray-300 text-gray-800 capitalize rounded-md cursor-pointer"
      >
        ${category.category}
      </button>`;

    categoriesContainer.append(div);
  });
};

getVideos();
loadCategoryButtons();
