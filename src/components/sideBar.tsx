import styled from "@emotion/styled";

export default function Sidebar(){
    const Sidebar = styled.aside`
    width: 16rem; 
    height: 100%;       
    background-color: #636366; 
    padding: 0;
    `;
    const Menu = styled.ul`
    display: flex;
    list-style-type: none;
    flex-direction: column;
    text-align: center;
    padding: 0;
    margin: 0;
    margin-top: 2rem;
    gap: 1rem;
    `;
    const MenuItem = styled.li`
    font-size: large;
    font-weight: bold;
    `;

    return(
        <Sidebar>
        <Menu>
          <MenuItem>首页</MenuItem>
          <MenuItem>歌单</MenuItem>
          <MenuItem>设置</MenuItem>
        </Menu>
      </Sidebar>
    );
    }
