import React, { useState } from 'react'
import './userInput.css'


const UserInput = ({ list, setList }) => {

  const [inputValue, setInputValue] = useState("")
  const [dropdownValue, setDropdownValue] = useState("1")

  return (
    <div className='container'>
      <p>What do u need for your 😍 trip</p>
      <select onChange={(e) => {
        setDropdownValue(e.target.value)
      }} >
        <option value="1">1</option>
        <option value="2">2</option>
        <option value="3">3</option>
        <option value="4">4</option>
        <option value="5">5</option>
        <option value="6">6</option>
        <option value="7">7</option>
        <option value="8">8</option>
        <option value="9">9</option>
        <option value="10">10</option>
      </select>
      <input type="text" placeholder='Item...' onChange={(e) => {
        setInputValue(e.target.value)
      }} />
      <button onClick={() => {
        getUserInput(dropdownValue, inputValue, list, setList)
      }}>ADD</button>
    </div>
  )
}

function getUserInput(dropdownValue, userInput, list, setList) {
  console.log(list);

  if (!userInput) return

  let value = {
     id: Date.now(),
    text:dropdownValue + ' ' + userInput,
    packed:false
  }
  const updatedList= [...list,value]
  setList(updatedList)
  console.log(updatedList);
  
  localStorage.setItem("list", JSON.stringify(updatedList))

}
export default UserInput
