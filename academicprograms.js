/* ========================================
   ACADEMIC PROGRAM DATA
======================================== */

const academicPrograms = [
    {
        id: 1,
        name: "Automotive Technology",
        area: "Technical & Industrial",
        credentials: ["Diploma", "Certificate"],
        tuitionFree: true,
        image: "Assets/images/atc-social-preview.png",
        keywords: ["cars", "mechanic", "repair", "vehicles"],
        url: "programdetail.html"
    },
    {
        id: 2,
        name: "Business Management",
        area: "Business",
        credentials: ["Degree", "Diploma"],
        tuitionFree: false,
        image: "Assets/images/atc-social-preview.png",
        keywords: ["leadership", "management", "entrepreneurship"],
        url: ""
    },
    {
        id: 3,
        name: "Cybersecurity",
        area: "Information Technology",
        credentials: ["Degree", "Certificate"],
        tuitionFree: false,
        image: "Assets/images/atc-social-preview.png",
        keywords: ["computers", "security", "networking", "technology"],
        url: ""
    },
    {
        id: 4,
        name: "Culinary Arts",
        area: "Technical & Industrial",
        credentials: ["Degree", "Diploma"],
        tuitionFree: false,
        image: "Assets/images/atc-social-preview.png",
        keywords: ["cooking", "chef", "food", "hospitality"],
        url: ""
    },
    {
        id: 5,
        name: "Nursing",
        area: "Health Sciences",
        credentials: ["Degree"],
        tuitionFree: false,
        image: "Assets/images/atc-social-preview.png",
        keywords: ["healthcare", "medical", "patient care"],
        url: ""
    },
    {
        id: 6,
        name: "Welding Technology",
        area: "Technical & Industrial",
        credentials: ["Diploma", "Certificate"],
        tuitionFree: true,
        image: "Assets/images/atc-social-preview.png",
        keywords: ["metal", "fabrication", "manufacturing"],
        url: ""
    }
];


/* ========================================
   DOM ELEMENTS
======================================== */

const programGrid = document.getElementById("program-grid");
const programCount = document.getElementById("program-count");
const noPrograms = document.getElementById("no-programs");


/* ========================================
   RENDER PROGRAM CARDS
======================================== */

function renderPrograms(programs) {

    programGrid.innerHTML = programs.map(program => `

        <article class="academic-card">

            <div class="academic-card__image">

                <img
                    src="${program.image}"
                    alt=""
                    loading="lazy"
                >

            </div>

            <div class="academic-card__content">

                <span class="academic-card__category">
                    ${program.area}
                </span>

                <h3>${program.name}</h3>

                <p class="academic-card__credentials">
                    ${program.credentials.join(" • ")}
                </p>

                ${program.tuitionFree ? `
                    <span class="academic-card__tuition">
                        Tuition-Free Eligible
                    </span>
                ` : ""}

                ${program.url ? `
                    <a href="${program.url}"
                       class="academic-card__link"
                       aria-label="Explore ${program.name}">

                        Explore Program

                        <i class="bi bi-arrow-right"
                           aria-hidden="true"></i>

                    </a>
                ` : `
                    <span class="academic-card__link">
                        Explore Program
                        <i class="bi bi-arrow-right"
                           aria-hidden="true"></i>
                    </span>
                `}

            </div>

        </article>

    `).join("");

    programCount.textContent =
        `${programs.length} ${programs.length === 1 ? "program" : "programs"} found`;

    noPrograms.hidden = programs.length !== 0;

}


/* ========================================
   INITIAL RENDER
======================================== */

renderPrograms(academicPrograms);