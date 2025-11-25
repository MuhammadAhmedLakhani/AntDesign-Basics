import logo from './logo.svg';
import './App.css';
import { Row ,Col, Card ,Input} from 'antd';

function App() {
  return (
    <Row>

        <Col xl={12} lg={12} md={12}  style={{border:'1px solid black'}}>
          <Card>
          <Input></Input>        

          </Card>

        </Col>
    
        <Col xl={12} lg={12} md={12}  style={{border:'1px solid red'}}>
      

          <Row justify={'space-between'}>

              <Col xl={6}>
                  <Card>
                      <Input></Input>
                  </Card>
              
              </Col>

              <Col xl={6}>
                  <Card>
                      <Input></Input>
                  </Card>
              
              </Col>

          </Row>





        </Col>

    </Row>


  );
}

export default App;
