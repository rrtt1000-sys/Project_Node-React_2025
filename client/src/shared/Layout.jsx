
import { BrowserRouter as Router, Routes, Route, Outlet } from "react-router-dom"
import Header from './Header'

function layout() {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
}

export default layout;