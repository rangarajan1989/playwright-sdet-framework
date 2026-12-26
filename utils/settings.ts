import "dotenv/config";
const DEFAULT_URL = "https://api.practicesoftwaretesting.com/";

let API_URL = process.env.API_URL;

if (!API_URL) {
  API_URL = DEFAULT_URL;
}
const username = process.env.TEST_USERNAME;
const password = process.env.TEST_PASSWORD;
if (!username) {
  throw new Error("USERNAME missing");
}

if (!password) {
  throw new Error("PASSWORD missing");
}
export { username };
export { password };
export { API_URL };
