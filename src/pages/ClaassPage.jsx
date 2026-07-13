import React, { useState } from 'react'
import ClassCard from '../components/ClassCard';

const classData = [
  { id: 1, title: 'HTML/CSS', category: '퍼블리싱', desc: '웹페이지 구조와 스타일을 배웁니다.' },
  { id: 2, title: 'JavaScript', category: '프론트엔드', desc: '동적인 웹페이지를 만듭니다.' },
  { id: 3, title: 'React', category: '프론트엔드', desc: '컴포넌트 기반 UI를 만듭니다.' },
  { id: 4, title: 'Photoshop', category: '디자인', desc: '이미지 편집과 배너 제작을 배웁니다.' }
]

const ClaassPage = () => {
    const [selectedCategory,setSelectedCategory] = useState('전체');
    const [selectedTitle,setSelectedTitle] = useState('');

    const filteredDate = 
            selectedCategory === '전체' 
            ? classData 
            : classData.filter(item => item.category === selectedCategory)

  return (
    <section className='page'>
        <div className="inner">
            <h2>강의 목록</h2>
            <p>카테고리 버튼을 눌러 강의를 필터링해보세요.</p>

            <div className="btn_group">
                <button onClick={()=>setSelectedCategory('전체')}>전체</button>
                <button onClick={()=>setSelectedCategory('퍼블리싱')}>퍼블리싱</button>
                <button onClick={()=>setSelectedCategory('프론트앤드')}>프론트앤드</button>
                <button onClick={()=>setSelectedCategory('디자인')}>디자인</button>
            </div>
            <p className='selected_text'>선택한 카테고리 : {selectedCategory}</p>           
            <ul className='grid_2'>
                {
                    filteredDate.map((item)=>(
                        <li key={item.id}>
                            <ClassCard item={item} onSelect={setSelectedTitle} />
                        </li>
                    ))
                }
            </ul>
            <div className="section_box">
                <h3>선택한 강의</h3>
                <p>{selectedTitle ? `${selectedTitle}강의 입니다.` : '아직 선택한 강의가 없습니다.'}</p>
            </div>
        </div>
    </section>
  )
}

export default ClaassPage
