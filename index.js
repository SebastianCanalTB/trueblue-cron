const cron = require("node-cron");
const express = require("express");
const axios = require("axios");
const http = require("http");
const https = require("https");
const fs = require("fs");

app = express(); // Initializing app
axios.defaults.baseURL = process.env.API_ADMIN;
console.log(axios.defaults.baseURL);
console.log(process.env.HTTPS);

// HTTPS config
let server = null;

if (process.env.HTTPS === "true") {
  const certName = process.env.PROJECT_NAME.toLowerCase().replace(/\s/g, "-");
  console.log(`${process.env.PROJECT_NAME} working over HTTPS`);
  const key = fs.readFileSync(`${HTTPS_KEY}`);

  const cert = fs.readFileSync(`${HTTPS_CRT}`);
  server = https.createServer(
    {
      key,
      cert,
    },
    app
  );
} else {
  server = http.createServer(app);
}

class Main {
  static async planStatusVerification() {
    try {
      const response = await axios.get("/cron/order-status-validation");
      const res = response.data;
      console.log("planStatusVerification", res.data);
    } catch (err) {
      console.log("Error de comunicación" + err);
    }
  }
}

server.listen(parseInt(process.env.PORT || 3000), () => {
  console.log(
    `Server started on port ${process.env.PORT}.\nEnvironment = ${process.env.NODE_ENV}`
  );

  cron.schedule("59 11 * * *", function () {
    Main.planStatusVerification();
  });
});
