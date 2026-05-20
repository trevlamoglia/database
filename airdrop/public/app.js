const loginPage = document.getElementById("loginPage");
const appPage = document.getElementById("appPage");

const loginForm = document.getElementById("loginForm");
const postForm = document.getElementById("postForm");

const usernameInput = document.getElementById("username");
const postText = document.getElementById("postText");

const postsDiv = document.getElementById("posts");
const summaryDiv = document.getElementById("summary");
const welcomeMessage = document.getElementById("welcomeMessage");
const logoutButton = document.getElementById("logoutButton");

let currentUser = localStorage.getItem("teamboardUser");

if (currentUser) {
    showApp();
}

loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const username = usernameInput.value.trim();

    const response = await fetch("/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ username })
    });

    const data = await response.json();

    if (data.status === "ok") {
        currentUser = data.username;
        localStorage.setItem("teamboardUser", currentUser);
        showApp();
    }
});

postForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const text = postText.value.trim();

    await fetch("/post", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username: currentUser,
            text
        })
    });

    postText.value = "";

    loadPosts();
    loadSummary();
});

logoutButton.addEventListener("click", () => {
    localStorage.removeItem("teamboardUser");
    currentUser = null;
    loginPage.classList.remove("hidden");
    appPage.classList.add("hidden");
});

function showApp() {
    loginPage.classList.add("hidden");
    appPage.classList.remove("hidden");
    welcomeMessage.textContent = `Logged in as ${currentUser}`;
    loadPosts();
    loadSummary();
}

async function loadPosts() {
    const response = await fetch("/posts");
    const posts = await response.json();

    postsDiv.innerHTML = "";

    posts.forEach(post => {
        const postElement = document.createElement("div");
        postElement.className = "post";

        postElement.innerHTML = `
            <h3>${post.username}</h3>
            <p>${post.text}</p>
            <small>Sentiment: ${post.sentiment}</small>
        `;

        postsDiv.appendChild(postElement);
    });
}

async function loadSummary() {
    const response = await fetch("/summary");
    const data = await response.json();

    summaryDiv.textContent = data.summary;
}