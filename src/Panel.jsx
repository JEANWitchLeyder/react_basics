import React from 'react'

const Panel = ({title,children}) => {
  return (
    <section className="panel">
        <h2>{title}</h2>
        <div className="panel-content">{children}</div>
    </section>
  )
}

export default Panel