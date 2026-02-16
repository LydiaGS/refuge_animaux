// ===========================
// MENU BURGER ET DROPDOWN
// ===========================
const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");
const dropdowns = document.querySelectorAll(".dropdown");

// Menu burger
burger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Dropdown
dropdowns.forEach(dropdown => {
    dropdown.addEventListener("click", (e) => {
        e.stopPropagation(); // Empêche la propagation pour ne pas fermer immédiatement
        const menu = dropdown.querySelector(".dropdown-menu");
        menu.style.display = menu.style.display === "block" ? "none" : "block";
    });
});

// Fermer dropdown si on clique ailleurs
window.addEventListener("click", (e) => {
    dropdowns.forEach(dropdown => {
        const menu = dropdown.querySelector(".dropdown-menu");
        if (!dropdown.contains(e.target)) {
            menu.style.display = "none";
        }
    });
});

// ===========================
// MODAL ANIMAUX
// ===========================
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");

// Données de tous les animaux
const animalsData = {
    // CHIENS
    "Chien 1": { title: "Chien - Max", description: "Âge : 3 ans\nSexe : Mâle\nUn chien affectueux et joueur, aime les promenades et les câlins." },
    "Chien 2": { title: "Chien - Bella", description: "Âge : 2 ans\nSexe : Femelle\nUne chienne douce, sociable et intelligente, adore jouer et découvrir son environnement." },
    "Chien 3": { title: "Chien - Rocky", description: "Âge : 4 ans\nSexe : Mâle\nUn chien loyal et protecteur, aime les activités en extérieur et les longues promenades." },
    "Chien 4": { title: "Chien - Daisy", description: "Âge : 2 ans\nSexe : Femelle\nUne chienne vive et joyeuse, aime jouer et se socialiser." },

    // CHATS
    "Chat 1": { title: "Chat - Misty", description: "Âge : 3 ans\nSexe : Mâle\nUn chat curieux et affectueux, aime se reposer et recevoir des câlins." },
    "Chat 2": { title: "Chat - Luna", description: "Âge : 1 an\nSexe : Femelle\nUne chatte joueuse et indépendante, adore grimper et explorer." },
    "Chat 3": { title: "Chat - Simba", description: "Âge : 1 an\nSexe : Femelle\nUne chatte douce et câline, aime la tranquillité et les cachettes." },
    "Chat 4": { title: "Chat - Nala", description: "Âge : 1 an\nSexe : Femelle\nUne chatte sociable et curieuse, aime jouer et explorer." },

    // HAMSTERS
    "Hamster 1": { title: "Hamster - Pompom", description: "Âge : 6 mois\nSexe : Mâle\nUn hamster solitaire et nocturne, aime creuser et explorer sa cage." },
    "Hamster 2": { title: "Hamster - Daisy", description: "Âge : 1 an\nSexe : Femelle\nUne hamster calme et tranquille, nécessite un habitat spacieux et sécurisé." },
    "Hamster 3": { title: "Hamster - Coco", description: "Âge : 6 mois\nSexe : Mâle\nUn hamster actif et curieux, adore sa roue et les tunnels." },
    "Hamster 4": { title: "Hamster - Lili", description: "Âge : 1 an\nSexe : Femelle\nUne hamster douce et indépendante, nécessite patience et calme." }
};

// Ouvrir le modal
function openModal(animalKey) {
    const animal = animalsData[animalKey];
    if (animal) {
        modalTitle.textContent = animal.title;
        modalDesc.textContent = animal.description;
    } else {
        modalTitle.textContent = "Animal inconnu";
        modalDesc.textContent = "Aucune description disponible.";
    }
    modal.style.display = "block";
}

// Fermer le modal
function closeModal() {
    modal.style.display = "none";
}

// Fermer le modal si on clique en dehors du contenu
window.addEventListener("click", (event) => {
    if (event.target === modal) {
        closeModal();
    }
});

