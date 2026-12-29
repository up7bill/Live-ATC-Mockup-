
// ========================================
// FEATURED TRAINING SHOWCASE
// ========================================

const featuredTraining = [
    {
        id: "manufacturing",
        title: "Advanced Manufacturing",
        description: "Hands-on training for the industries shaping our future.",
        image: "Assets/images/atc 12.jpeg",
        alt: "Hands-on manufacturing training",
        url: "#"
    },
    {
        id: "technology",
        title: "Information Technology",
        description: "Develop in-demand digital and technical skills for today's workforce.",
        image: "Assets/images/atc 13.jpeg",
        alt: "Students participating in information technology training",
        url: "#"
    },
    {
        id: "healthcare",
        title: "Healthcare Training",
        description: "Expand your knowledge and build skills for a career in healthcare.",
        image: "Assets/images/atc 14.jpeg",
        alt: "Students participating in healthcare training",
        url: "#"
    }
];

// ========================================
// DOM ELEMENTS
// ========================================

const trainingPanel = document.getElementById("training-panel");
const trainingImage = document.getElementById("training-image");
const trainingTitle = document.getElementById("training-title");
const trainingDescription = document.getElementById("training-description");
const trainingLink = document.getElementById("training-link");
const trainingTabs = document.querySelectorAll(".training-tab");

let trainingAnimationTimer;

// ========================================
// UPDATE FEATURED TRAINING
// ========================================

function updateTraining(trainingId) {

    const selectedTraining = featuredTraining.find(
        training => training.id === trainingId
    );

    if (!selectedTraining) return;

    // Update featured content

    trainingImage.src = selectedTraining.image;
    trainingImage.alt = selectedTraining.alt;
    trainingTitle.textContent = selectedTraining.title;
    trainingDescription.textContent = selectedTraining.description;
    trainingLink.href = selectedTraining.url;

    // Update active tab

    trainingTabs.forEach(tab => {

        const isActive = tab.dataset.training === trainingId;

        tab.classList.toggle("is-active", isActive);

        tab.setAttribute("aria-selected", String(isActive));

        tab.tabIndex = isActive ? 0 : -1;

        if (isActive) {
            trainingPanel.setAttribute("aria-labelledby", tab.id);
        }

    });

    // Restart content transition

    clearTimeout(trainingAnimationTimer);

    trainingPanel.classList.remove("is-changing");

    void trainingPanel.offsetWidth;

    trainingPanel.classList.add("is-changing");

    trainingAnimationTimer = setTimeout(() => {
        trainingPanel.classList.remove("is-changing");
    }, 400);

}

// ========================================
// TAB EVENT LISTENERS
// ========================================

trainingTabs.forEach((tab, index) => {

    // Mouse and touch interaction

    tab.addEventListener("click", () => {
        updateTraining(tab.dataset.training);
    });

    // Keyboard navigation

    tab.addEventListener("keydown", event => {

        let nextIndex;

        switch (event.key) {

            case "ArrowRight":
                nextIndex = (index + 1) % trainingTabs.length;
                break;

            case "ArrowLeft":
                nextIndex =
                    (index - 1 + trainingTabs.length) %
                    trainingTabs.length;
                break;

            case "Home":
                nextIndex = 0;
                break;

            case "End":
                nextIndex = trainingTabs.length - 1;
                break;

            default:
                return;

        }

        event.preventDefault();

        const nextTab = trainingTabs[nextIndex];

        nextTab.focus();

        updateTraining(nextTab.dataset.training);

    });

});
