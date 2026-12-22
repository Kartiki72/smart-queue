import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [name, setName] = useState('')

  const [customers, setCustomers] = useState(() => {
    const savedCustomers = localStorage.getItem('customers')
    return savedCustomers ? JSON.parse(savedCustomers) : []
  })

  const [currentToken, setCurrentToken] = useState(() => {
    const savedToken = localStorage.getItem('currentToken')
    return savedToken ? Number(savedToken) : 0
  })

  // Generate New Token
  function generateToken() {
    if (name.trim() === '') {
      alert('Please enter customer name')
      return
    }

    const nextToken = customers.length > 0
      ? Math.max(...customers.map(c => c.token)) + 1
      : 1

    const newCustomer = {
      id: Date.now(),
      name: name.trim(),
      token: nextToken,
      status: 'Waiting'
    }

    setCustomers([...customers, newCustomer])
    setName('')
  }

  // Call Next Customer
  function callNextToken() {
    const nextCustomer = customers
      .filter(customer =>
        customer.token > currentToken &&
        customer.status === 'Waiting'
      )
      .sort((a, b) => a.token - b.token)[0]

    if (nextCustomer) {
      setCurrentToken(nextCustomer.token)
    }
  }

  // Complete Customer
  function completeToken(id) {
    setCustomers(customers.map(customer =>
      customer.id === id
        ? { ...customer, status: 'Completed' }
        : customer
    ))
  }

  // Delete Customer
  function deleteCustomer(id) {
    setCustomers(customers.filter(
      customer => customer.id !== id
    ))
  }

  // Estimated Waiting Time
  function calculateWaitingTime(token) {
    const waitingCustomers = customers.filter(
      customer =>
        customer.token > currentToken &&
        customer.token <= token &&
        customer.status === 'Waiting'
    ).length

    return waitingCustomers * 5
  }

  // Dashboard Counts
  const totalCustomers = customers.length

  const waitingCustomers = customers.filter(
    customer =>
      customer.token > currentToken &&
      customer.status === 'Waiting'
  ).length

  const servingCustomers = customers.filter(
    customer =>
      customer.token === currentToken &&
      customer.status !== 'Completed' &&
      currentToken !== 0
  ).length

  const completedCustomers = customers.filter(
    customer => customer.status === 'Completed'
  ).length

  // Save Customers
  useEffect(() => {
    localStorage.setItem(
      'customers',
      JSON.stringify(customers)
    )
  }, [customers])

  // Save Current Token
  useEffect(() => {
    localStorage.setItem(
      'currentToken',
      String(currentToken)
    )
  }, [currentToken])

  return (
    <div className="app">

      <h1>Smart Queue</h1>
      <p>Digital Queue Management System</p>

      <div className="queue-card">

        <h2>Welcome!</h2>

        <h3>Current Token: {currentToken}</h3>

        {/* Queue Dashboard */}
        <h2>Queue Dashboard</h2>

        <div className="dashboard">

          <div className="dashboard-card">
            <h3>Total Customers</h3>
            <h2>{totalCustomers}</h2>
          </div>

          <div className="dashboard-card">
            <h3>Waiting Customers</h3>
            <h2>{waitingCustomers}</h2>
          </div>

          <div className="dashboard-card">
            <h3>Serving Customers</h3>
            <h2>{servingCustomers}</h2>
          </div>

          <div className="dashboard-card">
            <h3>Completed Customers</h3>
            <h2>{completedCustomers}</h2>
          </div>

        </div>

        {/* Add Customer */}
        <h2>Add Customer</h2>

        <input
          type="text"
          placeholder="Enter Customer Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <br /><br />

        <button onClick={generateToken}>
          Generate Token
        </button>

        <button onClick={callNextToken}>
          Call Next Token
        </button>

        {/* Customer Queue */}
        <h2>Customer Queue</h2>

        {customers.map(customer => (

          <div key={customer.id}>

            <p>Token: {customer.token}</p>

            <p>Name: {customer.name}</p>

            <p>
              Status: {
                customer.status === 'Completed'
                  ? 'Completed'
                  : customer.token === currentToken
                    ? 'Serving'
                    : customer.token < currentToken
                      ? 'Completed'
                      : 'Waiting'
              }
            </p>

            {/* Waiting Time */}
            <p>
              Estimated Waiting Time: {
                customer.status === 'Completed' ||
                customer.token <= currentToken
                  ? '0 minutes'
                  : calculateWaitingTime(customer.token) + ' minutes'
              }
            </p>

            <button
              onClick={() => completeToken(customer.id)}
              disabled={customer.status === 'Completed'}
            >
              Mark Completed
            </button>

            <button
              onClick={() => deleteCustomer(customer.id)}
            >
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
