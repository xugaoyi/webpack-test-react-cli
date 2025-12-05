import React, { Suspense, lazy} from "react";
import { Link, Routes, Route } from "react-router-dom";
import { Button } from "antd";

const Home = lazy(() => import(/* webpackChunkName: "home" */ "./pages/home"));
const About = lazy(() => import(/* webpackChunkName: "about" */ "./pages/About"));

function App() { 
    return (
        <div>
            <h1>Hello World</h1>
            <Button type="primary">按钮</Button>
            <ul>
                <li><Link to="/home">Home</Link></li>
                <li><Link to="/about">About</Link></li>
            </ul>
            <Routes>
                <Route path="/home" element={<Suspense fallback={<div>Loading Home...</div>}>
                    <Home />
                </Suspense>} />
                <Route path="/about" element={<Suspense fallback={<div>Loading About...</div>}>
                    <About />
                </Suspense>} />
            </Routes>
        </div>
    )
}

export default App;