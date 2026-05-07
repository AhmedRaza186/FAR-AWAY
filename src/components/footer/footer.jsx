import React from 'react'
import './footer.css'

function Footer({ list }) {
    const totalItems = list.length
    const packedItems = list.filter(item => item.packed).length
    const percentage = totalItems > 0 ? Math.round((packedItems / totalItems) * 100) : 0

    return (
        <div className='footer'>
            <p>You have {totalItems} items in your list and you packed {packedItems} ({percentage}%)</p>
        </div>
    )
}

export default Footer
