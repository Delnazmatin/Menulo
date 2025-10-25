import { useContext } from 'react';
import { FoodContext } from '../context/MenuContext';

export const Order = () => {
  const { order } = useContext(FoodContext);
  let totalCost = order.reduce((sum, item) => sum + item.count * item.price, 0);
  return (
    <main className="content">
      <h1 className="orderTitle">Your order:</h1>
      <div className="orderContainer">
        {order.length === 0 ? (
          <p>No items in your order yet</p>
        ) : (
          <table className="orderTable">
            <thead>
              <tr>
                <th className="tName">name</th>
                <th className="tCount">Count</th>
                <th className="tCost">Cost</th>
              </tr>
            </thead>
            <tbody>
              {order.map((item) => (
                <tr key={item.name}>
                  <td>{item.name}</td>
                  <td>{item.count}</td>
                  <td>{(item.price * item.count).toFixed(2)} $</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={2}>Total:</td>
                <td>{totalCost} $</td>
              </tr>
            </tfoot>
          </table>
        )}
      </div>
    </main>
  );
};
