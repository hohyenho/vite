import React from 'react'
import {} from 'react-router-dom'
import MainImg from '../components/MainImg'
import InfoCard from '../components/InfoCard'
import Counter from '../components/Counter'
import NoticeBox from '../components/NoticeBox'

const Home = () => {
  return (
    <section className='page'>
      <div className="inner">
        <MainImg 
          title="react 실습 프로젝트"
          desc="라우터, 스테이, 컴퍼넌트를 함께 연습할 수 있어요"
        />
        <MainImg 
          title="오늘은 월요일입니다."
          desc="리액트 명령어중 컴퍼넌트 사용법을 공부하고 있어요"
        />
        <div className="grid_3">
          <InfoCard title='Router' desc='페이지를 이동할 수 있는 명령어' />
          <InfoCard title='State' desc='화면이 바뀌는 값을 저장' />
          <InfoCard title='Components' desc='재사용하는 UI를 만듦' />
        </div>
        <div className="grid_31">
          <InfoCard title='MBC 본관' desc='베스킨라빈스건물 3층에 위치해 있습니다.'/>
          <InfoCard title='MBC 인재개발' desc='이디아 건물 3층에 위치해있습니다.'/>
          <InfoCard title='MBC 청산' desc='컴퍼즈 건물 8층에 위치하고 있습니다.'/>
        </div>

        <div className="section_box">
          <Counter />
        </div>
        <div className="section_box">
          <NoticeBox title='오늘의 공지'  desc='이 페이지는 여러 컴퍼넌트를 조립해서 만든 예제입니다.'/>
        </div>

      </div>
    </section>
  )
}

export default Home
