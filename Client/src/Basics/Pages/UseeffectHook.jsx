import React, { useEffect } from 'react'

const UseeffectHook = () => {
    useEffect(() => {
        alert("welcome")
    }, [])
    return (
        <div>
            PSST
        </div>
    )
}

export default UseeffectHook