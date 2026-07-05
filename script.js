const deals = [
    {
        category: "Spotify",
        class: "spotify",
        plans: [
            { name: "Individual", price: "30 GHC" },
            { name: "Student", price: "15 GHC" },
            { name: "Duo", price: "40 GHC" },
            { name: "Family", price: "52 GHC" }
        ]
    },
    {
        category: "Netflix",
        class: "netflix",
        plans: [
            { name: "Mobile", price: "45 GHC" },
            { name: "Basic", price: "55 GHC" },
            { name: "Standard", price: "100 GHC" },
            { name: "Premium", price: "125 GHC" }
        ]
    },
    {
        category: "YouTube Premium",
        class: "youtube",
        plans: [
            { name: "Individual", price: "35 GHC" },
            { name: "Family", price: "52 GHC" }
        ]
    },
    {
        category: "Snapchat Plus",
        class: "snapchat",
        plans: [
            { name: "Monthly", price: "25 GHC" },
            { name: "Yearly", price: "75 GHC" }
        ]
    }
];

const container = document.getElementById("deals-container");

deals.forEach(section => {
    section.plans.forEach(plan => {
        const card = document.createElement("div");
        card.className = `card ${section.class}`;

        card.innerHTML = `
            <h3>${section.category}</h3>
            <h4>${plan.name}</h4>
            <p class="price">${plan.price}</p>
        `;

        container.appendChild(card);
    });
});