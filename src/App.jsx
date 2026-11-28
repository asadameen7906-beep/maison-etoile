import { Routes, Route, useLocation } from 'react-router-dom';
import { PageFrame } from './components/Layout';
import Home from './pages/Home';
import Story from './pages/Story';
import Experience from './pages/Experience';
import Menu from './pages/Menu';
import Reserve from './pages/Reserve';
import Visit from './pages/Visit';
export default function App(){return <PageFrame><Routes><Route path="/" element={<Home/>}/><Route path="/story" element={<Story/>}/><Route path="/experience" element={<Experience/>}/><Route path="/menu" element={<Menu/>}/><Route path="/reserve" element={<Reserve/>}/><Route path="/visit" element={<Visit/>}/><Route path="*" element={<Home/>}/></Routes></PageFrame>}
