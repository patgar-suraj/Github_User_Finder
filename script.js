let btn = document.querySelector("#btn");
let userInp = document.querySelector("#userInp");
let card = document.querySelector("#profile-card");

function userName(username) {
  return fetch(`https://api.github.com/users/${username}`).then((raw) => {
    if (!raw.ok) throw new Error("User Name Not Found!");
    return raw.json();
  });
}

function userRepo(username) {
  return fetch(`https://api.github.com/users/${username}/repos`).then((raw) => {
    if (!raw.ok) throw new Error("Repo Not Found!");
    return raw.json();
  });
}

function decoreCard(details) {
  console.log(details);
  let data = `<div class="w-24 h-24 rounded-full overflow-hidden bg-gray-200 dark:bg-gray-700">
                <!-- Avatar goes here -->
                <img src="${
                  details.avatar_url ? details.avatar_url : ""
                }" alt="Avatar"
                    class="w-full h-full object-cover" id="avatar" />
            </div>
            <div class="flex-1 space-y-2">
                <h2 class="text-xl font-semibold text-gray-900 dark:text-white" id="name">
                    ${details.name ? details.name : "--"}
                </h2>
                <h3 class="text-lg font-semibold text-gray-700 dark:text-gray-400" id="name">
                    ${details.login ? details.login : "--"}
                </h3>
                <h3 class="font-semibold text-gray-700 dark:text-gray-400" id="name">
                    ${details.email ? details.email : "--"}
                </h3>
                <p class="text-gray-600 dark:text-gray-400" id="bio">
                    ${details.bio ? details.bio : ""}
                </p>
                <div class="grid grid-cols-2 gap-4 mt-4 text-sm text-gray-700 dark:text-gray-300">
                    <div><strong>Followers:</strong> <span id="followers">${
                      details.followers ? details.followers : "--"
                    }</span></div>
                    <div><strong>Following:</strong> <span id="following">${
                      details.following ? details.following : "--"
                    }</span></div>
                    <div><strong>Repos:</strong> <a className="cursor-pointer" id="repos">${
                      details.public_repos ? details.public_repos : "--"
                    }</a></div>
                    <div><strong>Location:</strong> <span id="location">${
                      details.location ? details.location : "--"
                    }</span></div>
                    <div><strong>Repo URL:</strong> <span id="repoUrl">${
                      details.repos_url ? details.repos_url : "--"
                    }</span></div>
                </div>
            </div>`;

  card.innerHTML = data;
}

btn.addEventListener("click", function () {
  let userInpVal = userInp.value.trim();

  if (userInpVal.length > 0) {
    userName(userInpVal).then((data) => {
      decoreCard(data);
    });
  } else {
    alert("Invalid User Name!");
  }
});
