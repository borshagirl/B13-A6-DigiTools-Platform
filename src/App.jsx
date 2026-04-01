
import { Suspense, useState } from 'react'
import './App.css'
import Banner from './Components/Banner/Banner'
import Navbar from './Components/Navbar/Navbar'
import Rating from './Components/Rating/Rating'
import ProductsCards from './Components/ProductsCard/ProductsCard'
import AdCard from './Components/AdCard/AdCard'
import Tabs from './Components/Tabs/Tabs'
import MainPart from './Components/MainPart/MainPart'
import Footer from './Components/Footer/Footer'


const getJsonData = async () => {
  const res = await fetch("/data.json")
  return res.json();
} 

function App() {

  const [activeTab, setActiveTab] = useState("Products")
  // console.log(activeTab)

  const [adCards, setAdCards] = useState([]);
  console.log(adCards);

  
  const dataPromise = getJsonData();

  return (
    <>
      <Navbar></Navbar>
      <Banner></Banner>
      <Rating></Rating>
      <Tabs></Tabs>

      {/* name of each tab group should be unique */}
      <div className="tabs tabs-box justify-center bg-transparent gap-2">
      <input type="radio" name="my_tabs_1" 
      className={`tab w-40 rounded-full transition-all ${activeTab === "Products" ? "bg-blue-600 text-white !important" : ""}`} 
      aria-label="Products" 
      onClick={() => setActiveTab("Products")} defaultChecked />

      <input type="radio" name="my_tabs_1" 
      className={`tab w-40 rounded-full transition-all ${activeTab === "Card" ? "bg-blue-600 text-white !important" : ""}`} 
      aria-label={`Card (${adCards.length})`} 
      onClick={() => setActiveTab("Card")} />
      </div>

      <Suspense fallback={<p>Loading....</p>}>
        {activeTab === "Products" && <ProductsCards 
        dataPromise={dataPromise}
        adCards={adCards} setAdCards={setAdCards}></ProductsCards>}
      </Suspense>

      {activeTab === "Card" && <AdCard adCards={adCards} setAdCards={setAdCards}></AdCard>}

      <MainPart></MainPart>
      <Footer></Footer>
    </>
  )
}

export default App
