import logoFood from '../assets/icons/logoFood.jpg';
import { MdRestaurantMenu } from 'react-icons/md';
import { RiShoppingCart2Line } from 'react-icons/ri';
import { FaAngleLeft } from 'react-icons/fa6';
import { Link } from 'react-router-dom';

export const SideBar = ({ isOpen, onToggle, windowWidth }) => {
  return (
    <div className={`sidebar ${isOpen ? 'open' : ''}`}>
      {isOpen && windowWidth < 600 && (
        <button className="toggleButton close" onClick={onToggle}>
          <span className="toggleIcon">
            <FaAngleLeft />
          </span>
        </button>
      )}
      <div className="logo">
        <img src={logoFood} />
      </div>
      <div className="sidebarList">
        <ul>
          <li>
            <Link to="/">
              <span className="svgIcon">
                <MdRestaurantMenu />
              </span>
              <span className="nameOfSideBarItems">Menu</span>
            </Link>
          </li>
          <li>
            <Link to="/order">
              <span className="svgIcon">
                <RiShoppingCart2Line />
              </span>
              <span className="nameOfSideBarItems">Order</span>
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
};
