import Button from '@mui/material/Button';
import Navbar from "./components/navBar";
import Sidebar from "./components/sideBar";
import './App.css'
import styled from '@emotion/styled';

function App() {
  const MainContent = styled.main`
  flex: 1;
  justify-content: center;
  align-items: center;
  overflow: auto;
`;

// 外层容器
const Layout = styled.div`
  display: flex;
  width: 100vw;
  height: 100vh;
  flex-direction: column;
`;

const ContentWrapper = styled.div`
  display: flex;
  flex: 1;
`;

  return (
    <Layout>
      <Navbar/>
      <ContentWrapper>
        <Sidebar/>
        <MainContent>
          <h1>欢迎来到MOONLIGHT MUSIC</h1>
          <Button variant="contained">Hello MUI</Button>
        </MainContent>
      </ContentWrapper>
    </Layout>
  )
}

export default App
