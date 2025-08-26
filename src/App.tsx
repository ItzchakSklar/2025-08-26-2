import Header from './comps/Header.tsx'
import ProfileCard from './comps/ProfileCard.tsx'
import Credits from './comps/credits.tsx'
import './App.css'

function App() {
  return (
    <>
      <Header />
      <div className='Profile-Cards'>
      <ProfileCard urlToImg={"https://prodatingphoto.co.il/wp-content/uploads/2024/06/%D7%9B%D7%9C%D7%99%D7%9D-%D7%9C%D7%99%D7%A6%D7%99%D7%A8%D7%AA-%D7%AA%D7%9E%D7%95%D7%A0%D7%AA-%D7%A4%D7%A8%D7%95%D7%A4%D7%99%D7%9C-%D7%9E%D7%A2%D7%95%D7%A6%D7%91%D7%AA.jpg"} Name={"Itzchak Sklar"} data={"Fullstack Developer & Creator"} />
      <ProfileCard urlToImg={"https://upload.wikimedia.org/wikipedia/he/2/28/%D7%A4%D7%A8%D7%94_%D7%A4%D7%A8%D7%94_%D7%A9%D7%91%D7%A7_%D7%A1.jpg"} Name={"david rozenfeld"} data={"a big big idiot"}/>
      <ProfileCard urlToImg={"https://photostudio.co.il/wp-content/uploads/2023/02/d513728-edit.jpg"} Name={"momo"} data={"Fullstack Developer & Creator $ ticher"}/>
      </div>
      <Credits/>
    </>
  )
}

export default App
