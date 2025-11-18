const navbarToggler = document.querySelector('.navbar-toggler');
        const closeIcon = document.getElementById('close-icon');
        const togglerIcon = document.querySelector('.navbar-toggler-icon');
        const navbarCollapse = document.getElementById('navbarSupportedContent');
        navbarCollapse.addEventListener('show.bs.collapse', () => {
            togglerIcon.classList.add('d-none');
            closeIcon.classList.remove('d-none');
        });
        navbarCollapse.addEventListener('hide.bs.collapse', () => {
            togglerIcon.classList.remove('d-none');
            closeIcon.classList.add('d-none');
        });

/*----------filter-----------------*/
const filterLinks = document.querySelectorAll(".filter a");
const products = document.querySelectorAll(".product-item");
filterLinks.forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();

        const filter = link.getAttribute("data-filter");
        products.forEach(product => {
            const category = product.getAttribute("data-category").trim();
            if (category === filter) {
                product.style.display = "block";
            } else {
                product.style.display = "none";
            }
        });

        filterLinks.forEach(l => l.classList.remove("active"));
        link.classList.add("active");
    });
});
/*----------end filter-----------------*/
/*-----------------start pagination--------------------*/
  const pages = document.querySelectorAll('.page-item');
  pages.forEach(page => {
    page.addEventListener('click', function (e) {
      e.preventDefault();
      pages.forEach(p => p.classList.remove('active'));
      this.classList.add('active');
    });
  });
/*-----------------end pagination--------------------*/

/*-----------------start navscroll--------------------*/
const mainNavbar = document.getElementById("navgate");
window.addEventListener("scroll", () => {
  if (window.scrollY > 100 ) {
    
    mainNavbar.classList.add("mainNavbar");
  } else {
   
    mainNavbar.classList.remove("mainNavbar");
  }
});
/*-----------------end navscroll--------------------*/