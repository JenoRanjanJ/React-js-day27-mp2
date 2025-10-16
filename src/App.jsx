import React, { Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Provider } from 'react-redux'
import store from './store/store'
import ErrorBoundary from './components/ErrorBoundary'
import Header from './components/Header'
import ProductList from './components/ProductList'
import ProductDetail from './components/ProductDetail'
import Cart from './components/Cart'
import Checkout from './components/Checkout'
import './App.css'

const LazyProductList = React.lazy(() => import('./components/ProductList'))
const LazyProductDetail = React.lazy(() => import('./components/ProductDetail'))
const LazyCart = React.lazy(() => import('./components/Cart'))
const LazyCheckout = React.lazy(() => import('./components/Checkout'))

function App() {
  return (
    <ErrorBoundary>
      <Provider store={store}>
        <Router>
          <div className="App">
            <Header />
            <Suspense fallback={<div className="loading">Loading...</div>}>
              <Routes>
                <Route path="/" element={<LazyProductList />} />
                <Route path="/product/:id" element={<LazyProductDetail />} />
                <Route path="/cart" element={<LazyCart />} />
                <Route path="/checkout" element={<LazyCheckout />} />
              </Routes>
            </Suspense>
          </div>
        </Router>
      </Provider>
    </ErrorBoundary>
  )
}

export default App
