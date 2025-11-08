document.getElementById("analyzeBtn").addEventListener("click", async () => {
  const repoName = document.getElementById("repoInput").value.trim();
  const resultBox = document.getElementById("result");

  if (!repoName) {
    resultBox.innerHTML = "<p style='color: red;'>⚠️ Please enter a repo name!</p>";
    return;
  }

  resultBox.innerHTML = "<p>⏳ Analyzing repository...</p>";

  try {
    // GitHub API call
    const repoRes = await fetch(`https://api.github.com/repos/${repoName}`);
    const repoData = await repoRes.json();

    if (repoData.message === "Not Found") {
      resultBox.innerHTML = "<p style='color:red;'>❌ Repository not found!</p>";
      return;
    }

    // Contributors data
    const contributorsRes = await fetch(`https://api.github.com/repos/${repoName}/contributors`);
    const contributorsData = await contributorsRes.json();

    // Display Results
    resultBox.innerHTML = `
      <h3>📊 Repository Details</h3>
      <p><b>Name:</b> ${repoData.full_name}</p>
      <p><b>Description:</b> ${repoData.description || "No description"}</p>
      <p><b>⭐ Stars:</b> ${repoData.stargazers_count}</p>
      <p><b>🍴 Forks:</b> ${repoData.forks_count}</p>
      <p><b>👀 Watchers:</b> ${repoData.watchers_count}</p>
      <p><b>🧑‍💻 Open Issues:</b> ${repoData.open_issues_count}</p>
      <p><b>📅 Last Updated:</b> ${new Date(repoData.updated_at).toDateString()}</p>

      <h3>👩‍💻 Top Contributors</h3>
      <ul>
        ${contributorsData.slice(0, 5).map(c => `
          <li>${c.login} — ${c.contributions} commits</li>
        `).join('')}
      </ul>
    `;
  } catch (error) {
    resultBox.innerHTML = `<p style='color:red;'>⚠️ Error: ${error.message}</p>`;
  }
});
