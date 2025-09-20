import Navbar from "./Components/Navbar";
import Search from "./Components/Search";
import Product from "./Components/Product";
import About from "./Components/About";
import Footer from "./Components/Footer";

function App()
{
    return(
        <div>
         <Navbar />
        <Search />
       <Product />
         <About/>
        <Footer/>
    </div>
    )
}

export default App;