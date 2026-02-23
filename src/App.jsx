  import Header from "./components/Header/Header"
  import {mass} from "./components/mass/data"
  import List from "./components/List/List"
  import { useState} from 'react'
  import Button from "./components/Button/Button"
  import TabsSections from "./components/TabsSections/TabsSections.jsx"
  import FeedBackSections from "./components/Registration/Registration.jsx"
  import Putinhuilo from "./components/PutinHuilo/PutinHuilo"
  import Modal from "./components/Modal/Modal"
  import Footer from "./components/footer/Footer"
  import { BrowserRouter, data, Route, Routes, useLocation } from "react-router-dom"
  import PoliticsPage from './components/PoliticsPage/PoliticsPage'
  import TimeAgo from './components/time/getTime.jsx'
  import TechPage from "./components/Tech/TechPage.jsx"
  import SpacePage from "./components/SpacePage/SpacePage.jsx"
  import SorryPage from "./components/SorryPage/SorryPage.jsx"
  import Stories from "./components/Stories/Stories.jsx"
  import Registration from "./components/Registration/Registration.jsx"
  import Login from './components/Login/Login.jsx'

  function MainContent({ tab, setTab, mass, setselectedItem, value, setValue}) {
    const filterNews = mass.filter((news) => {
      return ((news.name || '').toLowerCase().includes(value.toLowerCase()) ||
              (news.info || '').toLowerCase().includes(value.toLowerCase()) ||
              (news.category || '').toLowerCase().includes(value.toLowerCase()))
    })

    return (
      <>
        <TabsSections active={tab} onChange={setTab} value={value} setValue={setValue} />
        {tab === 'main' && (
          <>
          <ul>
            {filterNews.length > 0 ? ( filterNews.map((mas) => (
              <List key={mas.info} {...mas} isSearching={value.trim() !== ''} onClick={() => setselectedItem(mas)} />
            ))) : <div className="notFound">
            <h3 className="textNotFound">Not found</h3>
            </div>}
          </ul>
          <Stories/>
          </>
        )}
        {tab === 'login' && <Login />}
        {tab === 'feedback' && <FeedBackSections />}
        {tab === 'Putin' && <Putinhuilo />}
      </>
    )
  }

  export default function App() {
    const [tab, setTab] = useState('main')
    const [selectedItem, setselectedItem] = useState(null)
    const [value, setValue] = useState('');
    const location = useLocation()

    return (
      <div>
        <Header />

        {/* Показываем только на главной ("/") */}
        {location.pathname === '/' && (
          <MainContent
            tab={tab}
            setTab={setTab}
            mass={mass}
            setselectedItem={setselectedItem}
            value={value}
            setValue={setValue}
          />
        )}

        <Routes>
          <Route path="/politics" element={<PoliticsPage setselectedItem={setselectedItem}/>} />
          <Route path="/tech" element={<TechPage setselectedItem={selectedItem}/>}/>
          <Route path="/space" element={<SpacePage setselectedItem={selectedItem}/>}/>
          <Route path="/sorrypage" element={<SorryPage setselectedItem={selectedItem}/>}/>
          <Route path="/sorrypage" element={<SorryPage setselectedItem={selectedItem}/>}/>
          <Route path="/registration" element={<Registration selectedItem={selectedItem}/>}/>
          <Route path="/login" element={<Login selectedItem={selectedItem}/>}/>
        </Routes>

        {selectedItem && (
          <Modal onClose={() => setselectedItem(null)}>
            <div className="modal-text">
              <div>
                <h3>{selectedItem.name}</h3>
                <p>{selectedItem.info}</p>
                <TimeAgo date={selectedItem.date}/>
              </div>
              <p className="comment">{selectedItem.comment} - Special Correspondent</p>
            </div>
            <div className="modal-img">
              <img
                src={selectedItem.img}
                alt={selectedItem.name}
                className="modal-png"
              />
            </div>
          </Modal>
        )}
        <Footer />
      </div>
    )
  }

