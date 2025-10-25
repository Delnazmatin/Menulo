import { useContext } from 'react';
import { Cart } from './Cart';
import { FoodContext } from '../context/MenuContext';

export const MenuItems = () => {
  const { selectedCategory, menuData, searchTerm, order, setOrder } =
    useContext(FoodContext);

  function handleDecrease(food) {
    setOrder((prev) => {
      const exist = prev.find((or) => or.id === food.id);
      if (exist) {
        return prev
          .map((or) =>
            or.id === food.id ? { ...or, count: or.count - 1 } : or
          )
          .filter((or) => or.count > 0);
      }
      return prev;
    });
  }
  function handleIncrease(food) {
    setOrder((prev) => {
      const exist = prev.find((or) => or.id === food.id);
      if (exist) {
        return prev.map((or) =>
          or.id === food.id ? { ...or, count: or.count + 1 } : or
        );
      } else {
        return [...prev, { ...food, count: 1 }];
      }
    });
  }

  let q = (searchTerm || '').trim().toLowerCase();
  let itemToShow = [];
  if (q) {
    itemToShow = Object.values(menuData ?? {}).flat();
  } else if (selectedCategory) {
    itemToShow = menuData[selectedCategory] ?? [];
  }

  const filteredItems = itemToShow?.filter((item) =>
    item.name.toLowerCase().includes(q)
  );

  return (
    <section className="cartContent">
      <h2>Items</h2>
      <div className="cartContainer">
        {filteredItems.length > 0
          ? filteredItems?.map((food) => (
              <Cart
                key={food.id}
                food={food}
                onIncrease={handleIncrease}
                onDecrease={handleDecrease}
                order={order}
              />
            ))
          : ''}
      </div>
    </section>
  );
};
