import React from 'react'

const Images = ({ImgSrc,ImgAlt,className}) => {
  return (
    <>
      <img src={ImgSrc} alt={ImgAlt} className={className} />
    </>
  )
}

export default Images
