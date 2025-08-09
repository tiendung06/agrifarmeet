import { Fragment, lazy, Suspense } from "react";
import { Route, Routes } from "react-router";
import Layout from "./module/Layout";

const Home = lazy(() => import("./pages/Home"));
const Order = lazy(() => import("./pages/Order"));

function App() {
  return (
    <Fragment>
      <Suspense>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />}></Route>
            <Route path="/order" element={<Order />}></Route>
          </Route>
        </Routes>
      </Suspense>
    </Fragment>
  );
}

export default App;
