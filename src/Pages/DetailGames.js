import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Layout } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import { useParams } from 'react-router-dom';

const { Content } = Layout;

const DetailGames = () => {
  let { id } = useParams();
  const [currentID, setCurrentID] = useState(null);
  const [games, setGames] = useState({
    name: '',
    genre: '',
    release: 1000,
    platform: '',
    singlePlayer: false,
    multiplayer: true,
    image_url: '',
  });

  useEffect(() => {
    if (currentID === null) {
      axios.get(`https://backendexample.sanbersy.com/api/data-game/${id}`).then((res) => {
        let data = res.data;
        setGames({
          name: data.name,
          genre: data.genre,
          release: data.release,
          platform: data.platform,
          singlePlayer: data.singlePlayer,
          multiplayer: data.multiplayer,
          image_url: data.image_url,
        });
        setCurrentID(id);
      });
    }
  }, [currentID, setCurrentID]);

  const renderPlayerInfo = (isPlayer, type) => {
    if (isPlayer) {
      return <li>{type === 'single' ? 'SinglePlayer' : 'MultiPlayer'}</li>;
    }
  };

  return (
    <Content style={{ backgroundColor: 'white', color: 'black', overflow: 'hidden', minHeight: 'calc(100vh - 64px)' }}>
      <div className="site-layout-content" style={{ padding: '28px 20px', display: 'flex', alignItems: 'center' }}>
        <div style={{ flex: '0 0 250px', marginRight: '20px' }}>
          <img src={games.image_url} alt="Image" style={{ width: '100%', height: '400px', objectFit: 'cover' }} />
        </div>
        <div style={{ flex: '1' }}>
          <p style={{ fontSize: '30px', marginBottom: '0px' }}>
            <strong>
              {games.name}
              <a style={{ color: 'black' }}>&nbsp;({games.release})</a>
            </strong>
          </p>
          <p style={{ fontSize: '20px', marginBottom: '0px' }}>
            <strong>Genre :</strong> <a style={{ color: 'black' }}>{games.genre}</a>
          </p>
          <br />
          <p style={{ fontSize: '20px', marginBottom: '0px' }}>
            <strong>Player</strong>
          </p>
          <ul style={{ listStylePosition: 'inside', fontSize: '15px', marginBottom: '0px', color: 'black' }}>
            {renderPlayerInfo(games.singlePlayer, 'single')}
            {renderPlayerInfo(games.multiplayer, 'multi')}
          </ul>
          <br />
          <p style={{ fontSize: '20px', marginBottom: '0px' }}>
            <strong>Platform</strong>
          </p>
          <p style={{ fontSize: '15px', marginBottom: '0px', marginLeft: '20px', color: 'black' }}>{games.platform}</p>
        </div>
      </div>
    </Content>
  );
};

export default DetailGames;
