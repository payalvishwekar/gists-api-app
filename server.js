const express = require('express');
const axios = require('axios');

const app = express();
const PORT = 8080;   // Docker expects 8080

// Root route - just to check server is running
app.get('/', (req, res) => {
  res.send('GitHub Gists API is running! Try /octocat');
});

// Main route: /<username>
app.get('/:username', async (req, res) => {
  const username = req.params.username;

  try {
    const response = await axios.get(
      `https://api.github.com/users/${username}/gists`
    );

    // Return only basic info for each gist (simple & clean)
    const gists = response.data.map(gist => ({
      id: gist.id,
      description: gist.description || "No description",
      url: gist.html_url,
      files: Object.keys(gist.files),
      created_at: gist.created_at
    }));

    res.json({
      username: username,
      total_gists: gists.length,
      gists: gists
    });

  } catch (error) {
    // Handle errors nicely
    if (error.response && error.response.status === 404) {
      return res.status(404).json({ error: `User ${username} not found` });
    }
    res.status(500).json({ error: 'Something went wrong' });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});