document.addEventListener('DOMContentLoaded', () => {
  const container = document.querySelector('main');
  const links = document.querySelectorAll('.navbar a');

  /**
   * Load the requested HTML partial and insert it into the container. On
   * successful load the active navigation link is updated.
   * @param {string} urlFeed Path to the HTML partial to fetch.
   */
  function loadContent(urlFeed) {
    fetch(urlFeed)
      .then((response) => response.text())
      .then((data) => {
        container.innerHTML = data;
        updateActiveLink(urlFeed);
      })
      .catch((err) => {
        console.error('Failed to load content:', err);
        container.innerHTML = '<p>Sorry, something went wrong loading the content.</p>';
      });
  }

  /**
   * Click handler for navigation links. Prevents default navigation and calls
   * loadContent() with the appropriate href value.
   * @param {Event} e The click event object.
   */
  function selectContent(e) {
    e.preventDefault();
    const href = this.getAttribute('href');
    if (href) {
      loadContent(href);
    }
  }

  /**
   * Update the navigation bar to reflect the currently active page. Applies
   * the 'active' class to the link whose href matches the loaded partial.
   * @param {string} currentHref The href of the loaded partial.
   */
  function updateActiveLink(currentHref) {
    links.forEach((link) => {
      if (link.getAttribute('href') === currentHref) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  // register click handlers on all navigation links
  links.forEach((link) => {
    link.addEventListener('click', selectContent);
  });

  // load the default page (home) when the site loads
  loadContent('partials/home.html');
});