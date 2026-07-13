import React from 'react'

const NoticeBox = ({title,desc}) => {
  return (
    <article className='notice_box'>
        <h3>{title}</h3>
        <p>{desc}</p>
    </article>
  )
}

export default NoticeBox
