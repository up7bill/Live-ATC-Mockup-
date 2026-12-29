
// ========================================
// NEWS ARTICLE DATA
// ========================================

const newsArticles = [
    {
        id: 1,
        title: "Building Atlanta's Future Workforce",
        category: "Campus News",
        date: "2026-12-15",
        image: "Assets/images/atc-social-preview.png",
        alt: "Students participating in workforce training",
        url: "#"
    },
    {
        id: 2,
        title: "Recognizing Student Excellence",
        category: "Student Success",
        date: "2026-12-10",
        image: "Assets/images/atc-social-preview.png",
        alt: "Students receiving academic recognition",
        url: "#"
    },
    {
        id: 3,
        title: "Making an Impact Beyond Campus",
        category: "Community",
        date: "2026-12-08",
        image: "Assets/images/atc-social-preview.png",
        alt: "Students volunteering in the community",
        url: "#"
    },
    {
        id: 4,
        title: "Preparing for the Spring Semester",
        category: "Announcements",
        date: "2026-12-04",
        image: "Assets/images/atc-social-preview.png",
        alt: "Students on the Atlanta Technical College campus",
        url: "#"
    },
    {
        id: 5,
        title: "Learning Beyond the Classroom",
        category: "Campus News",
        date: "2026-12-02",
        image: "Assets/images/atc-social-preview.png",
        alt: "Students participating in hands-on instruction",
        url: "#"
    },
    {
        id: 6,
        title: "Celebrating Our All Stars",
        category: "Student Success",
        date: "2026-11-25",
        image: "Assets/images/atc-social-preview.png",
        alt: "Atlanta Technical College students celebrating their achievements",
        url: "#"
    }
];

// ========================================
// DOM ELEMENTS
// ========================================

const newsGrid = document.getElementById("news-grid");
const newsCount = document.getElementById("news-count");
const noNews = document.getElementById("no-news");
const newsFilters = document.querySelectorAll(".news-filter");

let activeNewsCategory = "all";

// ========================================
// FORMAT PUBLICATION DATE
// ========================================

function formatNewsDate(date) {

    return new Date(`${date}T00:00:00`).toLocaleDateString(
        "en-US",
        {
            month: "long",
            day: "numeric",
            year: "numeric"
        }
    );

}

// ========================================
// RENDER NEWS ARTICLES
// ========================================

function renderNews(articles) {

    newsGrid.innerHTML = articles.map(article => `

        <article class="news-card">

            <a href="${article.url}" class="news-card__link">

                <div class="news-card__image">

                    <img
                        src="${article.image}"
                        alt="${article.alt}"
                        loading="lazy">

                </div>

                <div class="news-card__content">

                    <span class="news-card__category">
                        ${article.category}
                    </span>

                    <time
                        class="news-card__date"
                        datetime="${article.date}">

                        ${formatNewsDate(article.date)}

                    </time>

                    <h3>${article.title}</h3>

                    <span class="news-card__cta">

                        Read Story

                        <i class="bi bi-arrow-right"
                           aria-hidden="true"></i>

                    </span>

                </div>

            </a>

        </article>

    `).join("");

    // Update results count

    newsCount.textContent =
        `${articles.length} ${articles.length === 1 ? "story" : "stories"} displayed`;

    // Toggle empty state

    noNews.hidden = articles.length !== 0;
    newsGrid.hidden = articles.length === 0;

}

// ========================================
// FILTER AND SORT NEWS
// ========================================

function filterNews() {

    const filteredArticles = newsArticles.filter(article => {

        return activeNewsCategory === "all" ||
               article.category === activeNewsCategory;

    });

    // Sort newest to oldest

    filteredArticles.sort((a, b) =>
        b.date.localeCompare(a.date)
    );

    renderNews(filteredArticles);

}

// ========================================
// CATEGORY FILTER EVENT LISTENERS
// ========================================

newsFilters.forEach(button => {

    button.addEventListener("click", () => {

        activeNewsCategory = button.dataset.category;

        newsFilters.forEach(filter => {

            const isActive = filter === button;

            filter.classList.toggle("is-active", isActive);

            filter.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });

        filterNews();

    });

});

// ========================================
// INITIAL RENDER
// ========================================

filterNews();
