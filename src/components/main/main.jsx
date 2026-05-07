import React, { useState } from 'react'
import './main.css'

const Main = ({ list, setList }) => {

  const [sortOption, setSortOption] = useState('SORT BY INPUT ORDER')

  let sortedList = [...list]

  if (sortOption === 'SORT BY DESCRIPTION') {
    sortedList.sort((a, b) => a.text.localeCompare(b.text))
  }

  if (sortOption === 'SORT BY PACKED STATUS') {
    sortedList.sort((a, b) => b.packed - a.packed)
  }

  const togglePacked = (id) => {
    const updatedList = list.map((item) =>
      item.id === id
        ? { ...item, packed: !item.packed }
        : item
    )

    setList(updatedList)
    localStorage.setItem("list", JSON.stringify(updatedList))
  }

  const deleteItem = (id) => {
    const updatedList = list.filter((item) => item.id !== id)

    setList(updatedList)
    localStorage.setItem("list", JSON.stringify(updatedList))
  }

  return (
    <div className='main'>

      <div className="items">
        {sortedList.map((item) => (
          <Item
            key={item.id}
            item={item}
            togglePacked={togglePacked}
            deleteItem={deleteItem}
          />
        ))}
      </div>

      <div className="actions">
        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
        >
          <option value="SORT BY INPUT ORDER">SORT BY INPUT ORDER</option>
          <option value="SORT BY DESCRIPTION">SORT BY DESCRIPTION</option>
          <option value="SORT BY PACKED STATUS">SORT BY PACKED STATUS</option>
        </select>

        <button onClick={() => {
          setList([])
          localStorage.removeItem("list")
        }}>
          CLEAR LIST
        </button>
      </div>

    </div>
  )
}

const Item = ({ item, togglePacked, deleteItem }) => {
  return (
    <div className="item">

      <input
        type="checkbox"
        checked={item.packed}
        onChange={() => togglePacked(item.id)}
      />

      <p className={item.packed ? 'packed' : ''}>
        {item.text}
      </p>

      <button onClick={() => deleteItem(item.id)}>
        x
      </button>

    </div>
  )
}

export default Main