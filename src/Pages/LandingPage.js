
import bgLanding from '../Assets/img/landing-spider.jpg';
import React from 'react';
import { Link } from 'react-router-dom';
import { Layout, Button } from 'antd';
import { CaretDownOutlined } from '@ant-design/icons';
import './LandingPage.css'
const { Content } = Layout;

const LandingPage = () => {
  return (
    <Content>
      <div className="site-layout-content landing-page">
        <img className="imgLanding" src={bgLanding} alt="Background" />
        <div className="textLanding">
          <p style={{ fontSize: "40px", color: "white", marginBottom: "0px" }}>Explore the World of</p>
          <p style={{ fontSize: "80px", color: "red", fontWeight: "bold", marginBottom: "20px" }}>Movies and Games</p>
          <Link to='/home'>
            <Button size="large" className="btn-center" style={{ color: "white", marginTop: "5%", backgroundColor: "black" }}>
              <CaretDownOutlined /> <strong style={{ marginLeft: "10px", marginRight: "10px" }}>Mulai Jelajah</strong> <CaretDownOutlined />
            </Button>
          </Link>
        </div>
      </div>
    </Content>
  );
}

export default LandingPage;
