import React from "react";
import { Layout } from 'antd';

const { Footer } = Layout;

const FooterLayout = () => {
  return (
    <Footer style={{ height: "40px", backgroundColor: "black", textAlign: "center", padding: "15px 0", position: "relative", bottom: 0, width: "100%" }}>
      <h5 style={{ color: "white", margin: 0 }}><strong>DiazMovie&Game</strong> &copy; 2024 Created by <strong>Diaz Ramzy Naufal</strong></h5>
    </Footer>
  );
}

export default FooterLayout;
