import React, { useState } from 'react'

const UsestateHook = () => {
    // const [fruit, setFruit] = useState('apple')
    const [dis, setDis] = useState('')
    // const change = () => {
    //     setFruit('orange')
    // }
    return (
        <div>
            <input type="text" onChange={(e) => setDis(e.target.value)} />
            {dis}
            {/* {fruit} */}
            {/* <button onClick={() => { setFruit('grape') }}>Change</button> */}
        </div>
    )
}

export default UsestateHook