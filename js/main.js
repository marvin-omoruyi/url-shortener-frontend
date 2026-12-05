// main.js
import { addRoute, startRouter } from "./router.js";
import { homePage } from "./pages/home.js";
import { loginPage } from "./pages/login.js";

addRoute("/", homePage);
addRoute("/login", loginPage);
addRoute("/404", (el) => (el.textContent = "Page not found"));

startRouter();
