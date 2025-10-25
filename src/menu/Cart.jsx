import { QuantityButton } from '../components/common/QuantityButton';

export const Cart = ({ food, onIncrease, onDecrease, order }) => {
  let exist = order.find((or) => or.id === food.id);
  let count = exist ? exist.count : 0;

  return (
    <div className="cart">
      <div className="imageFood">
        <img src={food.image} alt={food.name} />
      </div>
      <div className="explainFood">
        <h3>{food.name}</h3>
        <h5>{food.price} $</h5>
        <p>{food.ingredients.join(' ,')}</p>
      </div>
      <div className="buttonContainer">
        <QuantityButton sign="-" onClick={() => onDecrease(food)} />
        <p>{count}</p>
        <QuantityButton sign="+" onClick={() => onIncrease(food)} />
      </div>
    </div>
  );
};
