import React from 'react'

const App = () => {

  fetch('http://localhost:2112/hello')
  .then(res => res.text())
  .then(data => console.log(data));

  fetch('http://localhost:2112/products')
  .then(res => res.json())
  .then(data => console.log(data))

  return (
    <div>App</div>
  )
}

export default App