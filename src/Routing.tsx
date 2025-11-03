import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Homepage from "./pages/Homepage/Homepage.tsx";

 const Routing: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Homepage />}/>
      </Routes>
    </Router>
  )
 }

 export default Routing;