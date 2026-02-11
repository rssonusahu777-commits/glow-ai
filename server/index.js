const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json({ limit: '50mb' }));

// --- In-Memory Storage ---
let users = []; // { id, name, email, password, history: [] }

// --- Auth Routes ---

app.post('/api/register', (req, res) => {
  const { name, email, password } = req.body;
  if (users.find(u => u.email === email)) {
    return res.status(400).json({ error: "User already exists" });
  }
  const newUser = {
    id: Date.now().toString(),
    name,
    email,
    password,
    history: []
  };
  users.push(newUser);
  res.status(201).json({ user: newUser, message: "Registration successful" });
});

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  
  if (!user) {
    return res.status(401).json({ error: "Invalid credentials" });
  }
  res.json({ user, message: "Login successful" });
});

// --- Skin Analysis Route ---

app.post('/api/analyze', (req, res) => {
  const { userId, image } = req.body; 
  // In a real app, we would process the 'image' here using a vision model.
  // For this mock, we generate consistent random data.
  
  // Random scores 0-100
  const acne = Math.floor(Math.random() * 90);
  const dryness = Math.floor(Math.random() * 90);
  const oil = Math.floor(Math.random() * 90);
  const pigmentation = Math.floor(Math.random() * 90);
  const darkCircles = Math.floor(Math.random() * 90);
  const wrinkles = Math.floor(Math.random() * 60);

  // Skin Type Logic
  let skinType = 'Combination';
  if (oil > 60) skinType = 'Oily';
  if (dryness > 60) skinType = 'Dry';
  if (oil < 30 && dryness < 30) skinType = 'Normal';

  const result = {
    date: new Date().toISOString(),
    skinType,
    concerns: { acne, dryness, oil, pigmentation, darkCircles, wrinkles },
    overallScore: Math.round(100 - ((acne + dryness + oil)/3)), 
    summary: `Based on our AI analysis, you have ${skinType} skin. We noticed slight ${acne > 40 ? 'blemishes' : 'texture'} and ${oil > 50 ? 'oil activity' : 'dryness'}.`
  };

  // Update user history if logged in
  if (userId) {
    const userIndex = users.findIndex(u => u.id === userId);
    if (userIndex > -1) {
      users[userIndex].history.push(result);
    }
  }

  // Simulate AI processing delay
  setTimeout(() => res.json(result), 1500);
});

// --- Recommendation Route ---

app.post('/api/recommend', (req, res) => {
  const { skinType, budget } = req.body; 
  
  const isPremium = budget >= 50; 
  
  const catalog = {
    Oily: [
      { name: "Sebum Control Cleanser", type: "Cleanser", brand: "PureFace" },
      { name: "Matte Finish Gel", type: "Moisturizer", brand: "HydraMatte" },
      { name: "Niacinamide Serum", type: "Serum", brand: "GlowLab" },
      { name: "Invisible Sunscreen", type: "Sunscreen", brand: "SunGuard" }
    ],
    Dry: [
      { name: "Gentle Cream Wash", type: "Cleanser", brand: "SoftTouch" },
      { name: "Deep Repair Cream", type: "Moisturizer", brand: "VelvetSkin" },
      { name: "Hyaluronic Boost", type: "Serum", brand: "AquaLife" },
      { name: "Dewy Sun Protection", type: "Sunscreen", brand: "SunGlow" }
    ],
    Combination: [
      { name: "Balancing Foam", type: "Cleanser", brand: "Equilibria" },
      { name: "Daily Lotion", type: "Moisturizer", brand: "Equilibria" },
      { name: "Vitamin C Serum", type: "Serum", brand: "BrightenUp" },
      { name: "Sheer Defense SPF", type: "Sunscreen", brand: "SunGuard" }
    ],
    Normal: [
      { name: "Daily Wash", type: "Cleanser", brand: "SimpleCare" },
      { name: "Light Moisturizer", type: "Moisturizer", brand: "SimpleCare" },
      { name: "Glow Serum", type: "Serum", brand: "Radiance" },
      { name: "Daily SPF 30", type: "Sunscreen", brand: "SunBasic" }
    ]
  };

  const selectedBase = catalog[skinType] || catalog['Combination'];

  const products = selectedBase.map((p, i) => ({
    id: `prod-${Math.random().toString(36).substr(2, 9)}`,
    name: isPremium ? `Ultra ${p.name}` : `Essential ${p.name}`,
    brand: isPremium ? `Luxe ${p.brand}` : p.brand,
    category: p.type,
    description: `A ${isPremium ? 'premium formula' : 'daily essential'} perfect for ${skinType} skin concerns.`,
    price: isPremium ? 45 + (i * 15) : 12 + (i * 8),
    matchScore: 85 + Math.floor(Math.random() * 15),
    imageUrl: `https://placehold.co/300x300?text=${p.type.replace(' ', '+')}`
  }));

  res.json(products);
});

// --- Chat Route ---

app.post('/api/chat', (req, res) => {
  const { message } = req.body;
  const lowerMsg = message.toLowerCase();
  
  let responseText = "I'd love to help you refine your routine! Tell me more about your skin concerns.";
  
  if (lowerMsg.includes('acne') || lowerMsg.includes('pimple') || lowerMsg.includes('breakout')) {
    responseText = "For acne, consistency is key! Try a Salicylic Acid cleanser and spot treat with Benzoyl Peroxide. Don't forget to moisturize!";
  } else if (lowerMsg.includes('dry') || lowerMsg.includes('flake') || lowerMsg.includes('tight')) {
    responseText = "Dry skin needs layers. Start with a hydrating toner, then a Hyaluronic Acid serum, and seal it all in with a thick cream.";
  } else if (lowerMsg.includes('oily') || lowerMsg.includes('shine') || lowerMsg.includes('grease')) {
    responseText = "If you're oily, don't skip moisturizer! Dehydrated skin produces more oil. Look for 'oil-free' or 'non-comedogenic' gels.";
  } else if (lowerMsg.includes('wrinkle') || lowerMsg.includes('aging') || lowerMsg.includes('line')) {
    responseText = "Retinol is your best friend for anti-aging. Start using it 2-3 times a week at night, and ALWAYS wear sunscreen during the day.";
  } else if (lowerMsg.includes('routine') || lowerMsg.includes('order')) {
    responseText = "Here's a solid order: Cleanser -> Toner -> Serum -> Eye Cream -> Moisturizer -> Sunscreen (AM) / Face Oil (PM).";
  } else if (lowerMsg.includes('hello') || lowerMsg.includes('hi') || lowerMsg.includes('hey')) {
    responseText = "Hello beautiful! ✨ Ready to achieve your skin goals today?";
  }

  setTimeout(() => res.json({ text: responseText }), 800);
});

app.listen(PORT, () => {
  console.log(`GlowAI Server running on port ${PORT}`);
});