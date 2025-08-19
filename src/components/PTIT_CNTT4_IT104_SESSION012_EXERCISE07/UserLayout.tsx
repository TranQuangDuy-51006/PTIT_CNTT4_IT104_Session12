import Article from "./Article";
import Cart from "./Cart";
import Header from "./Header";
import Menu from "./Menu";
import Navbar from "./Navbar";

const UserLayout = () => {
  return (
    <div>
      <Navbar />
      <Header />
      <Menu />
      <Article />
      <Cart />
    </div>
  );
};

export default UserLayout;
