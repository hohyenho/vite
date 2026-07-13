import React from 'react'

const MainImg = ({title,desc}) => {
  return (
    <section className='hero'>
        <h2>{title}</h2>
        <p>{desc}</p>
    </section>
  )
}

export default MainImg
