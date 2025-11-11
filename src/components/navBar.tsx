import { useState, useEffect } from "react";
import styled from "@emotion/styled";
import { Button, ButtonGroup, TextField } from "@mui/material";
import Brightness1Icon from "@mui/icons-material/Brightness1"; 
import Brightness2Icon from "@mui/icons-material/Brightness2"; 
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isDark, setIsDark] = useState(false);

  // 夜间模式背景切换（可选）
  useEffect(() => {
    document.body.style.backgroundColor = isDark ? "#1a1a1a" : "#ffffff";
  }, [isDark]);

  // Emotion 样式
  const NavBar = styled.nav`
    width: 100%;
    height: 5rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background-color: ${isDark ? "#333" : "skyblue"};
    transition: background-color 0.3s ease;
  `;

  const LogoAndTitle = styled.div`
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-left: 2rem;
    cursor: pointer;
  `;

  const Title = styled.span`
    font-size: 1.25rem;
    font-weight: bold;
    color: ${isDark ? "white" : "black"};
  `;

  const IconWrapper = styled.div`
    position: relative;
    width: 28px;
    height: 28px;
  `;

  return (
    <NavBar>
      {/* 左侧 Logo + Title */}
      <LogoAndTitle onClick={() => setIsDark(!isDark)}>
        <IconWrapper>
          <AnimatePresence mode="wait" initial={false}>
            {isDark ? (
              <motion.div
                key="moon"
                initial={{ rotate: -180, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 180, opacity: 0 }}
                transition={{ duration: 0.4 }}
                style={{ position: "absolute" }}
              >
                <Brightness2Icon sx={{ color: "white" }} />
              </motion.div>
            ) : (
              <motion.div
                key="sun"
                initial={{ rotate: -180, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 180, opacity: 0 }}
                transition={{ duration: 0.4 }}
                style={{ position: "absolute" }}
              >
                <Brightness1Icon sx={{ color: "white" }} />
              </motion.div>
            )}
          </AnimatePresence>
        </IconWrapper>
        <Title>Moonlight</Title>
      </LogoAndTitle>

      {/* 右侧功能区 */}
      <ButtonGroup>
        <TextField id="outlined-basic" label="搜索" variant="outlined" />
        <Button>GitHub</Button>
        <Button>关于作者</Button>
      </ButtonGroup>
    </NavBar>
  );
}
