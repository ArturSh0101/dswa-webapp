"use client"
import Product from './Product'
import React from 'react'

interface AboutUsPageInterface {
  pos?: string;
  id: any;
}

const ProductPage : React.FC<AboutUsPageInterface>= () => {
  return (
    <Product id={'product'}/>
  )
}

export default ProductPage
