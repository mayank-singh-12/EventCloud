
const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <p>Root Header</p>
      {children}
      <p>Root Footer</p>
    </>
  )
}

export default layout