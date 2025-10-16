import React from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import './Header.css'

const Header = () => {
  const cartItems = useSelector(state => state.cart.items)

  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="logo">E-Commerce</Link>
        <nav>
          <Link to="/" className="nav-link">Products</Link>
          <Link to="/cart" className="nav-link cart-link">
            Cart ({cartItems.length})
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Header
