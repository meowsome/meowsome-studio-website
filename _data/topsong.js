const axios = require("axios");
const Discogs = require("disconnect").Client;
require('dotenv').config();

var discogs = new Discogs({
    userToken: process.env.DISCOGS_TOKEN
}).database();

module.exports = function() {
    // Get song from Last FM first
    return axios.get("https://maloja.meowso.me/apis/mlj_1/top/tracks", {
        auth: {
            username: process.env.MALOJA_USERNAME,
            password: process.env.MALOJA_PASSWORD
        },
        params: {
            in: "thisweek",
            step: "day",
            trail: "1"
        }
    }).then(function(response) {
        var song = response.data.list[0].top[0].track;

        var responseData = {
            artist: song.artists[0]
        }

        // Attempt to find album art from Discogs
        return discogs.search({
            query: song.title.replace(/["'()]/g,"") + " " + song.artists[0] // Search with song name
        }).then(function(response) {
            if (response.results.length > 0) {
                responseData['url'] = `https://discogs.com${response.results[0].uri}`;
                responseData['artwork'] = response.results[0].cover_image;
                return responseData;
            } else {
                console.log("No artwork found from Discogs");
                return null;
            }

        }).catch(function(err) {
            console.log(err);
            console.log("Discogs error");
        });
    }).catch(function(err) {
        console.log("Maloja API error:");
        console.log(err);
        return;
    });
}