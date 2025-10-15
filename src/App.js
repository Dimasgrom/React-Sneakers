function App() {
  return (
  <div className="wrapper clear">
   <header className="d-flex justify-between align-center p-40">
    <div className="d-flex align-center">
     <img width={40} height={40} src="/img/logo.png" />
     <div>
      <h3 className="text-uppercase">React Sneakers</h3>
      <p className="opacity-5">The best sneaker store</p>
     </div>
    </div>
    <ul className="d-flex">
      <li className="mr-30">
        <img width={18} height={18} src="/img/cart.svg" alt="cart"/>
        <span>10$</span>
      </li>
      <li>
        <img width={18} height={18} src="/img/user.svg" alt="user"/>
      </li>
    </ul>
   </header>
   <div className="content p-40">
    <h1 className="mb-40">All Sneakers</h1>
    <div className="d-flex">
      <div className="card">
        <img height={112} width={133} src="/img/Sneakers/Sneakers1.jpg" alt="Sneakers"/>
        <h5>Nike Blazer Mid Suede Men's Sneakers</h5>
        <div className="d-flex justify-between aling-center">
          <div className="d-flex flex-column">
            <span>Price:</span>
            <b>120$</b>
          </div>
          <button className="button">
            <img width={11} height={11} src="/img/plus.png"/>
          </button>
        </div>
      </div>
      <div className="card">
        <img height={112} width={133} src="/img/Sneakers/Sneakers2.jpg" alt="Sneakers"/>
        <h5>Nike Blazer Mid Suede Men's Sneakers</h5>
        <div className="d-flex justify-between aling-center">
          <div className="d-flex flex-column">
            <span>Price:</span>
            <b>120$</b>
          </div>
          <button className="button">
            <img width={11} height={11} src="/img/plus.png"/>
          </button>
        </div>
      </div>
      <div className="card">
        <img height={112} width={133} src="/img/Sneakers/Sneakers3.jpg" alt="Sneakers"/>
        <h5>Nike Blazer Mid Suede Men's Sneakers</h5>
        <div className="d-flex justify-between aling-center">
          <div className="d-flex flex-column">
            <span>Price:</span>
            <b>120$</b>
          </div>
          <button className="button">
            <img width={11} height={11} src="/img/plus.png"/>
          </button>
        </div>
      </div>
      <div className="card">
        <img height={112} width={133} src="/img/Sneakers/Sneakers4.jpg" alt="Sneakers"/>
        <h5>Nike Blazer Mid Suede Men's Sneakers</h5>
        <div className="d-flex justify-between aling-center">
          <div className="d-flex flex-column">
            <span>Price:</span>
            <b>120$</b>
          </div>
          <button className="button">
            <img width={11} height={11} src="/img/plus.png"/>
          </button>
        </div>
      </div>
    </div>
   </div>
  </div>
  );
}

export default App;
