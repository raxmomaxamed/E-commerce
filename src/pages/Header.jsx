import { Link } from "react-router-dom"
function Header(){
    return(
        <>
        <div className="flex justify-between bg-pink-600 h-20 pt-5 text-white p-10">
        <h1>Logo</h1>
        <ul className="flex gap-10">
<Link to="/"> <li>Home</li></Link>
<Link to="/Products"> <li>Products</li></Link>
<Link to="/Contact"> <li>Contact</li></Link>
        </ul>
        </div>
        </>
    )
}
export default Header