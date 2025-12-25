import React from 'react'

function Bye() { 
    const user={firstName:" Prashant",lastName:" Singh",age:" 24"}

    function fullName(user){
            return user.firstName + " " + user.lastName;
    }
  return (
    <>
        <h2 style={{backgroundColor:"grey",color:"white"}}>Person Details</h2>
        <h3>Full Name:{fullName(user)}</h3>
        {/* <p>First Name:{user.firstName}</p> */}
        {/* <p>Last Name:{user.lastName}</p> */}

        <p>Age:{user.age}</p> 


    </>
  )
}
export default Bye 

