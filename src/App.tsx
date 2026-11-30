import { GobalStyle } from "./global/styles";
import Router from "./router";
import Preloader from "./fx/Preloader";
import Background from "./fx/Background";
import Cursor from "./fx/Cursor";
import ScrollProgress from "./fx/ScrollProgress";
import PointerFx from "./fx/PointerFx";

const App = () => {
  return (
    <>
      <GobalStyle />
      <Background />
      <ScrollProgress />
      <PointerFx />
      <Router />
      <Cursor />
      <Preloader />
    </>
  );
};

export default App;
