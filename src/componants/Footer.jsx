import React from 'react'

function Footer() {
  return (
    <div style={style.container}>
        Footer 
    </div>
  )
}

const style = {
  container:{
    backgroundColor:"gray",
    position:"fixed",
    bottom:"0",
    width:"100%",
    textAlign:"center"
  }
}

export default Footer