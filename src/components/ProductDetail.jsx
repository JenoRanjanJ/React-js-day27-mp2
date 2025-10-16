import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { addToCart } from '../store/cartSlice'
import './ProductDetail.css'

const ProductDetail = () => {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const dispatch = useDispatch()

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`https://fakestoreapi.com/products/${id}`)
        setProduct(response.data)
        setLoading(false)
      } catch (err) {
        setError('Failed to fetch product details')
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id])

  const handleAddToCart = () => {
    dispatch(addToCart(product))
  }

  if (loading) return <div className="loading">Loading...</div>
  if (error) return <div className="error">{error}</div>
  if (!product) return <div className="error">Product not found</div>

  return (
    <div className="product-detail">
      <div className="container">
        <div className="product-content">
          <img src={product.image} alt={product.title} className="product-image" />
          <div className="product-info">
            <h1>{product.title}</h1>
            <p className="category">{product.category}</p>
            <p className="description">{product.description}</p>
            <p className="price">${product.price}</p>
            <button onClick={handleAddToCart} className="add-to-cart">Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
