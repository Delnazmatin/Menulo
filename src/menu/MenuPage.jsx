import { Header } from '../layout/Header';
import { MenuItems } from './MenuItems';

export const MenuPage = () => {
  return (
    <>
      <main className="content">
        <Header />
        <MenuItems />
      </main>
    </>
  );
};
