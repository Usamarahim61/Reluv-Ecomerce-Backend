const User = require("../models/User.model");
const Item = require("../models/Item.model");
const Brand = require("../models/Brand.model");
const Size = require("../models/Size.model");
const Category = require("../models/Category.model");
const { hashPassword } = require("./hash");

const items = [
  { id: '1', brand: 'H&M', size: 'S / 36 / 8', condition: 'Very good', price: '€10.00', totalPrice: '€11.20', imageUrl: '/product1.webp', images: ['/product1.webp','/product2.webp','/product3.webp','/product4.webp','/product1.webp'], likes: 25, seller: { id:'1', name: 'manueli11', location: 'Granada, Spain', lastSeen: 'Last seen 10 minutes ago', rating: 5, reviews: 437, badge: 'Frequent Uploads', followers:8, following:2 } },
  { id: '2', brand: 'Pandora', size: 'One size', condition: 'Very good', price: '€14.00', totalPrice: '€15.40', imageUrl: '/product2.webp', likes: 60, images: ['/product1.webp','/product2.webp','/product3.webp','/product4.webp','/product1.webp'], seller: { id:'2', name: 'seller2', location: 'Madrid, Spain', lastSeen: 'Last seen 5 minutes ago', rating: 4, reviews: 200, badge: 'Regular Seller', followers:8, following:2 } },
  { id: '3', brand: 'adidas', size: 'XL', condition: 'Very good', price: '€22.55', totalPrice: '€24.38', imageUrl: '/product3.webp', likes: 47, images: ['/product1.webp','/product2.webp','/product3.webp','/product4.webp','/product1.webp'], seller: { id:'3', name: 'manueli11', location: 'Granada, Spain', lastSeen: 'Last seen 10 minutes ago', rating: 5, reviews: 437, badge: 'Frequent Uploads', followers:8, following:2 } },
  { id: '4', brand: 'Sassyclassy', size: 'XXXL / 46', condition: 'Very good', price: '€16.00', totalPrice: '€17.50', imageUrl: '/product3.webp', images: ['/product1.webp','/product2.webp','/product3.webp','/product4.webp','/product1.webp'], likes: 33, seller: { id:'4', name:'seller4', location:'Barcelona, Spain', lastSeen:'Last seen 1 hour ago', rating:'4.5', reviews:'150', badge:'New Seller', followers:8, following:2 } },
  { id:'5', brand:'EGO', size:'M / 38', condition:'New with tags', price:'€12.00', totalPrice:'€13.30', imageUrl:'/product1.webp', likes:'20', images:['/product1.webp','/product2.webp','/product3.webp','/product4.webp','/product1.webp'], seller:{ id:'5', name:'manueli11', location:'Granada, Spain', lastSeen:'Last seen 10 minutes ago', rating:'5', reviews:'437', badge:'Frequent Uploads', followers:8, following:2 } },
];

const conditionMap = {
  'Very good': 'GOOD',
  'New with tags': 'NEW',
};

const seedData = async () => {
  try {
    console.log('Starting seed...');

    // Create default category if not exists
    let category = await Category.findOne({ name: 'Clothing' });
    if (!category) {
      category = await Category.create({ name: 'Clothing' });
    }

    for (const itemData of items) {
      // Check or create brand
      let brand = await Brand.findOne({ name: itemData.brand });
      if (!brand) {
        brand = await Brand.create({ name: itemData.brand });
      }

      // Check or create size
      let size = await Size.findOne({ label: itemData.size });
      if (!size) {
        size = await Size.create({ label: itemData.size, categoryId: category._id });
      }

      // Check or create seller
      let seller = await User.findOne({ username: itemData.seller.name });
      if (!seller) {
        const hashedPassword = await hashPassword('password123'); // default password
        seller = await User.create({
          username: itemData.seller.name,
          email: `${itemData.seller.name}@example.com`,
          password: hashedPassword,
          role: 'USER',
          fullName: itemData.seller.name,
        });
      }

      // Check if item already exists (by title)
      const title = `${itemData.brand} ${itemData.size} ${itemData.condition}`;
      let item = await Item.findOne({ title, sellerId: seller._id });
      if (!item) {
        const price = parseFloat(itemData.price.replace('€', ''));
        const condition = conditionMap[itemData.condition] || 'GOOD';
        const [city, country] = itemData.seller.location.split(', ');

        item = await Item.create({
          sellerId: seller._id,
          title,
          description: `Item from ${itemData.brand}`,
          price,
          condition,
          categoryId: category._id,
          brandId: brand._id,
          sizeId: size._id,
          location: { city, country },
          images: itemData.images.map(url => ({ url })),
        });
        console.log(`Created item: ${title}`);
      } else {
        console.log(`Item already exists: ${title}`);
      }
    }

    console.log('Seed completed.');
  } catch (error) {
    console.error('Seed error:', error);
  }
};

module.exports = { seedData };
