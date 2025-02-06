import React from 'react';

const Reviews = ({ product, panelRefs }) => {
  return (
      <div ref={(el) => (panelRefs.current[3] = el)}>
          <h2>Reviews</h2>
          <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Itaque, repellat? Ad suscipit ea modi odio reiciendis expedita eius explicabo illum officia dicta velit iusto, possimus deleniti qui commodi, quisquam in..</p>
      </div>
  );
}

export default Reviews;
