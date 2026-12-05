// single page application needs to route the right url to the right page, duh

const routes = {};

export function addRoute(path, handler) {
  routes[path] = handler;
}

export function navigate(path) {
  history.pushState({}, "", path);
  render();
}

async function render() {
  // look 4 the html file for this url, if it isn't found then return 404 page
  const handler = routes[location.pathname] || routes["/404"];
  const app = document.getElementById("main")

  // clear the old page
  app.replaceChildren();
  await handler(app);
}

export function startRouter() {
  // Intercept clicks on links marked data-link
  document.addEventListener("click", (e) => {
    const link = e.target.closest("[data-link]");
    if (link) {
      e.preventDefault();

      // get the href of the element and navigate 2 it
      navigate(link.getAttribute("href"));
    }
  });
  // backwards and forwards capabilities
  window.addEventListener("popstate", render);
  render();
}
