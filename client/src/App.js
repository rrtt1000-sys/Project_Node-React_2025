import './index.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import All from './components/products/All'
import Layout from "./shared/Layout";
import Login from './components/Login'
import Singel from './components/products/Singel'
import Add from './components/products/Add'
import Home from './components/Home';
import Register from './components/Register';
import Favorites from './components/products/Favorites';
import 'primereact/resources/themes/lara-light-teal/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import Update from './components/products/Update';

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="all" element={<All />} />
            <Route path="singel/:id" element={<Singel />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            <Route path="addapartment" element={<Add />} />
            <Route path="update/:id" element={<Update />} />
            <Route path="favorites" element={<Favorites />} />
          </Route>
        </Routes>
      </Router>
    </>
  );
}

export default App;
