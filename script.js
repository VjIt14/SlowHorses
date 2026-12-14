const menuData = [
    // Starters
    { name: "French Onion Soup", desc: "Caramelized onions, rich beef broth, Gruyère crouton", price: "$14", category: "starters", tag: "popular" },
    { name: "Escargots de Bourgogne", desc: "Garlic-parsley butter, snails baked in shells", price: "$18", category: "starters", tag: "popular" },
    { name: "Beetroot & Goat Cheese Salad", desc: "Vanilla bean dressing, candied walnuts, microgreens", price: "$13", category: "starters", tag: "vegan" },
    { name: "Spicy Tuna Tartare", desc: "Avocado mousse, sesame, chili oil, wonton crisps", price: "$16", category: "starters", tag: "spicy" },
    { name: "Roasted Mushroom Bruschetta", desc: "Wild mushrooms, truffle oil, thyme, sourdough", price: "$12", category: "starters", tag: "vegan" },
    { name: "Lobster Bisque", desc: "Creamy, brandy-infused, chive crème fraîche", price: "$17", category: "starters", tag: "popular" },

    // Mains
    { name: "Coq au Vin", desc: "Braised chicken, red wine, lardons, pearl onions", price: "$32", category: "mains", tag: "popular" },
    { name: "Pan-Seared Sea Bass", desc: "Chateau sauce, sautéed potatoes, seasonal greens", price: "$36", category: "mains", tag: null },
    { name: "Spicy Lamb Tagine", desc: "Chickpeas, apricots, harissa, couscous", price: "$29", category: "mains", tag: "spicy" },
    { name: "Wild Mushroom Risotto", desc: "Arborio rice, parmesan, truffle shavings, herbs", price: "$26", category: "mains", tag: "vegan" },
    { name: "Filet Mignon", desc: "Red wine reduction, fondant potato, asparagus", price: "$42", category: "mains", tag: "popular" },
    { name: "Thai Green Curry", desc: "Coconut milk, bamboo shoots, basil, jasmine rice", price: "$24", category: "mains", tag: "spicy" },

    // Desserts
    { name: "Crème Brûlée", desc: "Madagascar vanilla bean, caramelized sugar", price: "$12", category: "desserts", tag: "popular" },
    { name: "Dark Chocolate Fondant", desc: "Molten center, salted caramel, vanilla ice cream", price: "$14", category: "desserts", tag: "popular" },
    { name: "Tarte Tatin", desc: "Caramelized apple, puff pastry, crème fraîche", price: "$13", category: "desserts", tag: null },
    { name: "Mango Passion Sorbet", desc: "Coconut tuile, fresh mint, tropical coulis", price: "$11", category: "desserts", tag: "vegan" },
    { name: "Spiced Churros", desc: "Cinnamon sugar, chocolate-hazelnut dip, mango", price: "$10", category: "desserts", tag: "spicy" },

    // Drinks
    { name: "Espresso Martini", desc: "Vodka, Kahlúa, fresh espresso, vanilla", price: "$15", category: "drinks", tag: "popular" },
    { name: "French 75", desc: "Gin, champagne, lemon, simple syrup", price: "$16", category: "drinks", tag: null },
    { name: "Lavender Lemonade", desc: "Fresh lavender, lemon, honey, sparkling water", price: "$7", category: "drinks", tag: "vegan" },
    { name: "Spiced Mango Lassi", desc: "Yogurt, mango, cardamom, saffron", price: "$8", category: "drinks", tag: "spicy" },
    { name: "Chai Spice Latte", desc: "Assam tea, cinnamon, ginger, steamed milk", price: "$6", category: "drinks", tag: "vegan" },
    { name: "Non-Alcoholic Spritz", desc: "Grapefruit, rosemary, soda, agave", price: "$7", category: "drinks", tag: "vegan" },
];

// Build menu items
const grid = document.getElementById('menuGrid');

function renderMenu(filter = 'all') {
    const items = filter === 'all' ? menuData : menuData.filter(i => i.category === filter);
    grid.innerHTML = '';

    items.forEach((item, i) => {
        const div = document.createElement('div');
        div.className = 'menu-item';
        div.dataset.category = item.category;

        let tagHTML = '';
        if (item.tag) {
            const tagLabels = { popular: "Chef's Choice", vegan: "Plant-Based", spicy: "Spicy" };
            tagHTML = `<span class="item-tag tag-${item.tag}">${tagLabels[item.tag]}</span>`;
        }

        div.innerHTML = `
            <div class="item-header">
                <span class="item-name">${item.name}</span>
                <span class="item-price">${item.price}</span>
            </div>
            <p class="item-desc">${item.desc}</p>
            ${tagHTML ? `<div>${tagHTML}</div>` : ''}
        `;

        grid.appendChild(div);

        // Staggered animation
        setTimeout(() => div.classList.add('visible'), 60 * i);
    });
}

function filterMenu(category, btn) {
    document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderMenu(category);
}

// Page navigation
function showMenu() {
    document.getElementById('landing').style.display = 'none';
    const menu = document.getElementById('menu');
    menu.style.display = 'block';
    renderMenu('all');
    window.scrollTo(0, 0);
}

function showLanding() {
    document.getElementById('menu').style.display = 'none';
    document.getElementById('landing').style.display = 'flex';
    window.scrollTo(0, 0);
}