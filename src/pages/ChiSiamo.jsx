import { NavLink } from "react-router-dom"

function ChiSiamo() {
    return (
        <>


            <div className="col d-flex gap-1">
                <button className="btn"><NavLink to="/"><span className="fw-bold">Home</span></NavLink></button>
                <button className="btn"><NavLink to="/Chisiamo"><span className="fw-bold">Chi siamo</span></NavLink></button>
                <button className="btn"><NavLink to='/Products'><span className="fw-bold">Prodotti</span></NavLink></button>
            </div>

        </>
    )
}
export default ChiSiamo