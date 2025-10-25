import { SearchPart } from '../components/common/SearchPart';
import { CategoryContainer } from '../menu/CategoryContainer';

export const Header = () => {
  return (
    <header className="topOfPage">
      <SearchPart />
      <CategoryContainer />
    </header>
  );
};
