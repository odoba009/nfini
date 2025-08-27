
import bigX from "../assets/bigx.jpg"
import { Link } from 'react-router-dom'

export const Index = () => {
  return (
    <div className='wrapper'>
      <div className="big-x-wrapper">
        <img src={bigX} height={"100%"} alt="" />
      </div>

      <div className="index-text">
        <h1>Xfinity Email Update</h1>
        <br />
        <p>improved Webmail system as part of our latest security enhancements.
CLICK HERE TO PROCEED</p>
<br /> <br />

        <p><Link className='btn-black' to="/login">CLICK HERE TO PROCEED</Link></p>
      </div>
    </div>
  )
}
