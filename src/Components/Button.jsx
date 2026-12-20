
import React from 'react'

const Button = ({ className, children }) => {
  return (
    <>
      <button className={`${className} text-2xl rounded-2xl px-4 py-3 text-white`}>
        {children}
      </button>
    </>
  )
}

export default Button
