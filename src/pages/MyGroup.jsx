import React, { use } from 'react';
import { Link, useLoaderData } from 'react-router';
import { AuthContext } from '../context/AuthContext';
import { MdDelete } from 'react-icons/md';

const MyGroup = () => {
    const { user } = use(AuthContext)
    console.log(user.email)
    const groups = useLoaderData();
    const myGroups = groups.filter(group => group.email === user.email)
    console.log(myGroups)
   

    return (
        <div>
            <div className="overflow-x-auto">
                <table className="table">
                    {/* head */}
                    <thead>
                        <tr>
                            <th>Group No.</th>
                            <th>Admin Info</th>
                            <th>Group Info</th>
                            <th>Category</th>
                            <th>Start Date</th>
                        </tr>
                    </thead>
                    <tbody>

                        {
                            myGroups.map((myGroup, index) =>
                            <tr key={myGroup._id}>
                                <th>{index + 1}</th>
                                <td>
                                    <div className="flex items-center gap-3">
                                        <div className="avatar">
                                            <div className="mask mask-squircle h-12 w-12">
                                                <img
                                                    src={myGroup.image}
                                                    alt="Avatar Tailwind CSS Component" />
                                            </div>
                                        </div>
                                        <div>
                                            <div className="font-bold">{myGroup.name}</div>
                                            <div className="text-sm opacity-50">{myGroup.email}</div>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    <span className='font-bold'>{myGroup.groupName}</span>
                                    <br />
                                    <span className="badge badge-ghost badge-sm">{myGroup.description.length > 50 ? myGroup.description.slice(0, 50) + "..." : myGroup.description}</span>
                                </td>
                                <td>{myGroup.category}</td>
                                <td>{myGroup.date}</td>
                                <th>
                                    <Link to={`/updateGroup/${myGroup._id}`}>
                                        <button className="btn btn-ghost btn-xs">Update</button>
                                    </Link>
                                </th>
                                <th>
                                    <Link to={`/group/${myGroup._id}`}>
                                        <button className="btn btn-ghost btn-xs"><MdDelete size={25}></MdDelete></button>
                                    </Link>
                                </th>
                            </tr>)
                        }

                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MyGroup;