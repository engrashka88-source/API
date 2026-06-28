import Header from "./Components/Header"
import Product from "./pages/Product"
import Home from "./pages/Home"
import { Routes , Route} from "react-router-dom"
import Hero from "./Components/Hero"


function App(){
  return(
    <>
    <Header/>

   

    <Routes>
     <Route path="/"element={<Home/>}/>
     <Route path="/product"element={<Product/>}/>
     
    </Routes>


    </>
  )
}

export default App