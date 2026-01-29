import ProductCard from './ProductCard'

const products = [
  {
    productId: 1,
    productName: 'Wireless Mouse',
    image: 'https://placehold.co/400x400/EEE/31343C',
    description: 'Ergonomic wireless mouse with long battery life.',
    price: 799,
    discount: 10, // percentage
    specialPrice: 719, // price after discount
    quantity: 0
  }
]

const Products = () => {
  const isLoading = false
  const errorMessage = ''
  return (
    <div>
      {isLoading ? (
        <div className=''>
          <p>it is loading</p>
        </div>
      ) : errorMessage ? (
        <>
          <p>Error</p>
        </>
      ) : (
        <>
          {/* products */}
          <div className=''>
            <div className=''>
              {products.map((item) => (
                <ProductCard key={item.productId} {...item} />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default Products
