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

const Login = () => {
  let history = useHistory()
  const [, setUser] = useContext(UserContext)
  const [input, setInput] = useState({ email: "", password: "" })

  const handleSubmit = (event) => {
    axios.post("https://backendexample.sanbersy.com/api/user-login", {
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
        <p style={{ fontSize: "40px", textAlign: "center", marginBottom: "40px" }}><strong>Login</strong></p>
        <div style={{ backgroundColor: "white", margin: "0 auto", maxWidth: "400px", padding: "38px", border: "5px solid black" }}>
          <Form
            {...layout}
            onFinish={handleSubmit}
          >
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

            <p style={{ float: "right" }}>Don't have an account? <a href="/register" style={{ color: "black" }}> <u>Create free account</u> </a></p>

          </Form>
        </div>
      </Content>
    </Layout>
  )
}

export default Login;
