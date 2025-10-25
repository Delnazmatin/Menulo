import iceLatte from '../assets/images/iceLatte.jpg';
import bananaShake from '../assets/images/bananaShake.jpg';
import cappuccino from '../assets/images/cappuccino.jpg';
import carrotCake from '../assets/images/carrotCake.jpg';
import chamomile from '../assets/images/chamomileTea.jpg';
import chocolateCake from '../assets/images/chocolateCake.jpg';
import coldBrew from '../assets/images/coldBrew.png';
import espresso from '../assets/images/espresso.jpg';
import frenchToast from '../assets/images/frenchToast.jpg';
import granola from '../assets/images/granola.jpg';
import greenTea from '../assets/images/greenTea.jpg';
import hotChocolate from '../assets/images/hotChocolate.jpg';
import iceAmericano from '../assets/images/iceAmericano.jpg';
import iceMocha from '../assets/images/iceMocha.jpg';
import latte from '../assets/images/latte.jpg';
import mintTea from '../assets/images/mintTea.jpg';
import omelette from '../assets/images/omelette.jpg';
import pancakes from '../assets/images/pancakes.jpg';
import redVelvetCake from '../assets/images/redVelvetCake.jpg';
import strawberryShake from '../assets/images/strawberryShake.jpg';
import vanillaShake from '../assets/images/vanillaShake.jpg';
import cheeseCake from '../assets/images/cheeseCake.jpg';
import chocolateShake from '../assets/images/chocolateShake.jpg';
import gingerTea from '../assets/images/gingerTea.jpg';

const menuData = {
  'Cold Drinks': [
    {
      id: 1,
      name: 'Iced Latte',
      price: 4.5,
      ingredients: ['Espresso', 'Milk', 'Ice'],
      image: iceLatte,
    },
    {
      id: 2,
      name: 'Iced Americano',
      price: 3.5,
      ingredients: ['Espresso', 'Cold Water', 'Ice'],
      image: iceAmericano,
    },
    {
      id: 3,
      name: 'Iced Mocha',
      price: 5,
      ingredients: ['Espresso', 'Milk', 'Chocolate Syrup', 'Ice'],
      image: iceMocha,
    },
    {
      id: 4,
      name: 'Cold Brew',
      price: 4,
      ingredients: ['Cold Brew Coffee', 'Ice'],
      image: coldBrew,
    },
  ],

  'Hot Drinks': [
    {
      id: 5,
      name: 'Espresso',
      price: 2.5,
      ingredients: ['Espresso Shot'],
      image: espresso,
    },
    {
      id: 6,
      name: 'Cappuccino',
      price: 3.5,
      ingredients: ['Espresso', 'Steamed Milk', 'Foam'],
      image: cappuccino,
    },
    {
      id: 7,
      name: 'Latte',
      price: 3.8,
      ingredients: ['Espresso', 'Steamed Milk'],
      image: latte,
    },
    {
      id: 8,
      name: 'Hot Chocolate',
      price: 4,
      ingredients: ['Cocoa Powder', 'Milk', 'Sugar'],
      image: hotChocolate,
    },
  ],

  Cakes: [
    {
      id: 9,
      name: 'Cheesecake',
      price: 5,
      ingredients: ['Cream Cheese', 'Sugar', 'Graham Cracker Crust'],
      image: cheeseCake,
    },
    {
      id: 10,
      name: 'Chocolate Cake',
      price: 4.5,
      ingredients: ['Cocoa', 'Flour', 'Sugar', 'Butter'],
      image: chocolateCake,
    },
    {
      id: 11,
      name: 'Carrot Cake',
      price: 4.8,
      ingredients: ['Carrots', 'Walnuts', 'Cream Cheese Frosting'],
      image: carrotCake,
    },
    {
      id: 12,
      name: 'Red Velvet Cake',
      price: 5.2,
      ingredients: ['Cocoa', 'Buttermilk', 'Cream Cheese Frosting'],
      image: redVelvetCake,
    },
  ],

  Shakes: [
    {
      id: 13,
      name: 'Vanilla Shake',
      price: 4.2,
      ingredients: ['Vanilla Ice Cream', 'Milk', 'Sugar'],
      image: vanillaShake,
    },
    {
      id: 14,
      name: 'Chocolate Shake',
      price: 4.5,
      ingredients: ['Chocolate Ice Cream', 'Milk', 'Chocolate Syrup'],
      image: chocolateShake,
    },
    {
      id: 15,
      name: 'Strawberry Shake',
      price: 4.3,
      ingredients: ['Strawberries', 'Ice Cream', 'Milk'],
      image: strawberryShake,
    },
    {
      id: 16,
      name: 'Banana Shake',
      price: 4.4,
      ingredients: ['Banana', 'Ice Cream', 'Milk'],
      image: bananaShake,
    },
  ],

  'Herbal Teas': [
    {
      id: 17,
      name: 'Chamomile Tea',
      price: 3,
      ingredients: ['Chamomile Flowers', 'Hot Water'],
      image: chamomile,
    },
    {
      id: 18,
      name: 'Mint Tea',
      price: 3.2,
      ingredients: ['Mint Leaves', 'Hot Water'],
      image: mintTea,
    },
    {
      id: 19,
      name: 'Green Tea',
      price: 3.5,
      ingredients: ['Green Tea Leaves', 'Hot Water'],
      image: greenTea,
    },
    {
      id: 20,
      name: 'Ginger Tea',
      price: 3.8,
      ingredients: ['Ginger', 'Honey', 'Hot Water'],
      image: gingerTea,
    },
  ],

  Breakfast: [
    {
      id: 21,
      name: 'Omelette',
      price: 5,
      ingredients: ['Eggs', 'Cheese', 'Vegetables'],
      image: omelette,
    },
    {
      id: 22,
      name: 'Pancakes',
      price: 4.5,
      ingredients: ['Flour', 'Milk', 'Eggs', 'Syrup'],
      image: pancakes,
    },
    {
      id: 23,
      name: 'French Toast',
      price: 4.8,
      ingredients: ['Bread', 'Eggs', 'Milk', 'Cinnamon'],
      image: frenchToast,
    },
    {
      id: 24,
      name: 'Granola Bowl',
      price: 5.2,
      ingredients: ['Granola', 'Yogurt', 'Fruits', 'Honey'],
      image: granola,
    },
  ],
};

export default menuData;
