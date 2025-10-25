import { useContext } from 'react';
import { FoodContext } from '../context/MenuContext';
import { CategoryButton } from '../components/common/CategoryButton';

export const CategoryContainer = () => {
  const { menuData, setSelectedCategory } = useContext(FoodContext);
  return (
    <div className="categoryContainer">
      <div className="CategoryBox">
        <ul>
          {Object.keys(menuData).map((category) => {
            return (
              <li key={category}>
                <CategoryButton
                  text={category}
                  onClick={() => {
                    setSelectedCategory(category);
                  }}
                />
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};
