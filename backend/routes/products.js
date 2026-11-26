
const express = require("express");
const router = express.Router();

const photos = {
    grey: "https://images.unsplash.com/photo-1590099033615-be195f8d575c?auto=format&fit=crop&w=1000&q=85",
    brown: "https://images.unsplash.com/photo-1591884807537-0bce39888fe0?auto=format&fit=crop&w=1000&q=85",
    white: "https://images.unsplash.com/photo-1522056683100-34f2f60f0094?auto=format&fit=crop&w=1000&q=85",
    editorial: "https://images.unsplash.com/photo-1618919308039-bd644f0eea12?auto=format&fit=crop&w=1000&q=85",
    black: "https://images.unsplash.com/photo-1630170579389-59921ae88d29?auto=format&fit=crop&w=1000&q=85",
    pumps: "https://images.unsplash.com/photo-1539180477815-f0d1ba512c5b?auto=format&fit=crop&w=1000&q=85",
    hats: "https://images.unsplash.com/photo-1693313707162-9f3791a0baf6?auto=format&fit=crop&w=1000&q=85",
    silver: "https://images.unsplash.com/photo-1630170579448-5088e866f0b3?auto=format&fit=crop&w=1000&q=85",
    ivory: "https://images.unsplash.com/photo-1656105278871-eb7610066b60?auto=format&fit=crop&w=1000&q=85",
    promo: "https://images.unsplash.com/photo-1651126581286-a6ae76cb5c78?auto=format&fit=crop&w=1800&q=90"
};

const products = [
    {
        id: 1,
        name: "The AmÃ©lie Stiletto",
        category: "Stilettos",
        price: 3499,
        original: 4299,
        rating: 4.9,
        image: photos.grey,
        color: "Pearl Grey"
    },
    {
        id: 2,
        name: "Celeste Slingback",
        category: "Kitten Heels",
        price: 2999,
        rating: 4.8,
        image: photos.brown,
        color: "Caramel"
    },
    {
        id: 3,
        name: "Ã‰lan Satin Pump",
        category: "Wedding Heels",
        price: 3999,
        original: 4699,
        rating: 4.9,
        image: photos.white,
        color: "Ivory"
    },
    {
        id: 4,
        name: "Noir Crystal Heel",
        category: "Party Wear",
        price: 4499,
        rating: 4.7,
        image: photos.black,
        color: "Midnight"
    },
    {
        id: 5,
        name: "Margot Classic Pump",
        category: "Classic Pumps",
        price: 3299,
        original: 3899,
        rating: 4.8,
        image: photos.pumps,
        color: "Champagne"
    },
    {
        id: 6,
        name: "Aurelia Block Heel",
        category: "Block Heels",
        price: 2799,
        rating: 4.6,
        image: photos.hats,
        color: "Sand"
    },
    {
        id: 7,
        name: "LumiÃ¨re Evening Heel",
        category: "Party Wear",
        price: 4299,
        original: 4999,
        rating: 4.9,
        image: photos.silver,
        color: "Silver Mist"
    },
    {
        id: 8,
        name: "Fleur Bridal Pump",
        category: "Wedding Heels",
        price: 3799,
        rating: 4.8,
        image: photos.ivory,
        color: "Soft Ivory"
    },
    {
        id: 9,
        name: "Belle Bow Stiletto",
        category: "Stilettos",
        price: 3899,
        rating: 4.9,
        image: photos.editorial,
        isNew: true,
        color: "Rose Nude"
    },
    {
        id: 10,
        name: "Vienne Sculpted Heel",
        category: "Block Heels",
        price: 3599,
        rating: 4.7,
        image: photos.promo,
        isNew: true,
        color: "Espresso"
    },
    {
        id: 11,
        name: "Colette Pearl Slingback",
        category: "Kitten Heels",
        price: 3399,
        rating: 4.8,
        image: photos.grey,
        isNew: true,
        color: "Stone"
    },
    {
        id: 12,
        name: "Odette Satin Mule",
        category: "Party Wear",
        price: 4199,
        rating: 4.9,
        image: photos.brown,
        isNew: true,
        color: "Bronze"
    }
];

// Get all products
router.get("/", (req, res) => {
    res.json({
        success: true,
        count: products.length,
        products
    });
});

// Get a single product by ID
router.get("/:id", (req, res) => {
    const product = products.find(
        (item) => item.id === Number(req.params.id)
    );

    if (!product) {
        return res.status(404).json({
            success: false,
            message: "Product not found"
        });
    }

    res.json({
        success: true,
        product
    });
});

module.exports = router;
