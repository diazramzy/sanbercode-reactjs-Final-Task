import React, { useContext, useState } from "react"
import { UserContext } from "../Context/UserContext"
import { useHistory } from 'react-router-dom'
import axios from "axios"
import { Layout, Button, Input, Form } from 'antd';

const { Content } = Layout;

const layout = {
  labelCol: { span: 8 },
  wrapperCol: { span: 16 },
};
const tailLayout = {
  wrapperCol: { offset: 8, span: 16 },
};

const Register = () => {
  let history = useHistory()
  const [, setUser] = useContext(UserContext)
  const [input, setInput] = useState({ name: "", email: "", password: "" })

  const handleSubmit = (event) => {
    axios.post("https://backendexample.sanbersy.com/api/register", {
      name: input.name,
      email: input.email,
      password: input.password
    }).then(
      (res) => {
        var user = res.data.user
        var token = res.data.token
        var currentUser = { name: user.name, email: user.email, token }
        setUser(currentUser)
        localStorage.setItem("user", JSON.stringify(currentUser))
        history.push('/home')
      }
    ).catch((err) => {
      alert(err)
    })
  }

  const handleChange = (event) => {
    let value = event.target.value
    let name = event.target.id
    switch (name) {
      case "name": {
        setInput({ ...input, name: value })
        break;
      }
      case "email": {
        setInput({ ...input, email: value })
        break;
      }
      case "password": {
        setInput({ ...input, password: value })
        break;
      }
      default: { break; }
    }
  }

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Content style={{ backgroundColor: "white", padding: "50px" }}>
        <p style={{ fontSize: "40px", textAlign: "center", marginBottom: "40px" }}><strong>Register</strong></p>
        <div style={{ backgroundColor: "white", margin: "0 auto", maxWidth: "400px", padding: "30px", border: "5px solid black" }}>
          <Form
            {...layout}
            onFinish={handleSubmit}
          >
            <Form.Item
              label="Name"
              name="name"
              rules={[{ required: true, message: 'Please input your name!' }]}
            >
              <Input onChange={handleChange} />
            </Form.Item>

            <Form.Item
              label="Email"
              name="email"
              rules={[{ required: true, message: 'Please input your email!' }]}
            >
              <Input onChange={handleChange} />
            </Form.Item>

            <Form.Item
              label="Password"
              name="password"
              rules={[{ required: true, message: 'Please input your password!' }]}
            >
              <Input.Password onChange={handleChange} />
            </Form.Item>

            <Form.Item {...tailLayout}>
              <Button type="primary" htmlType="submit">
                Submit
              </Button>
            </Form.Item>
          </Form>
        </div>
      </Content>
    </Layout>
  )
}

export default Register;
