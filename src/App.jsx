import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [name, setName] = useState('')
  const[customers, setCustomers] = useState(() => {
  const savedCustomers = localStorage.getItem('customers')
    return savedCustomers ?
    JSON.parse(savedCustomers) : []
  })
  const [currentToken, setCurrentToken] = useState(() => {
  const savedToken = localStorage.getItem('currentToken')
  return savedToken ? Number(savedToken) : 0
  })

  function generateToken(){
    if (name.trim() === '') {
      alert('Please enter customer name')
      return
    }
      const newCustomer = {
        id: Date.now(),
        name: name,
        token: customers.length + 1,
        status: 'Waiting'
      }
        setCustomers([...customers,newCustomer])
        setName('')
  }

  function callNextToken() {
    if (currentToken < customers.length) {
      setCurrentToken(currentToken + 1)
    }
  }

  function completeToken(id) {
    setCustomers(customers.map((customer) =>
     customer.id === id
      ? { ...customer, status: 'Completed' }
      : customer
    ))
  }

  function deleteCustomer(id) {
    setCustomers(customers.filter(
      (customer) => customer.id !== id
     ))
  }

  useEffect(() => {
    localStorage.setItem('customers',JSON.stringify(customers))
  },[customers])
  
  
  return (
    <div className="app">
     <h1>Smart Queue</h1>
      <p>Digital Queue Management System</p>

       <div className="queue-card">
        <h2>Welcome!</h2>

        <h3>Current Token: {currentToken}</h3>
        
        <h3>Waiting Customers:
        {customers.filter((customer) =>
          customer.token > currentToken &&
          customer.status !== 'Completed').length}=
        </h3>

        <input
          type="text"
          placeholder="Enter Customer Name"
          value={name}
          onChange={(e) =>
          setName(e.target.value)}/>
        
      <br/><br/>

      <button onClick={generateToken}>Generate Token</button>

      <button onClick={callNextToken}> Call Next Token </button>

      <h2>Customer Queue</h2>

      {customers.map((customer) => (
        <div key={customer.id}>
         <p>Token: {customer.token}</p>
         <p>Name: {customer.name}</p>
         <p>Status: {customer.status ===
         'Completed'
           ? 'Completed'
           : customer.token <= currentToken
             ? 'Serving'
             : 'Waiting'}</p>
          
         <button onClick={() => 
         completeToken(customer.id)}>
            Mark Completed
         </button>
          
         <button onClick={() => 
         deleteCustomer(customer.id)}>
            Delete
         </button>

          <hr />
        </div>
      ))}
    </div>
  </div>
 )
}
export default App

