import React from 'react'

function Card({ children }) {
    return (
        <div style={{ padding: '20px', borderRadius: '5px', backgroundColor: '#f5f5f5', boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)' }}>
            {children}
        </div>
    )
}

export default Card