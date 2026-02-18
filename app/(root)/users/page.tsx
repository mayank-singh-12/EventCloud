import Link from 'next/link'
import React from 'react'

const Users = () => {
    return (
        <>
            <h1>Users</h1>
            <p><Link href="/users/1">User 1</Link></p>
            <p><Link href="/users/2">User 2</Link></p>
            <p><Link href="/users/3">User 3</Link></p>
            <p><Link href="/users/4">User 4</Link></p>
        </>
    )
}

export default Users