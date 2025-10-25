export const QuantityButton = ({ sign, onClick }) => {
  return (
    <button className="counter" onClick={onClick}>
      {sign}
    </button>
  );
};
