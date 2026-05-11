import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import { Layout, Card, Row, Col } from 'antd';
import axios from 'axios';

const { Content } = Layout;
const { Meta } = Card;

class GamesList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      games: [],
    };
  }

  componentDidMount() {
    axios.get(`https://backendexample.sanbersy.com/api/data-game`).then((res) => {
      let games = res.data.map((el) => {
        return {
          id: el.id,
          name: el.name,
          genre: el.genre,
          release: el.release,
          platform: el.platform,
          singlePlayer: el.singlePlayer,
          multiplayer: el.multiplayer,
          image_url: el.image_url,
        };
      });
      this.setState({ games });
    });
  }

  truncateString(str, num) {
    if (str === null) {
      return '';
    } else {
      if (str.length <= num) {
        return str;
      }
      return str.slice(0, num) + '...';
    }
  }

  render() {
    return (
      <div style={{ backgroundColor: '#FFFFFF', minHeight: 'calc(100vh - 64px)' }}>
        <Content style={{ padding: '20px 50px', maxWidth: '1200px', margin: '0 auto' }}>
          <div className="site-layout-content">
            <Row gutter={16}>
              {this.state.games.map((item) => {
                let url = '/detail-games/' + item.id;
                return (
                  <Col span={6} style={{ marginTop: '20px' }} key={item.id}>
                    <Card
                      hoverable
                      style={{ width: 200, backgroundColor: '#ffffff',borderColor: "black",borderWidth: "3px" }}
                      cover={<img alt="Games Image" src={item.image_url} style={{ margin: '10px auto', width: '180px', height: '200px',color : 'pink' }} />}
                    >
                      <Meta title={item.name} description={this.truncateString(item.platform, 20)} />
                      <br />
                      <Link to={url} style={{ color: 'black' }}>
                        <strong>More Info...</strong>
                      </Link>
                    </Card>
                  </Col>
                );
              })}
            </Row>
          </div>
        </Content>
      </div>
    );
  }
}

export default GamesList;
