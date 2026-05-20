async function loadPosts() {
  const res = await fetch("/posts");
  const posts = await res.json();

  const postsDiv = document.getElementById("posts");
  postsDiv.innerHTML = "";

  posts.forEach(p => {
    const div = document.createElement("div");
    div.className = "post";
    div.innerHTML = `
      <p>${p.text}</p>
      <span class="sentiment">Sentiment: ${p.sentiment}</span>
    `;
    postsDiv.appendChild(div);
  });
}

async function loadSummary() {
  const res = await fetch("/summary");
  const data = await res.json();
  document.getElementById("summary").innerText = data.summary;
}

document.getElementById("postForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const text = document.getElementById("postText").value;

  await fetch("/post", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text })
  });

  document.getElementById("postText").value = "";

  loadPosts();
  loadSummary();
});

loadPosts();
loadSummary();
