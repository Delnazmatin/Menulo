import { useContext } from 'react';
import { CiSearch } from 'react-icons/ci';
import { FoodContext } from '../../context/MenuContext';

export const SearchPart = () => {
  const { setSearchTerm } = useContext(FoodContext);
  return (
    <div className="searchContainer">
      <div className="searchBox">
        <span>
          <CiSearch fontSize={20} color="gray" />
        </span>
        <input
          id="search"
          type="text"
          placeholder="Search..."
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
    </div>
  );
};
