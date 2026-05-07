import React from 'react'
import './header.css'
import islandImg from '../../assets/island.png'
import briefcaseImg from '../../assets/briefcase.png'

const Header = () => {
  return (
    <div className='header'>
      <img src={islandImg} alt="" />
      <h1>FAR-AWAY</h1>
      <img src={briefcaseImg} alt="" />
    </div>
  )
}

export default Header
