import { useState, useEffect } from 'react';
import { Route, Routes } from 'react-router-dom';
import { SideBar } from '../layout/SideBar';
import { MenuPage } from '../menu/MenuPage';
import { FoodContext } from '../context/MenuContext';
import { Order } from '../menu/Order';
import { FaAngleRight } from 'react-icons/fa6';
import menuData from '../data/menuData';

export const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchTerm, setSearchTerm] = useState(null);
  const [order, setOrder] = useState([]);
  let value = {
    menuData,
    setSelectedCategory,
    selectedCategory,
    searchTerm,
    setSearchTerm,
    order,
    setOrder,
  };
  const [isSideBarOpen, setIsSideBarOpen] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  useEffect(() => {
    let timeoutId;
    const handleResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => setWindowWidth(window.innerWidth), 1000);
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timeoutId);
    };
  }, []);
  function handleToggle() {
    setIsSideBarOpen(!isSideBarOpen);
  }
  return (
    <FoodContext.Provider value={value}>
      <div className="container">
        {windowWidth < 600 && !isSideBarOpen && (
          <button
            className={`toggleButton ${isSideBarOpen ? 'close' : 'open'}`}
            onClick={handleToggle}
            style={{ display: 'block' }}
          >
            <span className="toggleIcon">
              <FaAngleRight />
            </span>
          </button>
        )}
        <SideBar
          isOpen={isSideBarOpen}
          onToggle={handleToggle}
          windowWidth={windowWidth}
        />
        <Routes>
          <Route path="/" element={<MenuPage />} />
          <Route path="/order" element={<Order />} />
        </Routes>
      </div>
    </FoodContext.Provider>
  );
};
