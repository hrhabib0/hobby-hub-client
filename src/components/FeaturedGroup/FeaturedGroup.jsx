import React from 'react';
import { Link } from 'react-router';

const FeaturedGroup = ({ featuredGroup }) => {
    const {_id, groupName, category, description, image } = featuredGroup;
    return (
        <div className="card bg-base-100 shadow-sm">
            <figure>
                <img
                    src={image}
                    alt="Movie" />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{groupName}</h2>
                <p>{description}</p>
                <p>{category}</p>
                <div className="card-actions justify-end">
                    <Link to={`/group/${_id}`}>
                        <button className="btn btn-primary">View Details</button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default FeaturedGroup;