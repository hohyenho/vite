import React from 'react'

const InfoCard = ({title,desc}) => {
  return (
    <article className='card'>
        <h3>{title}</h3>
        <p>{desc}</p>
    </article>
  )
}

export default InfoCard
