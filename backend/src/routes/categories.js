import express from 'express';

const router = express.Router();

const categories = {
  popular: [
    { id: "electronics", name: "Electronics", items: 2341, color: "blue", icon: "phone" },
    { id: "vehicles", name: "Vehicles", items: 892, color: "green", icon: "car" },
  ],
  all: [
    { id: "electronics", name: "Electronics", items: 2341, color: "blue", icon: "phone" },
    { id: "furniture", name: "Furniture", items: 1567, color: "purple", icon: "sofa" },
    { id: "vehicles", name: "Vehicles", items: 892, color: "green", icon: "car" },
    { id: "fashion", name: "Fashion", items: 3124, color: "pink", icon: "shirt" },
  ]
};

router.get('/', (req, res) => {
  res.json(categories);
});

export default router;