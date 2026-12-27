import './App.css'
import profileImg from './assets/profile.jpg'

function App() {
  return (
    <>
    <img src={profileImg} alt="프로필 사진" className="profile-img" />
      <h1>방서희</h1>

      <p>한동대학교 AI컴퓨터전자공학부 3학년</p>
      <p>토레이RC였지만 새섬 한다고 이번학기부터 카이퍼RC소속입니다 !</p>
      <p>ESFJ</p>

      <h2>간단한 자기소개</h2>
      <p>밝고 친근한 성격으로 사람들과 어울리는 것을 좋아합니다.</p>

      <h2>나의 취미</h2>
      <ul>
        <li>유튜브(태하, 이진이) 보기</li>
        <li>누워있기</li>
      </ul>

      <h2>좋아하는 음식</h2>
      <p>좋아하는 음식: 면류, 해산물</p>
      <p>싫어하는 음식: 자기주장 강한 채소, 치즈</p>

      <h2>방학 목표</h2>
      <ul>
        <li>멋사 활동 열심히 하기</li>
        <li>심신의 안정 취하기</li>
      </ul>
    </>
  )
}

export default App