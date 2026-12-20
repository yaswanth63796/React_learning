import React from "react";

function User({name,age,gender,salary}){

    return(
<div>

   <h1>{name}</h1>
   <h1>{age}</h1>
   <h1>{salary}</h1>
   <h1>{gender}</h1>
   
   
</div>
    )
}


export default User;