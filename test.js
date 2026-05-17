
const axios = require('axios');

async function testAPI() {
  try {
    const response = await axios.get('http://localhost:8080/octocat');
    console.log("✅ Test Passed!");
    console.log("Total Gists:", response.data.total_gists);
  } catch (err) {
    console.error("❌ Test Failed:", err.message);
  }
}

testAPI();