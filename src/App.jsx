import Counter from './counter';
import Batmans from './Batmans';
import './App.css'

function App() {
  
    function handleClick(){
      alert('I am clicked.')
    }
    
       const handleClick3= () => {
       alert('clickrd3')
       }

       const handleAdd5 =(num) => {
          const newNum = num + 5;
          alert(newNum);
       }
  return (
    <>

    <h1>Get started</h1>
    <Batmans></Batmans>

    <Counter></Counter>
    <button onClick={handleClick}>Click Me</button>
    <button onClick={function handleClick2(){
      alert('clicked2')
    }}>Click Me2</button>

     <button onClick={handleClick3}>Golam Rabbani Abir</button> 
     <button onClick={() => alert('click 4')}>Abir</button> 

     <button onClick={() => handleAdd5(10)}>click Add 5</button>
      
      
      
    </>
  )
}

export default App
