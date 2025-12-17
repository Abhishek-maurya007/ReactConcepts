import React from 'react'

function PropsPractice({n,p}) {
    // console.log(props)
  return (
    <div className='py-2'>

        <h1>Name {n}</h1>
        <h3>Position {p}</h3>
    </div>
  )
}

// function PropsPractice(props) {
//     console.log(props)
//   return (
//     <div className='py-2'>

//         <h1>Name {props.n}</h1>
//         <h3>Position {props.p}</h3>
//     </div>
//   )
// }


export default PropsPractice