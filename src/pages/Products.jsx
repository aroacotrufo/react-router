import { NavLink } from "react-router-dom"
import { useState, useEffect } from 'react'


function Products({ select, setSelect }) {
    const [products, setProducts] = useState([])

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then(res => res.json())
            .then(data => setProducts(data))
    }, [])

    const select = (product) => {
        setSelect(product)
    }
    return (
        <>

            <div className="col d-flex gap-1">
                <button className="btn"><NavLink to="/"><span className="fw-bold">Home</span></NavLink></button>
                <button className="btn"><NavLink to="/ChiSiamo"><span className="fw-bold">Chi siamo</span></NavLink></button>
                <button className="btn"><NavLink to='/Products'><span className="fw-bold">Prodotti</span></NavLink></button>
            </div>

            <div className="container">
                <h1>Prodotti</h1>
                <div className="row">
                    {products.map(product => (
                        <div key={product.id} className="col-md-4 mb-4" onClick={()=> select(p)}>
                            <div className="card">
                                <img src={product.image} className="card-img-top" alt={product.title} />
                                <div className="card-body">
                                    <h5 className="card-title">{product.title}</h5>
                                    <p className="card-text">${product.price}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                {select && (
                    <div className="mt-4 p-4 border rounded">
          <h2>{select.title}</h2>
          <img src={select.image}/>
          <p>${selecto.price}</p>
          <p>{select.description}</p>
          <button className="btn btn-secondary" onClick={() => setSelect(null)}>
            Chiudi dettaglio
          </button>
        </div>
      )}
    </div>
             

        </>
    )
}
export default Products