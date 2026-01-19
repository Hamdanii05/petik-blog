import { use } from 'react'
import Navbar from '../../Component/Navbar/Navbar'
import { NavLink, useNavigate } from 'react-router-dom'

const Error = () => {
    const navigate = useNavigate();
  return (
    <div>
    <Navbar />
      <h3>404 Halaman tidak di temukan</h3>
      <p>Oopps.. Halaman yang kamu cari tidak ada</p>
      <NavLink to={"/"}>Home</NavLink>
      <button onClick={() => navigate(-1)}>Kembali</button>
    </div>
  )
}

export default Error
