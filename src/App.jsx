import logo from './logo.svg';
import './App.css';
import { Row ,Col } from 'antd';

function App() {
  return (
    <Row justify={'space-between'}>

        <Col xl={12} lg={12} md={8}  style={{border:'1px solid black'}}>
            <h1>SMIT</h1>

        </Col>
    
        <Col xl={12} lg={12} md={8}  style={{border:'1px solid red'}}>
        
          <h1>SMIT courses</h1>
        </Col>

    </Row>


  );
}

export default App;
