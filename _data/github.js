const axios = require("axios");
require('dotenv').config();

module.exports = function() {
    // Get latest repo committed to from GitHub
    return axios.get("https://api.github.com/users/meowsome/repos?sort=pushed&per_page=1").then(function(response) {
        var repo = response.data[0];
        // Return repo name and url to repo
        return {
            repo: repo.name,
            url: repo.html_url
        };
    }).catch(function(err) {
        console.log(err);
        return console.log("GitHub error");
    });
}