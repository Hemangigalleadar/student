  import React from 'react'   
  import PropTypes from 'prop-types';

  export default function Student(props){
    return (
        <div>
            <h1>Student Name:{props.name}</h1>
            <h1>Age:{props.age}</h1>
        </div>
    )
  }

  Student.propTypes = {
    name: PropTypes.string,
    age: PropTypes.number
  }






