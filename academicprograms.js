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
        url: "indy-acad-pro.html"
    },
    {
        id: 2,
        name: "Business Management",
        area: "Business",
        credentials: ["Degree", "Diploma", "Certificate"],
        tuitionFree: false,
        image: "Assets/images/atc-social-preview.png",
        keywords: ["leadership", "management", "entrepreneurship"],
        url: ""
    },
    {
        id: 3,
        name: "Cybersecurity",
        area: "Information Technology",
        credentials: ["Degree", "Certificate", "Diploma"],
        tuitionFree: false,
        image: "Assets/images/atc-social-preview.png",
        keywords: ["computers", "security", "networking", "technology"],
        url: ""
    },
    {
        id: 4,
        name: "Culinary Arts",
        area: "Personal & Public Services",
        credentials: ["Degree", "Diploma", "Certificate"],
        tuitionFree: false,
        image: "Assets/images/atc-social-preview.png",
        keywords: ["cooking", "chef", "food", "hospitality"],
        url: ""
    },
    {
        id: 5,
        name: "Nursing",
        area: "Health Sciences",
        credentials: ["Degree", "Certificate"],
        tuitionFree: false,
        image: "Assets/images/atc-social-preview.png",
        keywords: ["healthcare", "medical", "patient care"],
        url: ""
    },
    {
        id: 6,
        name: "Welding and Joining Technology",
        area: "Technical & Industrial",
        credentials: ["Diploma", "Certificate"],
        tuitionFree: true,
        image: "Assets/images/atc-social-preview.png",
        keywords: ["metal", "fabrication", "manufacturing"],
        url: ""
    },
    {
    id: 7,
    name: "Marketing Management",
    area: "Business",
    credentials: ["Degree", "Diploma", "Certificate"],
    tuitionFree: false,
    image: "Assets/images/atc-social-preview.png",
    keywords: ["advertising", "sales", "social media", "branding", "sports management"],
    url: ""
    },
    {
    id: 8,
    name: "Computer Programming",
    area: "Information Technology",
    credentials: ["Degree", "Diploma", "Certificate"],
    tuitionFree: false,
    image: "Assets/images/atc-social-preview.png",
    keywords: ["coding", "software", "development", "java", "computers"],
    url: ""
},
{
    id: 9,
    name: "Cosmetology",
    area: "Personal & Public Services",
    credentials: ["Certificate"],
    tuitionFree: false,
    image: "Assets/images/atc-social-preview.png",
    keywords: ["beauty", "hair", "salon", "nails", "skincare"],
    url: ""
},
{
    id: 10,
    name: "Dental Hygiene",
    area: "Health Sciences",
    credentials: ["Degree"],
    tuitionFree: false,
    image: "Assets/images/atc-social-preview.png",
    keywords: ["dentistry", "teeth", "oral health", "healthcare"],
    url: ""
},
{
    id: 11,
    name: "Design and Media Production Technology",
    area: "Media & Entertainment",
    credentials: ["Degree", "Diploma", "Certificate"],
    tuitionFree: false,
    image: "Assets/images/atc-social-preview.png",
    keywords: ["graphic design", "film", "video", "animation", "production"],
    url: ""
},
{
    id: 12,
    name: "Radiologic Technology",
    area: "Health Sciences",
    credentials: ["Degree", "Certificate"],
    tuitionFree: false,
    image: "Assets/images/atc-social-preview.png",
    keywords: ["x-ray", "medical imaging", "radiology", "healthcare"],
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
   DIRECTORY CONTROLS
======================================== */

const programSearch = document.getElementById("program-search");
const areaFilter = document.getElementById("area-filter");
const credentialFilter = document.getElementById("credential-filter");
const tuitionFilter = document.getElementById("tuition-filter");
const programSort = document.getElementById("program-sort");
const clearFilters = document.getElementById("clear-filters");


/* ========================================
   FILTER AND SORT PROGRAMS
======================================== */

function filterPrograms() {

    const searchTerm = programSearch.value.toLowerCase().trim();
    const selectedArea = areaFilter.value;
    const selectedCredential = credentialFilter.value;
    const tuitionOnly = tuitionFilter.checked;
    const sortOrder = programSort.value;


    const filteredPrograms = academicPrograms.filter(program => {

        // Search by name, area, credentials or keywords

        const searchableText = [
            program.name,
            program.area,
            ...program.credentials,
            ...program.keywords
        ].join(" ").toLowerCase();

        const matchesSearch =
            searchableText.includes(searchTerm);


        // Filter by area of study

        const matchesArea =
            selectedArea === "all" ||
            program.area === selectedArea;


        // Filter by credential type

        const matchesCredential =
            selectedCredential === "all" ||
            program.credentials.includes(selectedCredential);


        // Filter by tuition-free eligibility

        const matchesTuition =
            !tuitionOnly || program.tuitionFree;


        // Return programs that meet every condition

        return (
            matchesSearch &&
            matchesArea &&
            matchesCredential &&
            matchesTuition
        );

    });


    // Sort matching programs alphabetically

    filteredPrograms.sort((a, b) => {

        if (sortOrder === "za") {
            return b.name.localeCompare(a.name);
        }

        return a.name.localeCompare(b.name);

    });


    // Render the updated results

    renderPrograms(filteredPrograms);

}


/* ========================================
   EVENT LISTENERS
======================================== */

programSearch.addEventListener("input", filterPrograms);

areaFilter.addEventListener("change", filterPrograms);

credentialFilter.addEventListener("change", filterPrograms);

tuitionFilter.addEventListener("change", filterPrograms);

programSort.addEventListener("change", filterPrograms);


/* ========================================
   CLEAR ALL FILTERS
======================================== */

clearFilters.addEventListener("click", () => {

    programSearch.value = "";
    areaFilter.value = "all";
    credentialFilter.value = "all";
    tuitionFilter.checked = false;
    programSort.value = "az";

    filterPrograms();

});

/* ========================================
   GRID AND LIST VIEW CONTROLS
======================================== */

const gridView = document.getElementById("grid-view");
const listView = document.getElementById("list-view");


function setProgramView(view) {

    const isList = view === "list";

    // Change the directory layout

    programGrid.classList.toggle("is-list", isList);


    // Update the active buttons

    gridView.classList.toggle("is-active", !isList);
    listView.classList.toggle("is-active", isList);


    // Update accessibility attributes

    gridView.setAttribute("aria-pressed", String(!isList));
    listView.setAttribute("aria-pressed", String(isList));

}


/* VIEW EVENT LISTENERS */

gridView.addEventListener("click", () => {

    setProgramView("grid");

});

listView.addEventListener("click", () => {

    setProgramView("list");

});

/* ========================================
   INITIAL RENDER
======================================== */

filterPrograms();