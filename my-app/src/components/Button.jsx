import React from 'react'

function Button({ children }) {
  return (
    <div style={{ padding: '10px 20px', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
      {children}
    </div>
  )
}

export default Button