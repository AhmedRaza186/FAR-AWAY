import React, { useState } from 'react'
import './App.css'
import Header from './components/header/header'
import UserInput from './components/userInput/userInput'
import Main from './components/main/main'
import Footer from './components/footer/footer'


const App = () => {
  const [list, setList] = useState(JSON.parse(localStorage.getItem('list')) || [])

  return (
    <>
      <Header />
      <UserInput list={list} setList={setList} />
      <Main  list={list} setList={setList} />
      <Footer list={list}/>
    </>
  )
}



export default App