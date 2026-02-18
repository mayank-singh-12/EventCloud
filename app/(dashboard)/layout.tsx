const Layout = ({ children }: { children: React.ReactNode }) => {
    return (
        <>
            <p>Dashboard Navbar</p>
            {children}
            <div>Dashboard Footer</div>
        </>
    )
}

export default Layout