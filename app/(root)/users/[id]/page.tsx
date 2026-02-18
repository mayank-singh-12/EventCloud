import React from 'react'
import Link from 'next/link';

const UserDetail = async ({ params }: { params: Promise<{ id: string }> }) => {

    const { id } = await params;

    return (
        <>
            <h1>User Detail (userId: {id})</h1>
            <Link href="/users"><u>Back to Users</u></Link>
        </>
    )
}

export default UserDetail