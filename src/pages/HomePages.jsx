import { NavLink } from "react-router-dom"


function HomePages() {
    return (
        <>

            <div className="col d-flex gap-1">
                <button className="btn"><NavLink to="/"><span className="fw-bold">Home</span></NavLink></button>
                <button className="btn"><NavLink to="/ChiSiamo"><span className="fw-bold">Chi siamo</span></NavLink></button>
                <button className="btn"><NavLink to='/Products'><span className="fw-bold">Prodotti</span></NavLink></button>
            </div>

            <h1>Welcome</h1>


        </>
    )
}
export default HomePages