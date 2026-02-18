
const Student = async () => {
  const response = await fetch('https://dummyjson.com/products');
  if (!response.ok) { throw new Error("Error while fetching products.") }
  const products: { id: number, name: string }[] = await response.json();
  return (
    <>
      <div>Student Dashboard Page</div>
      {products.map(product => <div key={product.id}>{product.name}</div>)}
    </>
  )
}

export default Student