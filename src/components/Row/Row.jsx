import React from 'react';
import { Link } from 'react-router';

const Row = ({ group, index }) => {
    // console.log(group)
    return (
        <tr>
            <th>{index + 1}</th>
            <td>
                <div className="flex items-center gap-3">
                    <div className="avatar">
                        <div className="mask mask-squircle h-12 w-12">
                            <img
                                src={group.image}
                                alt="Avatar Tailwind CSS Component" />
                        </div>
                    </div>
                    <div>
                        <div className="font-bold">{group.name}</div>
                        <div className="text-sm opacity-50">{group.email}</div>
                    </div>
                </div>
            </td>
            <td>
                <span className='font-bold'>{group.groupName}</span>
                <br />
                <span className="badge badge-ghost badge-sm">{group.description.length > 50 ? group.description.slice(0, 50) + "..." : group.description}</span>
            </td>
            <td>{group.category}</td>
            <td>{group.date}</td>
            <th>
                <Link to={`/group/${group._id}`}>
                    <button className="btn btn-ghost btn-xs">details</button>
                </Link>
            </th>
        </tr>
    );
};

export default Row;