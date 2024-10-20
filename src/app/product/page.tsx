"use client"
import Product from './Product'
import React from 'react'

interface AboutUsPageInterface {
  pos?: string;
  id: any;
}

const ProductPage : React.FC<AboutUsPageInterface>= () => {
  return (
    <div><Product id={'product'}/></div>
  )
}

export default ProductPage
